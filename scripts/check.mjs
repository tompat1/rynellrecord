#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const JS_FILES = [
  "worker.js",
  "server.js",
  "scripts/check.mjs",
  "scripts/dev.mjs",
  "scripts/audit-mobile.mjs",
  "scripts/convert-webp.mjs",
  "public/app.js",
  "public/local-renderer.js",
  "public/studio.js",
  "public/studio-stage.js",
  "public/studio-compose-tools.js",
  "public/studio-artists.js",
];

const TEXT_FILES = [
  ...JS_FILES,
  "public/index.html",
  "public/styles.css",
];

const FORBIDDEN_MARKERS = [
  { label: "truncated diff preview marker", pattern: /\[truncated for diff preview\]/i },
  { label: "unresolved git merge conflict marker", pattern: /^(<{7}\s|={7}$|>{7}\s)/m },
];

let failed = false;

for (const file of TEXT_FILES) {
  const abs = resolve(process.cwd(), file);
  const content = readFileSync(abs, "utf8");
  for (const rule of FORBIDDEN_MARKERS) {
    if (rule.pattern.test(content)) {
      console.error(`FAIL: ${file} contains ${rule.label}`);
      failed = true;
    }
  }
}

for (const file of JS_FILES) {
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
  } catch {
    console.error(`FAIL: syntax check failed for ${file}`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}
console.log(`OK: ${JS_FILES.length} JS files syntax-checked and ${TEXT_FILES.length} source files verified clean.`);
