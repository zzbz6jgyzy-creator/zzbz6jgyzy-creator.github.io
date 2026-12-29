#!/usr/bin/env python3
"""The Astro packaging layer keeps the invariants that stop it changing URLs or leaking repo files."""
import json
import re
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASTRO = ROOT / "astro"


class Scaffold(unittest.TestCase):
    def test_config_keeps_html_urls(self):
        cfg = (ASTRO / "astro.config.mjs").read_text(encoding="utf-8")
        self.assertIn("format: 'file'", cfg)
        self.assertIn("publicDir: './.legacy'", cfg)
        wr = (ASTRO / "wrangler.jsonc").read_text(encoding="utf-8")
        self.assertRegex(wr, r'"html_handling":\s*"none"')
        self.assertRegex(wr, r'"not_found_handling":\s*"404-page"')
        self.assertNotRegex(wr, r'"routes"|custom_domain', "no route or domain until the approved cutover")

    def test_preview_worker_is_separate_and_never_indexed(self):
        pv = (ASTRO / "wrangler.preview.jsonc").read_text(encoding="utf-8")
        self.assertRegex(pv, r'"name":\s*"superchargeddaily-preview"', "the preview must not share the production Worker name")
        self.assertRegex(pv, r'"html_handling":\s*"none"')
        self.assertRegex(pv, r'"PREVIEW":\s*"1"')
        self.assertRegex(pv, r'"run_worker_first":\s*true', "every preview response must pass through the Worker to get noindex")
        self.assertNotRegex(pv, r'"routes"|custom_domain|superchargeddaily\.com', "the preview never attaches to the real domain")
        worker = (ASTRO / "worker" / "index.js").read_text(encoding="utf-8")
        self.assertIn("X-Robots-Tag", worker)
        self.assertIn("if (!env.PREVIEW) return res;", worker, "production responses stay untouched")
        # The Worker forwards the actual asset response headers rather than reconstructing them.
        smoke = """import assert from 'node:assert/strict';
        import worker from './astro/worker/index.js';
        import {headers} from './astro/scripts/prepare-legacy.mjs';
        const h=Object.fromEntries(headers([]).split('\\n\\n')[0].split('\\n').slice(1).map(x=>x.trim().split(/: (.*)/).slice(0,2)));
        const asset=()=>new Response('page',{headers:h});
        for (const PREVIEW of [undefined,'1']) {const out=await worker.fetch(new Request('https://preview.example.test/'),{PREVIEW,ASSETS:{fetch:async r=>{assert.equal(new URL(r.url).pathname,'/index.html');return asset();}}});
          for (const [k,v] of Object.entries(h))assert.equal(out.headers.get(k),v);
          assert.equal(out.headers.get('X-Robots-Tag'),PREVIEW?'noindex, nofollow':null);}
        """
        run = subprocess.run(["node", "--input-type=module", "-e", smoke], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stderr)
        wf = (ROOT / ".github" / "workflows" / "astro-preview.yml").read_text(encoding="utf-8")
        self.assertIn("--config wrangler.preview.jsonc", wf)
        self.assertIn("workflow_dispatch", wf)
        self.assertNotIn("pull_request", wf, "the Cloudflare secrets must never run on pull requests")
        self.assertNotRegex(wf, r"\n  push:|\n  schedule:", "paused: manual runs only")

    def test_astro_pinned(self):
        pkg = json.loads((ASTRO / "package.json").read_text(encoding="utf-8"))
        self.assertRegex(pkg["dependencies"]["astro"], r"^\d+\.\d+\.\d+$", "pin Astro exactly")

    def test_gitignore(self):
        ig = (ROOT / ".gitignore").read_text(encoding="utf-8")
        for p in ("astro/.legacy/", "astro/dist/", "astro/node_modules/"):
            self.assertIn(p, ig)

    def test_ported_files_exist_as_pages(self):
        ported = json.loads((ASTRO / "ported.json").read_text(encoding="utf-8"))["files"]
        for f in ported:
            self.assertTrue(list((ASTRO / "src" / "pages").rglob(Path(f).stem + ".*")), f"{f} is listed as ported but has no Astro page")


class Packaging(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.out = tempfile.mkdtemp(prefix="sd-legacy-")
        cls.proc = subprocess.run(["node", str(ASTRO / "scripts" / "prepare-legacy.mjs"), "--out", cls.out],
                                 capture_output=True, text=True, cwd=ASTRO)

    def test_runs(self):
        self.assertEqual(self.proc.returncode, 0, self.proc.stderr)

    def test_no_repo_only_files(self):
        out = Path(self.out)
        for d in ("scripts", "tests", "docs", "supabase", "workers", "templates", ".github", ".claude", "astro", "dev", "node_modules"):
            self.assertFalse((out / d).exists(), d)
        self.assertEqual([p.name for p in out.glob("*.md")], [])
        self.assertFalse((out / "CNAME").exists())

    def test_site_files_present(self):
        out = Path(self.out)
        for f in ("index.html", "404.html", "robots.txt", "sitemap.xml", ".well-known/security.txt", "_headers", "_redirects"):
            self.assertTrue((out / f).exists(), f)

    def test_headers_and_redirects(self):
        out = Path(self.out)
        h = (out / "_headers").read_text(encoding="utf-8")
        self.assertIn("/assets/js/*\n  Cache-Control: public, max-age=31536000, immutable", h)
        self.assertIn("X-Content-Type-Options: nosniff", h)
        self.assertIn("X-Frame-Options: SAMEORIGIN", h)
        self.assertIn("Referrer-Policy: strict-origin-when-cross-origin", h)
        self.assertIn("Permissions-Policy: camera=(), microphone=(), payment=(), usb=()", h)
        self.assertNotRegex(h, r"(?im)^\s*content-security-policy:", "no enforcing CSP before a separate compatibility review")
        csp = re.search(r"(?im)^\s*content-security-policy-report-only: ([^\n]+)$", h).group(1)
        directives = {row.strip().split()[0]: row.strip().split()[1:] for row in csp.split(";")}
        self.assertEqual(directives["object-src"], ["'none'"])
        self.assertIn("'self'", directives["frame-src"], "same-origin 3D viewers must remain allowed")
        for origin in ("https://www.youtube-nocookie.com", "https://platform.twitter.com", "https://*.tradingview.com", "https://obviouslater.com", "https://accounts.google.com"):
            self.assertIn(origin, directives["frame-src"])
        self.assertIn("https://cdn.jsdelivr.net", directives["script-src"], "Cesium maps load from this CDN")
        self.assertIn("https:", directives["connect-src"], "weather, map, membership and other data APIs use HTTPS")
        self.assertIn("'unsafe-inline'", directives["script-src"], "existing first-party inline scripts have not been ported to nonces/hashes")
        self.assertIn("blob:", directives["worker-src"])
        self.assertNotIn("report-uri", directives, "do not collect reader data without a reviewed destination")
        self.assertNotIn("report-to", directives)
        self.assertIn(csp, (ROOT / "docs" / "security-headers.md").read_text(encoding="utf-8"), "documented Cloudflare value must match generated policy")
        self.assertTrue(all(len(line) <= 2000 for line in h.splitlines()), "Cloudflare static asset header-line limit")
        self.assertEqual(len(re.findall(r"^/\*\n", h, re.M)), 1)
        self.assertNotIn("Cache-Control", h.split("\n\n")[0], "the catch-all rule must not set Cache-Control: rules merge")
        r = (out / "_redirects").read_text(encoding="utf-8")
        self.assertIn("/goldcab.html /games.html 301", r)


if __name__ == "__main__":
    unittest.main()
