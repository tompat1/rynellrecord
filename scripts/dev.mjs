import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const hotReloadPort = Number(process.env.HOT_RELOAD_PORT) || 4179;
const clients = new Set();

function broadcast(payload) {
  const message = `data: ${JSON.stringify(payload)}\n\n`;
  for (const res of clients) {
    try {
      res.write(message);
    } catch {
      clients.delete(res);
    }
  }
}

const appPort = Number(process.env.WRANGLER_PORT || process.env.PORT) || 8787;
const sseServer = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "127.0.0.1"}`);
  const accept = String(req.headers.accept || "");
  if (accept.includes("text/html") && !accept.includes("text/event-stream")) {
    res.writeHead(302, { Location: `http://localhost:${appPort}/` }).end();
    return;
  }
  if (url.pathname !== "/__hot-reload") {
    res.writeHead(404).end("Not found");
    return;
  }
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-store",
    Connection: "keep-alive",
    "Access-Control-Allow-Origin": "*",
  });
  res.write(`data: ${JSON.stringify({ type: "connected", ts: Date.now() })}\n\n`);
  clients.add(res);
  req.on("close", () => clients.delete(res));
});

const heartbeat = setInterval(() => {
  for (const res of clients) {
    try {
      res.write(": ping\n\n");
    } catch {
      clients.delete(res);
    }
  }
}, 25000);

let debounceTimer = null;
let pendingFile = "";
const watcher = fs.watch(publicDir, { recursive: true }, (_eventType, filename) => {
  if (!filename) return;
  const normalized = String(filename).replace(/\\/g, "/");
  if (normalized.startsWith(".") || normalized.endsWith("~")) return;
  pendingFile = normalized;
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    const isCss = pendingFile.endsWith(".css");
    broadcast({ type: isCss ? "css" : "reload", file: `/${pendingFile}`, ts: Date.now() });
    console.log(`[hot-reload] ${isCss ? "CSS updated" : "Reloading"}: /${pendingFile}`);
  }, 60);
});

sseServer.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.warn(`[hot-reload] Port ${hotReloadPort} already in use; continuing with Wrangler only.`);
    return;
  }
  console.error("[hot-reload] Error:", error.message);
});

sseServer.listen(hotReloadPort, "127.0.0.1", () => {
  console.log(`[hot-reload] Watching public/ — open the app at http://localhost:${appPort}`);
});

const localWranglerBin = path.join(root, "node_modules", ".bin", process.platform === "win32" ? "wrangler.cmd" : "wrangler");
const extraArgs = process.argv.slice(2);
const useNpx = !fs.existsSync(localWranglerBin);
const wrangler = spawn(
  useNpx ? (process.platform === "win32" ? "npx.cmd" : "npx") : localWranglerBin,
  useNpx ? ["wrangler", "dev", "--live-reload", ...extraArgs] : ["dev", "--live-reload", ...extraArgs],
  {
    cwd: root,
    stdio: "inherit",
    env: process.env,
  },
);

function shutdown(code = 0) {
  clearTimeout(debounceTimer);
  clearInterval(heartbeat);
  watcher.close();
  for (const res of clients) res.end();
  sseServer.close(() => process.exit(code));
  setTimeout(() => process.exit(code), 1000).unref();
}

wrangler.on("exit", (code) => shutdown(code ?? 0));
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    if (!wrangler.killed) wrangler.kill(signal);
  });
}
