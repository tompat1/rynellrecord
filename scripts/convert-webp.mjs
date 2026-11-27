#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const removeOriginals = args.includes("--remove-originals");
const qualityIndex = args.indexOf("--quality");
const quality = qualityIndex >= 0 ? Math.max(1, Math.min(100, Number(args[qualityIndex + 1]) || 82)) : 82;
const targets = args.filter((arg, idx) => (
  arg !== "--remove-originals"
  && arg !== "--quality"
  && (qualityIndex < 0 || idx !== qualityIndex + 1)
));
const roots = targets.length ? targets : ["public/thumbs"];

function hasCommand(cmd) {
  try {
    execFileSync("which", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

const converter = hasCommand("cwebp") ? "cwebp" : hasCommand("magick") ? "magick" : null;
if (!converter) {
  console.error("Neither `cwebp` nor `magick` was found in PATH. Install with: brew install webp");
  process.exit(1);
}

function collectImages(entry) {
  if (!fs.existsSync(entry)) return [];
  const stat = fs.statSync(entry);
  if (stat.isFile()) return /\.(jpe?g|png)$/i.test(entry) ? [entry] : [];
  const files = [];
  for (const name of fs.readdirSync(entry)) {
    const full = path.join(entry, name);
    const childStat = fs.statSync(full);
    if (childStat.isDirectory()) files.push(...collectImages(full));
    else if (/\.(jpe?g|png)$/i.test(name)) files.push(full);
  }
  return files;
}

const images = roots.flatMap(collectImages).sort();
if (!images.length) {
  console.log("No PNG/JPEG images found to convert.");
  process.exit(0);
}

let totalBefore = 0;
let totalAfter = 0;

for (const inputPath of images) {
  const outputPath = inputPath.replace(/\.(jpe?g|png)$/i, ".webp");
  if (converter === "cwebp") {
    execFileSync("cwebp", ["-quiet", "-q", String(quality), inputPath, "-o", outputPath]);
  } else {
    execFileSync("magick", [inputPath, "-quality", String(quality), outputPath]);
  }
  const before = fs.statSync(inputPath).size;
  const after = fs.statSync(outputPath).size;
  totalBefore += before;
  totalAfter += after;
  const savedPct = before ? Math.round(((before - after) / before) * 100) : 0;
  console.log(`${path.basename(inputPath)} -> ${path.basename(outputPath)} (${(before / 1024).toFixed(1)} KB -> ${(after / 1024).toFixed(1)} KB, ${savedPct >= 0 ? `-${savedPct}%` : `+${Math.abs(savedPct)}%`})`);
  if (removeOriginals) fs.unlinkSync(inputPath);
}

const totalSavedPct = totalBefore ? Math.round(((totalBefore - totalAfter) / totalBefore) * 100) : 0;
console.log(`Converted ${images.length} image(s) using ${converter}: ${(totalBefore / 1024).toFixed(1)} KB -> ${(totalAfter / 1024).toFixed(1)} KB (${totalSavedPct >= 0 ? `-${totalSavedPct}%` : `+${Math.abs(totalSavedPct)}%`})`);
