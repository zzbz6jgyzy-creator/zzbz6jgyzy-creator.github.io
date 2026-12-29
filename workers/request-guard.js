const LIVE = new Set(["https://superchargeddaily.com", "https://www.superchargeddaily.com"]);

function parseSite(raw, env, originOnly) {
  if (typeof raw !== "string" || raw.length > 1024) return null;
  try {
    const url = new URL(raw);
    if (url.username || url.password || (originOnly && raw !== url.origin)) return null;
    if (LIVE.has(url.origin)) return url.origin;
    if (env.ALLOW_LOCAL_ORIGIN === "1" && url.protocol === "http:" &&
        ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) return url.origin;
  } catch {}
  return null;
}

export function browserSite(request, env) {
  const origin = request.headers.get("Origin"), ref = request.headers.get("Referer");
  if (origin && !parseSite(origin, env, true) || ref && !parseSite(ref, env, false)) return null;
  const from = origin ? parseSite(origin, env, true) : null;
  const referring = ref ? parseSite(ref, env, false) : null;
  if (from && referring && from !== referring) return null;
  return from || referring;
}

export function httpHeaders(request, env, options = {}) {
  const headers = { "Cache-Control": "no-store", Vary: "Origin" };
  const origin = request.headers.get("Origin");
  if (origin && browserSite(request, env) === origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    if (options.preflight) {
      headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
      headers["Access-Control-Allow-Headers"] = "Content-Type";
      headers["Access-Control-Max-Age"] = "600";
    }
  }
  if (options.retry) headers["Retry-After"] = String(options.retry);
  return headers;
}

export function json(request, env, data, status = 200, options) {
  return new Response(JSON.stringify(data), { status, headers: {
    ...httpHeaders(request, env, options), "Content-Type": "application/json; charset=utf-8",
  } });
}

// Cloudflare supplies this only at the edge. The native limiter gets a bounded
// key and expires its state; the Workers never persist an address to KV.
export async function allowed(request, binding, route) {
  if (!binding?.limit) return null;
  const ip = request.headers.get("CF-Connecting-IP") || "";
  const caller = /^[a-f0-9:.]{1,45}$/i.test(ip) ? ip : "unknown";
  try { return (await binding.limit({ key: route + ":" + caller })).success === true; }
  catch { return null; }
}

export class RequestTooLarge extends Error {}
export async function readBounded(request, limit) {
  const claimed = request.headers.get("Content-Length");
  if (claimed !== null && (!/^\d+$/.test(claimed) || Number(claimed) > limit)) throw new RequestTooLarge();
  if (!request.body) return new Uint8Array();
  const bytes = new Uint8Array(limit);
  let length = 0;
  const reader = request.body.getReader();
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return bytes.subarray(0, length);
      if (value.byteLength > limit - length) {
        await reader.cancel().catch(() => {});
        throw new RequestTooLarge();
      }
      bytes.set(value, length);
      length += value.byteLength;
    }
  } finally { reader.releaseLock(); }
}
