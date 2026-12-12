// Shared by homepage pre-rendering and its browser refresh.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SDHomeTrackers = api;
})(typeof window !== "undefined" ? window : this, function () {
  function validDay(day) {
    if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
    const time = Date.parse(day + "T00:00:00Z");
    return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === day;
  }
  function dayLabel(day) {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(day + "T00:00:00Z"));
  }
  // "25 Oct 2026, 14:11 Irish time" for a full timestamp; "25 Oct 2026" for a day.
  function irishTime(stamp) {
    if (typeof stamp !== "string" || !Number.isFinite(Date.parse(stamp))) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(stamp)) return validDay(stamp) ? dayLabel(stamp) : "";
    const d = new Date(stamp);
    const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Dublin" }).format(d);
    const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Dublin" }).format(d);
    return day + ", " + time + " Irish time";
  }
  function cmpVersion(a, b) {
    const x = String(a || "").split(".").map(Number), y = String(b || "").split(".").map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const d = (x[i] || 0) - (y[i] || 0);
      if (d) return d;
    }
    return 0;
  }
  function seenDay(v) {
    return String((v && v.firstSeen) || "").slice(0, 10);
  }
  function software(live) {
    const vs = ((live && live.versions) || []).filter((x) => x && x.count > 0);
    const top = [...vs].sort((a, b) => b.count - a.count)[0];
    const newest = [...vs].sort((a, b) => seenDay(b).localeCompare(seenDay(a)) || cmpVersion(b.id, a.id))[0];
    if (!newest) return null;
    const fleet = Number(live.fleet || (top && top.fleet));
    const when = irishTime(live.updated);
    return {
      value: newest.id,
      top: top ? { id: top.id, percent: Number(top.percent), count: top.count } : null,
      fleet: Number.isFinite(fleet) && fleet > 0 ? fleet : null,
      updated: live.updated || "",
      label: "newest build reporting · most common: " + (top ? top.id + " (" + top.percent + "% of " + (Number.isFinite(fleet) && fleet > 0 ? fleet.toLocaleString("en-US") + " cars" : "tracked cars") + ")" : "—") + " · Teslascope" + (when ? " · as of " + when : "")
    };
  }
  function cybercab(snapshot, fallback) {
    const checked = snapshot && snapshot.checked;
    const checkedDay = typeof checked === "string" ? checked.slice(0, 10) : "";
    const src = snapshot && snapshot.source && snapshot.source.url;
    if (!snapshot || !Array.isArray(snapshot.history) || !validDay(checkedDay) || !Number.isFinite(Date.parse(checked)) || !/^https:\/\//.test(src || "")) return fallback || null;
    const last = snapshot.history.filter((point) => point && validDay(point.date) && point.date <= checkedDay && Number.isSafeInteger(point.cybercab) && point.cybercab >= 0)
      .reduce((latest, point) => !latest || point.date >= latest.date ? point : latest, null);
    if (!last) return fallback || null;
    return {
      value: last.cybercab.toLocaleString("en-US"),
      label: "Cybercabs registered in Texas · as of " + (last.date === checkedDay ? irishTime(checked) : dayLabel(last.date)) + ". Registrations are not cars in service.",
      src,
      asOf: last.date,
      checked
    };
  }
  // ---- Mission control cards (homepage "From the trackers") ----------------------------------------------------
  // Pure renderers shared by scripts/build-home.js (saved HTML) and home-v2.js (refresh from newer JSON). Each returns
  // "" when its data does not validate, so the caller keeps the last good saved card. Every card says what its number
  // is and where it comes from (editorial rules: registered is not in service, a sample is not a rollout).
  const ENT = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ENT[c]);
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const int = (n) => Number.isSafeInteger(n) && n >= 0;
  const num = (n) => Number(n).toLocaleString("en-US");
  /** "13 Nov" (UTC) from an ISO day or time; "" when invalid. */
  function shortDay(iso) {
    const t = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(String(iso || "")) ? iso + "T00:00:00Z" : iso);
    if (!Number.isFinite(t)) return "";
    const d = new Date(t);
    return d.getUTCDate() + " " + MON[d.getUTCMonth()];
  }
  function card(id, href, key, body, sig) {
    return '<article class="hv-t mc-i mc-' + id + '" data-mc="' + id + '" data-mc-sig="' + esc(sig) + '">' +
      '<h3 class="hv-t-k"><a href="' + href + '">' + esc(key) + '<span class="visually-hidden"> tracker</span></a></h3>' + body + "</article>";
  }
  const p = (cls, html) => (html ? '<p class="' + cls + '">' + html + "</p>" : "");
  const legend = (items) => '<ul class="mc-legend" aria-hidden="true">' + items.map(([k, t]) => '<li><i class="mc-k ' + k + '"></i>' + esc(t) + "</li>").join("") + "</ul>";

  /** Starship: next flight, its date only when SpaceX gave a day or time, and every flight's outcome as a dot. */
  function starshipCard(S, ev) {
    const n = S && S.next;
    if (!n || !int(n.flight)) return "";
    const e = ev || null;
    const start = (e && (e.start || (e.date ? e.date + "T00:00:00Z" : ""))) || n.start;
    const prec = (e && e.precision) || n.precision;
    // A month-only or unknown date is not a launch date (editorial rule 4).
    const dated = !!start && Number.isFinite(Date.parse(start)) && (n.inFlight || prec === "day" || prec === "datetime");
    const net = dated && !n.inFlight && (prec === "day" || !!(e && /net/i.test(e.status || "")));
    let when = "";
    if (dated) {
      const d = new Date(start);
      when = (net ? "NET " : "") + shortDay(start) + (prec === "datetime" && !net ? ", " + String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0") + " UTC" : "");
    }
    const flights = (Array.isArray(S.flights) ? S.flights : []).filter((f) => f && int(f.flight) && /^(worked|partial|failed)$/.test(f.outcome)).sort((a, b) => a.flight - b.flight);
    const count = (k) => flights.filter((f) => f.outcome === k).length;
    const last = flights[flights.length - 1];
    // A dated event overrides a stale "no date" headline so the card never contradicts itself.
    const head = when && /no (official )?date/i.test(n.headline || "") ? "" : n.headline;
    const sub = [when, head].filter(Boolean).join(" · ");
    const dots = flights.length
      ? '<div class="mc-viz"><span class="mc-dots" role="img" aria-label="' + esc("Flights 1 to " + last.flight + ": " + count("worked") + " worked, " + count("partial") + " partial, " + count("failed") + " failed. Flight " + n.flight + " is next.") + '">' +
        flights.map((f) => '<i class="mc-dot ' + f.outcome + '"></i>').join("") + '<i class="mc-dot next"></i></span>' +
        legend([["worked", count("worked") + " worked"], ["partial", count("partial") + " partial"], ["failed", count("failed") + " failed"], ["next", "next"]]) + "</div>"
      : "";
    const body = '<strong class="mc-v">Flight ' + n.flight + "</strong>" + p("hv-t-s", esc(sub)) +
      (last ? p("mc-after", esc("Last: Flight " + last.flight + (shortDay(last.date) ? " · " + shortDay(last.date) : "") + (last.headline ? " · " + last.headline : ""))) : "") +
      dots + p("mc-src", esc("Outcomes as classified on our Starship tracker" + (S.updated ? " · updated " + shortDay(S.updated) : "")));
    return card("starship", "/starship.html", "Starship", body, n.flight + "|" + when + "|" + (n.headline || "") + "|" + flights.length);
  }

  /** Cybercab: the Texas registration count with a step chart (the registry changes on discrete days). */
  function cybercabCard(snapshot) {
    const cur = cybercab(snapshot, null);
    if (!cur) return "";
    const byDay = new Map();
    for (const h of snapshot.history) if (h && validDay(h.date) && h.date <= cur.asOf && int(h.cybercab)) byDay.set(h.date, h.cybercab);
    const pts = [...byDay.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    let viz = "", delta = "";
    if (pts.length >= 2) {
      const W = 300, H = 74, P = 4, t0 = Date.parse(pts[0][0]), span = Date.parse(pts[pts.length - 1][0]) - t0 || 1;
      const max = Math.max(...pts.map((x) => x[1])) || 1, top = Math.ceil(max * 1.04);
      const X = (d) => (P + (W - 2 * P) * (Date.parse(d) - t0) / span).toFixed(1), Y = (v) => (H - P - (H - 2 * P) * v / top).toFixed(1);
      let line = "", prevY = null;
      for (const [d, v] of pts) { line += (prevY == null ? "M" : " L" + X(d) + " " + prevY + " L") + X(d) + " " + Y(v); prevY = Y(v); }
      const first = pts[0], lastP = pts[pts.length - 1];
      const area = line + " L" + X(lastP[0]) + " " + (H - P) + " L" + X(first[0]) + " " + (H - P) + " Z";
      const label = "Cybercabs registered in Texas, from " + num(first[1]) + " on " + shortDay(first[0]) + " to " + num(lastP[1]) + " on " + shortDay(lastP[0]);
      viz = '<div class="mc-viz"><svg class="mc-spark" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(label) + '">' +
        '<path class="mc-area" d="' + area + '"/><path class="mc-line" d="' + line + '"/><circle class="mc-end" cx="' + X(lastP[0]) + '" cy="' + Y(lastP[1]) + '" r="3.5"/></svg>' +
        '<p class="mc-axis" aria-hidden="true"><span>' + shortDay(first[0]) + "</span><span>" + shortDay(lastP[0]) + "</span></p></div>";
      const dv = lastP[1] - first[1];
      if (dv > 0) delta = ' <span class="mc-delta">+' + num(dv) + " since " + shortDay(first[0]) + "</span>";
    }
    const when = cur.asOf === String(cur.checked).slice(0, 10) ? irishTime(cur.checked) : dayLabel(cur.asOf);
    const body = '<strong class="mc-v">' + esc(cur.value) + "</strong>" + p("hv-t-s", "Cybercabs registered in Texas · <time datetime=\"" + esc(cur.asOf) + "\">" + esc(dayLabel(cur.asOf)) + "</time>" + delta) + viz +
      p("mc-src", esc("Registered is not in service · Texas DMV list via FSD Database, as of " + when + " · every chart point is sourced on the tracker"));
    return card("cybercab", "/cybercab.html", "Cybercab", body, cur.value + "|" + cur.checked);
  }

  /** Starlink: Jonathan McDowell's independent count, split the way the Starlink tracker labels it. */
  function starlinkCard(L) {
    const t = L && L.totals;
    if (!t || ![t.launched, t.inOrbit, t.working, t.operational, t.down, t.failedToOrbit].every(int)) return "";
    const elsewhere = t.inOrbit - t.operational, reentered = t.down - t.failedToOrbit;
    if (elsewhere < 0 || reentered < 0 || t.inOrbit + t.down !== t.launched || !t.launched) return "";
    const pc = (v) => (100 * v / t.launched).toFixed(2) + "%";
    const bar = '<div class="mc-viz"><div class="mc-bar" role="img" aria-label="' + esc(num(t.launched) + " launched: " + num(t.operational) + " in operational shells, " + num(elsewhere) + " elsewhere in orbit, " + num(reentered) + " reentered and " + num(t.failedToOrbit) + " that failed to reach orbit") + '">' +
      '<i class="ops" style="width:' + pc(t.operational) + '"></i><i class="orb" style="width:' + pc(elsewhere) + '"></i><i class="re" style="width:' + pc(t.down) + '"></i></div>' +
      legend([["ops", num(t.operational) + " in operational shells"], ["orb", num(elsewhere) + " elsewhere in orbit"], ["re", num(t.down) + " reentered or failed to orbit"]]) + "</div>";
    const body = '<strong class="mc-v">' + num(t.inOrbit) + "</strong>" + p("hv-t-s", esc("satellites in orbit, of " + num(t.launched) + " launched")) +
      p("mc-after", esc(num(t.working) + " working, by McDowell’s classification (not a service test)")) + bar +
      p("mc-src", esc("Independent count by Jonathan McDowell" + (shortDay(L.updated) ? " · " + shortDay(L.updated) : "")));
    return card("starlink", "/starlink.html", "Starlink", body, t.inOrbit + "|" + L.updated);
  }

  /** FSD in Europe: national recognitions and Tesla's own availability list, kept separate, one tile per EU country. */
  function fsdCard(F) {
    const eu = ((F && F.countries) || []).filter((c) => c && c.jurisdiction === "EU" && /^[A-Z]{2}$/.test(c.code || ""));
    if (!eu.length) return "";
    const rec = (c) => c.permission && c.permission.status !== "unknown" && validDay(c.permission.date || "");
    const listed = (c) => c.availability && c.availability.status === "listed";
    const rank = (c) => (rec(c) && listed(c) ? 0 : rec(c) ? 1 : 2);
    const tiles = eu.slice().sort((a, b) => rank(a) - rank(b) || String(rec(a) ? a.permission.date : "").localeCompare(String(rec(b) ? b.permission.date : "")) || a.code.localeCompare(b.code));
    const nRec = eu.filter(rec).length, nListed = eu.filter((c) => rec(c) && listed(c)).length;
    const latest = eu.filter(rec).sort((a, b) => b.permission.date.localeCompare(a.permission.date))[0];
    const viz = '<div class="mc-viz"><div class="mc-eu" role="img" aria-label="' + esc(nRec + " of " + eu.length + " EU countries have a national recognition; Tesla lists " + nListed + " of them") + '">' +
      tiles.map((c) => '<span class="' + ["on", "rec", "off"][rank(c)] + '">' + esc(c.code) + "</span>").join("") + "</div>" +
      legend([["on", "listed by Tesla"], ["rec", "recognised"], ["off", "not established"]]) + "</div>";
    const body = '<strong class="mc-v">' + nRec + '<small> of ' + eu.length + "</small></strong>" + p("hv-t-s", esc("EU national recognitions · " + nListed + " listed by Tesla")) +
      (latest ? p("mc-after", esc("Latest: " + (latest.name || latest.code) + ", " + dayLabel(latest.permission.date))) : "") + viz +
      p("mc-src", esc("National recognition is not an EU committee vote" + (F.updated && irishTime(F.updated) ? " · " + irishTime(F.updated) : "")));
    return card("fsd", "/fsd-europe.html", "FSD in Europe", body, nRec + "|" + nListed + "|" + (F.updated || ""));
  }

  /** Tesla software: the newest build seen in Teslascope's sample and how common the most common build is. */
  function softwareCard(live) {
    const sw = software(live);
    if (!sw) return "";
    const top = sw.top && Number.isFinite(sw.top.percent) && sw.top.percent >= 0 && sw.top.percent <= 100 ? sw.top : null;
    const viz = top ? '<div class="mc-viz"><div class="mc-share" role="img" aria-label="' + esc(top.id + " is on " + top.percent + "% of the sample") + '"><i style="width:' + top.percent + '%"></i></div>' +
      p("mc-share-l", "Most common: <b>" + esc(top.id) + "</b> · " + esc(top.percent + "% of " + (sw.fleet ? num(sw.fleet) + " cars" : "tracked cars"))) + "</div>" : "";
    const when = irishTime(sw.updated);
    const body = '<strong class="mc-v mc-mono">' + esc(sw.value) + "</strong>" + p("hv-t-s", "newest build reporting") + viz +
      p("mc-src", esc("Teslascope sample, not a rollout" + (when ? " · as of " + when : "")));
    return card("software", "/updates.html", "Tesla software", body, sw.value + "|" + sw.updated);
  }

  return { cybercab, software, irishTime, cmpVersion, shortDay, starshipCard, cybercabCard, starlinkCard, fsdCard, softwareCard };
});
