// Historical world boards. Edition 02 arcade scores remain local.
import { allowed, browserSite, httpHeaders, json, readBounded, RequestTooLarge } from "./request-guard.js";

const GAMES = ["catch", "staging", "robotaxi"];
const MAX_ROWS = 20;
const MAX_SCORE = 9999999;
const MAX_RUNS = 999;
const REPLAY_MS = 30000;

function sanitizeName(raw) {
  return raw.toUpperCase().replace(/[^A-Z0-9 _.-]/g, "")
    .replace(/\s+/g, " ").trim().slice(0, 12) || "PILOT";
}

function gameFromPath(pathname) {
  const clean = pathname.replace(/\/$/, "") || "/";
  if (["/", "/boards", "/api", "/api/boards"].includes(clean)) return "";
  const parts = /^\/(?:api\/boards\/|api\/|boards\/)?(catch|staging|robotaxi)$/.exec(clean);
  return parts?.[1] ?? null;
}

function validScore(score) {
  return Number.isSafeInteger(score) && score >= 1 && score <= MAX_SCORE;
}

const order = (a, b) => b.score - a.score || a.at - b.at;
async function readBoard(env, game) {
  const raw = await env.BOARDS.get(game, "json");
  return Array.isArray(raw) ? raw.slice(0, MAX_ROWS).filter(row => row &&
    typeof row.id === "string" && typeof row.name === "string" &&
    validScore(row.score) && Number.isSafeInteger(row.at))
    .map(row => ({
      id: row.id.slice(0, 65), name: sanitizeName(row.name), score: row.score,
      flights: Number.isSafeInteger(row.flights) ? Math.max(0, Math.min(row.flights, MAX_RUNS)) : 0, at: row.at,
    })).sort(order) : [];
}

export default {
  async fetch(request, env) {
    const reply = (data, status, options) => json(request, env, data, status, options);
    const url = new URL(request.url);
    const game = gameFromPath(url.pathname);
    if (game === null) return reply({ error: "unknown game" }, 404);
    const from = browserSite(request, env);
    if (request.headers.has("Origin") && !from) return reply({ error: "origin" }, 403);

    if (request.method === "OPTIONS") {
      const proposed = request.headers.get("Access-Control-Request-Method");
      if (!from) return reply({ error: "origin" }, 403);
      if (proposed !== "GET" && (proposed !== "POST" || !game)) return reply({ error: "method" }, 405);
      return new Response(null, { status: 204, headers: httpHeaders(request, env, { preflight: true }) });
    }

    if (request.method === "GET") {
      const accept = await allowed(request, env.BOARD_READ_LIMITER, "board-read");
      if (accept === null) return reply({ error: "temporarily unavailable" }, 503);
      if (!accept) return reply({ error: "slow down" }, 429, { retry: 60 });
      if (!game) {
        const all = await Promise.all(GAMES.map(async id => [id, await readBoard(env, id)]));
        return reply({ boards: Object.fromEntries(all) });
      }
      return reply({ game, rows: await readBoard(env, game) });
    }

    if (request.method !== "POST" || !game) return reply({ error: "method" }, 405);
    if (!from) return reply({ error: "origin" }, 403);
    if (request.headers.get("Content-Type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json")
      return reply({ error: "expected JSON" }, 415);

    let body;
    try {
      body = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(await readBounded(request, 1024)));
    } catch (e) {
      return reply({ error: e instanceof RequestTooLarge ? "request too large" : "bad json" }, e instanceof RequestTooLarge ? 413 : 400);
    }
    if (!body || typeof body !== "object" || Array.isArray(body) ||
        (body.name !== undefined && (typeof body.name !== "string" || body.name.length > 64)) || !validScore(body.score))
      return reply({ error: "bad score or name" }, 400);
    const flights = body.flights ?? body.rides ?? 0;
    if (!Number.isSafeInteger(flights) || flights < 0 || flights > MAX_RUNS)
      return reply({ error: "bad flight or ride count" }, 400);

    const accept = await allowed(request, env.BOARD_WRITE_LIMITER, "board-write");
    if (accept === null) return reply({ error: "temporarily unavailable" }, 503);
    if (!accept) return reply({ error: "slow down" }, 429, { retry: 60 });

    // This is a casual, client-reported score board, not server-validated gameplay.
    const now = Date.now(), name = sanitizeName(body.name ?? ""), rows = await readBoard(env, game);
    const same = rows.find(row => row.name === name && row.score === body.score && row.flights === flights && now >= row.at && now - row.at < REPLAY_MS);
    if (same) return reply({ game, rows, id: same.id });
    const entry = { id: crypto.randomUUID(), name, score: body.score, flights, at: now };
    const top = [...rows, entry].sort(order).slice(0, MAX_ROWS);
    if (top.includes(entry)) await env.BOARDS.put(game, JSON.stringify(top));
    return reply({ game, rows: top, id: entry.id });
  },
};
