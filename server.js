const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const requestedPort = process.env.PORT ? Number(process.env.PORT) : null;
const defaultPort = 4173;
const root = __dirname;
const hotReloadEnabled = process.env.HOT_RELOAD === "1";
const hotReloadClients = new Set();
let hotReloadWatcher = null;
let hotReloadDebounce = null;
const serverBootId = Date.now();

function broadcastHotReload(payload) {
  const message = `data: ${JSON.stringify(payload)}\n\n`;
  for (const client of hotReloadClients) {
    try {
      client.write(message);
    } catch {
      hotReloadClients.delete(client);
    }
  }
}

if (hotReloadEnabled) {
  const publicDir = path.join(root, "public");
  let pendingFile = "";
  hotReloadWatcher = fs.watch(publicDir, { recursive: true }, (_eventType, filename) => {
    if (!filename) return;
    const normalized = String(filename).replace(/\\/g, "/");
    if (normalized.startsWith(".") || normalized.endsWith("~")) return;
    pendingFile = normalized;
    clearTimeout(hotReloadDebounce);
    hotReloadDebounce = setTimeout(() => {
      const isCss = pendingFile.endsWith(".css");
      broadcastHotReload({ type: isCss ? "css" : "reload", file: `/${pendingFile}`, ts: Date.now() });
      console.log(`[hot-reload] ${isCss ? "CSS updated" : "Reloading"}: /${pendingFile}`);
    }, 60);
  });
}

function loadLocalEnvironment() {
  const filename = path.join(root, ".env");
  if (!fs.existsSync(filename)) return;
  for (const line of fs.readFileSync(filename, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const separator = trimmed.indexOf("=");
    const key = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (key && !process.env[key]) process.env[key] = value;
  }
}

loadLocalEnvironment();
const elevenLabsApiKey = process.env.ELEVENLABS_API_KEY || "";
const elevenLabsOrigin = "https://api.elevenlabs.io/v1";
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
};

const musicOrigin = "https://landsvag.magnusengstrom.com/assets/music";
const tracks = [
  "the-fiddles-last-bow.m4a",
  "the-fiddles-last-bow-2.m4a",
  "hargalaten.m4a",
  "nattens-kall.m4a",
  "nattens-sang-dalarna.m4a",
  "frost-on-the-wire.m4a",
];

const crcTable = Array.from({ length: 256 }, (_, index) => {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});

function crc32(buffer) {
  let value = 0xffffffff;
  for (const byte of buffer) value = crcTable[(value ^ byte) & 0xff] ^ (value >>> 8);
  return (value ^ 0xffffffff) >>> 0;
}

function zipDateTime(date = new Date()) {
  const year = Math.max(1980, date.getFullYear());
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const day = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, day };
}

function createStoreZip(files) {
  const localParts = [];
  const centralParts = [];
  const { time, day } = zipDateTime();
  let offset = 0;

  for (const file of files) {
    const name = Buffer.from(file.name);
    const checksum = crc32(file.data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(day, 12);
    local.writeUInt32LE(checksum, 14);
    local.writeUInt32LE(file.data.length, 18);
    local.writeUInt32LE(file.data.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    localParts.push(local, name, file.data);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(0, 10);
    central.writeUInt16LE(time, 12);
    central.writeUInt16LE(day, 14);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(file.data.length, 20);
    central.writeUInt32LE(file.data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    centralParts.push(central, name);
    offset += local.length + name.length + file.data.length;
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...localParts, ...centralParts, end]);
}

async function fetchTrack(name) {
  const upstream = await fetch(`${musicOrigin}/${encodeURIComponent(name)}`);
  if (!upstream.ok) throw new Error(`Source returned ${upstream.status} for ${name}`);
  return Buffer.from(await upstream.arrayBuffer());
}

function sendJson(response, status, data) {
  const body = Buffer.from(JSON.stringify(data));
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": body.length,
    "Cache-Control": "no-store",
  });
  response.end(body);
}

async function readRequestBody(request, limit) {
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > limit) {
      const error = new Error("Request body is too large");
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function elevenLabsError(upstream) {
  const type = upstream.headers.get("content-type") || "";
  if (type.includes("application/json")) {
    const payload = await upstream.json().catch(() => ({}));
    return payload.detail?.message || payload.detail || payload.message || payload.error || `ElevenLabs returned ${upstream.status}`;
  }
  return (await upstream.text().catch(() => "")) || `ElevenLabs returned ${upstream.status}`;
}

function requireElevenLabs(response) {
  if (elevenLabsApiKey) return true;
  sendJson(response, 503, { error: "ELEVENLABS_API_KEY is not configured in the local .env file." });
  return false;
}

function sanitizeCompositionPlan(rawPlan) {
  if (!rawPlan || typeof rawPlan !== "object") return null;
  const rawChunks = Array.isArray(rawPlan.chunks) ? rawPlan.chunks : [];
  if (!rawChunks.length) return null;
  const chunks = [];
  let totalMs = 0;

  for (const item of rawChunks.slice(0, 30)) {
    if (!item || typeof item !== "object") continue;
    const durationMs = Math.max(3000, Math.min(120000, Math.round(Number(item.duration_ms) || 15000)));
    if (totalMs + durationMs > 600000) break;
    totalMs += durationMs;
    const positiveStyles = Array.isArray(item.positive_styles)
      ? item.positive_styles.map((tag) => String(tag || "").trim()).filter(Boolean).slice(0, 50)
      : [];
    const negativeStyles = Array.isArray(item.negative_styles)
      ? item.negative_styles.map((tag) => String(tag || "").trim()).filter(Boolean).slice(0, 50)
      : [];
    const adherence = ["low", "medium", "high"].includes(item.context_adherence) ? item.context_adherence : "high";
    chunks.push({
      text: typeof item.text === "string" ? item.text.trim() : "",
      duration_ms: durationMs,
      positive_styles: positiveStyles,
      negative_styles: negativeStyles,
      context_adherence: adherence,
    });
  }

  return chunks.length ? { chunks } : null;
}

function extractLyricsFromPlan(plan) {
  if (!plan || typeof plan !== "object") return "";
  const chunks = Array.isArray(plan.chunks) ? plan.chunks : Array.isArray(plan.sections) ? plan.sections : [];
  const parts = [];
  for (const chunk of chunks) {
    if (!chunk || typeof chunk !== "object") continue;
    if (typeof chunk.text === "string" && chunk.text.trim()) {
      parts.push(chunk.text.trim());
      continue;
    }
    if (Array.isArray(chunk.lines) && chunk.lines.length) {
      const heading = chunk.section_name ? `[${chunk.section_name}]\n` : "";
      parts.push(`${heading}${chunk.lines.join("\n").trim()}`);
    }
  }
  return parts.join("\n\n").trim();
}

const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, `http://${request.headers.host}`).pathname;

  if (pathname === "/api/status" && request.method === "GET") {
    sendJson(response, 200, {
      elevenlabs: Boolean(elevenLabsApiKey),
      model: "music_v2_5",
      local_analysis: true,
      max_duration_ms: 600000,
    });
    return;
  }

  if (pathname === "/api/analyze" && request.method === "POST") {
    if (!requireElevenLabs(response)) return;
    try {
      const audio = await readRequestBody(request, 16 * 1024 * 1024);
      if (!audio.length) {
        sendJson(response, 400, { error: "No marked audio fragment was received." });
        return;
      }
      const form = new FormData();
      form.append("file", new Blob([audio], { type: request.headers["content-type"] || "audio/wav" }), "rynell-reference.wav");
      form.append("extract_composition_plan", "music_v2_5");
      form.append("with_timestamps", "true");
      form.append("with_waveform_visual", "true");
      const upstream = await fetch(`${elevenLabsOrigin}/music/upload`, {
        method: "POST",
        headers: { "xi-api-key": elevenLabsApiKey },
        body: form,
      });
      if (!upstream.ok) throw new Error(await elevenLabsError(upstream));
      const result = await upstream.json();
      sendJson(response, 200, {
        song_id: result.song_id,
        composition_plan: result.composition_plan || null,
        words_timestamps: result.words_timestamps || null,
        waveform_visual: result.waveform_visual || null,
      });
    } catch (error) {
      sendJson(response, error.status || 502, { error: error.message || "The cloud listening pass failed." });
    }
    return;
  }

  if (pathname === "/api/plan" && request.method === "POST") {
    if (!requireElevenLabs(response)) return;
    try {
      const body = await readRequestBody(request, 1024 * 1024);
      const input = JSON.parse(body.toString("utf8"));
      const prompt = typeof input.prompt === "string" ? input.prompt.trim().slice(0, 4100) : "";
      const durationMs = Math.max(15000, Math.min(600000, Number(input.durationMs) || 60000));
      if (!prompt) {
        sendJson(response, 400, { error: "A composition instruction is required." });
        return;
      }
      const planRequest = {
        prompt,
        music_length_ms: durationMs,
        model_id: "music_v2_5",
      };
      if (input.sourceCompositionPlan && typeof input.sourceCompositionPlan === "object") {
        planRequest.source_composition_plan = input.sourceCompositionPlan;
      }
      const planResponse = await fetch(`${elevenLabsOrigin}/music/plan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": elevenLabsApiKey,
        },
        body: JSON.stringify(planRequest),
      });
      if (!planResponse.ok) throw new Error(await elevenLabsError(planResponse));
      const compositionPlan = await planResponse.json();
      sendJson(response, 200, {
        compositionPlan,
        lyrics: extractLyricsFromPlan(compositionPlan),
      });
    } catch (error) {
      const status = error instanceof SyntaxError ? 400 : error.status || 502;
      sendJson(response, status, { error: error.message || "Could not draft a composition plan." });
    }
    return;
  }

  if (pathname === "/api/generate" && request.method === "POST") {
    if (!requireElevenLabs(response)) return;
    try {
      const body = await readRequestBody(request, 2 * 1024 * 1024);
      const input = JSON.parse(body.toString("utf8"));
      const customPlan = sanitizeCompositionPlan(input.compositionPlan);
      let compositionPlan = customPlan;

      if (!compositionPlan) {
        const prompt = typeof input.prompt === "string" ? input.prompt.trim().slice(0, 4100) : "";
        const durationMs = Math.max(15000, Math.min(600000, Number(input.durationMs) || 60000));
        if (!prompt) {
          sendJson(response, 400, { error: "A composition instruction or arrangement plan is required." });
          return;
        }

        const planRequest = {
          prompt,
          music_length_ms: durationMs,
          model_id: "music_v2_5",
        };
        if (input.sourceCompositionPlan && typeof input.sourceCompositionPlan === "object") {
          planRequest.source_composition_plan = input.sourceCompositionPlan;
        }

        const planResponse = await fetch(`${elevenLabsOrigin}/music/plan`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "xi-api-key": elevenLabsApiKey,
          },
          body: JSON.stringify(planRequest),
        });
        if (!planResponse.ok) throw new Error(await elevenLabsError(planResponse));
        compositionPlan = await planResponse.json();
      }

      const musicResponse = await fetch(`${elevenLabsOrigin}/music?output_format=mp3_48000_192`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": elevenLabsApiKey,
        },
        body: JSON.stringify({
          composition_plan: compositionPlan,
          model_id: "music_v2_5",
          store_for_inpainting: false,
          sign_with_c2pa: true,
        }),
      });
      if (!musicResponse.ok) throw new Error(await elevenLabsError(musicResponse));
      const audio = Buffer.from(await musicResponse.arrayBuffer());
      const mimeType = musicResponse.headers.get("content-type") || "audio/mpeg";
      const songId = musicResponse.headers.get("song-id") || "";
      if ((request.headers.accept || "").includes("application/json")) {
        sendJson(response, 200, {
          audioBase64: audio.toString("base64"),
          mimeType,
          songId,
          compositionPlan,
          lyrics: extractLyricsFromPlan(compositionPlan),
        });
        return;
      }
      response.writeHead(200, {
        "Content-Type": mimeType,
        "Content-Length": audio.length,
        "Content-Disposition": 'attachment; filename="rynell-new-composition.mp3"',
        "Cache-Control": "no-store",
        "X-Song-Id": songId,
      });
      response.end(audio);
    } catch (error) {
      const status = error instanceof SyntaxError ? 400 : error.status || 502;
      sendJson(response, status, { error: error.message || "Music generation failed." });
    }
    return;
  }

  if (pathname === "/__hot-reload" && hotReloadEnabled) {
    response.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store",
      Connection: "keep-alive",
    });
    response.write(`data: ${JSON.stringify({ type: "connected", bootId: serverBootId })}\n\n`);
    hotReloadClients.add(response);
    request.on("close", () => hotReloadClients.delete(response));
    return;
  }

  if (pathname.startsWith("/download/track/")) {
    const name = decodeURIComponent(pathname.slice("/download/track/".length));
    if (!tracks.includes(name)) {
      response.writeHead(404).end("Unknown track");
      return;
    }
    try {
      const data = await fetchTrack(name);
      response.writeHead(200, {
        "Content-Type": "audio/mp4",
        "Content-Length": data.length,
        "Content-Disposition": `attachment; filename="${name}"`,
        "Cache-Control": "no-store",
      });
      response.end(data);
    } catch (error) {
      response.writeHead(502).end(`Could not fetch source audio: ${error.message}`);
    }
    return;
  }

  if (pathname === "/download/all") {
    try {
      const files = await Promise.all(tracks.map(async (name) => ({ name, data: await fetchTrack(name) })));
      const zip = createStoreZip(files);
      response.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Length": zip.length,
        "Content-Disposition": "attachment; filename=\"landsvag-original-soundtrack.zip\"",
        "Cache-Control": "no-store",
      });
      response.end(zip);
    } catch (error) {
      response.writeHead(502).end(`Could not package source audio: ${error.message}`);
    }
    return;
  }

  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const publicRoot = path.join(root, "public");
  const filePath = path.resolve(publicRoot, `.${requestedPath}`);

  if (!filePath.startsWith(`${publicRoot}${path.sep}`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, contents) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500).end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    response.end(contents);
  });
});

let activePort = requestedPort || defaultPort;
const maxPortAttempts = requestedPort ? 1 : 20;
let portAttempts = 0;

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    portAttempts += 1;
    if (portAttempts < maxPortAttempts) {
      activePort += 1;
      server.listen(activePort, "127.0.0.1");
      return;
    }
    console.error(`Port ${activePort} is already in use. Stop the existing server or set PORT=<port>.`);
    process.exit(1);
  }
  throw error;
});

server.on("listening", () => {
  if (!requestedPort && activePort !== defaultPort) {
    console.log(`Port ${defaultPort} is in use; using http://localhost:${activePort}`);
  }
  console.log(`Rynell Recorder is ready at http://localhost:${activePort}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    clearTimeout(hotReloadDebounce);
    if (hotReloadWatcher) hotReloadWatcher.close();
    for (const client of hotReloadClients) client.end();
    server.close(() => process.exit(0));
  });
}

server.listen(activePort, "127.0.0.1");
