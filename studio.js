const studio = {
  panel: document.querySelector("#musicStudio"),
  modeButton: document.querySelector("#createModeButton"),
  librarySelect: document.querySelector("#studioLibrarySelect"),
  upload: document.querySelector("#studioUpload"),
  sourceStatus: document.querySelector("#studioSourceStatus"),
  waveEditor: document.querySelector("#studioWaveEditor"),
  canvas: document.querySelector("#studioWaveform"),
  empty: document.querySelector("#studioWaveEmpty"),
  startTime: document.querySelector("#studioStartTime"),
  endTime: document.querySelector("#studioEndTime"),
  start: document.querySelector("#selectionStart"),
  end: document.querySelector("#selectionEnd"),
  startOutput: document.querySelector("#selectionStartOutput"),
  endOutput: document.querySelector("#selectionEndOutput"),
  readout: document.querySelector("#selectionReadout"),
  preview: document.querySelector("#previewSelectionButton"),
  analyze: document.querySelector("#analyzeSelectionButton"),
  sheet: document.querySelector("#analysisSheet"),
  measurements: document.querySelector("#measurementGrid"),
  measured: document.querySelector("#measuredDescription"),
  interpreted: document.querySelector("#interpretedDescription"),
  recipe: document.querySelector("#creativeRecipe"),
  tags: document.querySelector("#analysisStyleTags"),
  aiStatus: document.querySelector("#aiConnectionStatus"),
  form: document.querySelector("#compositionForm"),
  preserve: document.querySelector("#preserveMode"),
  theme: document.querySelector("#trackTheme"),
  copyTheme: document.querySelector("#copyThemeButton"),
  saveTheme: document.querySelector("#saveThemeButton"),
  vocalMode: document.querySelector("#vocalMode"),
  vocalistGender: document.querySelector("#vocalistGender"),
  language: document.querySelector("#lyricLanguage"),
  lyricsField: document.querySelector("#lyricsField"),
  lyricsModeBadge: document.querySelector("#lyricsModeBadge"),
  lyricsNote: document.querySelector("#lyricsNote"),
  lyrics: document.querySelector("#trackLyrics"),
  copyLyrics: document.querySelector("#copyLyricsButton"),
  saveLyrics: document.querySelector("#saveLyricsButton"),
  duration: document.querySelector("#trackDuration"),
  durationOutput: document.querySelector("#trackDurationOutput"),
  durationPresets: [...document.querySelectorAll(".duration-preset")],
  renderers: [...document.querySelectorAll('input[name="renderer"]')],
  prompt: document.querySelector("#promptPreview"),
  generate: document.querySelector("#generateTrackButton"),
  generationLight: document.querySelector("#generationLight"),
  generationStatus: document.querySelector("#generationStatus"),
  generatedTake: document.querySelector("#generatedTake"),
  generatedAudio: document.querySelector("#generatedAudio"),
  generatedProvider: document.querySelector("#generatedProvider"),
  generatedSummary: document.querySelector("#generatedSummary"),
  generatedDownload: document.querySelector("#downloadGenerated"),
  toast: document.querySelector("#toast"),
  steps: [...document.querySelectorAll("[data-studio-step]")],
};

const studioState = {
  audioBuffer: null,
  audioContext: null,
  sourceName: "",
  sourceBytes: 0,
  selectionStart: 0,
  selectionEnd: 0,
  pointerAnchor: null,
  playingSource: null,
  localAnalysis: null,
  compositionPlan: null,
  aiAvailable: false,
  generatedUrl: null,
  toastTimer: null,
};

const waveContext = studio.canvas.getContext("2d");

function studioToast(message) {
  window.clearTimeout(studioState.toastTimer);
  studio.toast.textContent = message;
  studio.toast.hidden = false;
  studioState.toastTimer = window.setTimeout(() => { studio.toast.hidden = true; }, 7000);
}

function setStudioStep(step) {
  const order = ["source", "mark", "study", "compose"];
  const current = order.indexOf(step);
  studio.steps.forEach((item) => {
    item.classList.toggle("is-current", item.dataset.studioStep === step);
    item.classList.toggle("is-complete", order.indexOf(item.dataset.studioStep) < current);
  });
}

function formatClock(seconds) {
  const safe = Math.max(0, Number(seconds) || 0);
  const minutes = Math.floor(safe / 60);
  const remainder = (safe % 60).toFixed(1).padStart(4, "0");
  return `${String(minutes).padStart(2, "0")}:${remainder}`;
}

function formatSongLength(seconds) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

function humanFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getAudioContext() {
  if (!studioState.audioContext || studioState.audioContext.state === "closed") {
    studioState.audioContext = new AudioContext();
  }
  return studioState.audioContext;
}

function stopSelectionPreview() {
  if (!studioState.playingSource) return;
  try { studioState.playingSource.stop(); } catch { /* It already ended. */ }
  studioState.playingSource = null;
  studio.preview.innerHTML = '<span class="play-triangle" aria-hidden="true"></span> Hear selection';
}

function resizeStudioCanvas() {
  const bounds = studio.canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  studio.canvas.width = Math.round(bounds.width * ratio);
  studio.canvas.height = Math.round(bounds.height * ratio);
  waveContext.setTransform(ratio, 0, 0, ratio, 0, 0);
  drawSourceWaveform();
}

function waveformPath(width, height, samples, color, selectedOnly = false) {
  const center = height / 2;
  const columns = Math.max(1, Math.floor(width));
  const sampleStep = samples.length / columns;
  waveContext.beginPath();

  for (let x = 0; x < columns; x += 1) {
    const from = Math.floor(x * sampleStep);
    const to = Math.max(from + 1, Math.floor((x + 1) * sampleStep));
    let peak = 0;
    for (let index = from; index < to; index += Math.max(1, Math.floor((to - from) / 12))) {
      peak = Math.max(peak, Math.abs(samples[index] || 0));
    }
    const amplitude = Math.max(1, peak * height * 0.43);
    waveContext.moveTo(x + 0.5, center - amplitude);
    waveContext.lineTo(x + 0.5, center + amplitude);
  }

  waveContext.strokeStyle = color;
  waveContext.lineWidth = selectedOnly ? 1.5 : 1;
  waveContext.stroke();
}

function drawSourceWaveform() {
  const width = studio.canvas.clientWidth;
  const height = studio.canvas.clientHeight;
  waveContext.clearRect(0, 0, width, height);
  if (!studioState.audioBuffer || !width || !height) return;

  const samples = studioState.audioBuffer.getChannelData(0);
  waveformPath(width, height, samples, "rgba(240,236,223,.32)");

  const duration = studioState.audioBuffer.duration;
  const startX = (studioState.selectionStart / duration) * width;
  const endX = (studioState.selectionEnd / duration) * width;
  waveContext.fillStyle = "rgba(189,52,30,.2)";
  waveContext.fillRect(startX, 0, Math.max(1, endX - startX), height);

  waveContext.save();
  waveContext.beginPath();
  waveContext.rect(startX, 0, Math.max(1, endX - startX), height);
  waveContext.clip();
  waveformPath(width, height, samples, "#ed5b35", true);
  waveContext.restore();

  waveContext.fillStyle = "#d9ff47";
  waveContext.fillRect(startX, 0, 2, height);
  waveContext.fillRect(Math.max(startX, endX - 2), 0, 2, height);
}

function updateSelectionControls() {
  if (!studioState.audioBuffer) return;
  const duration = studioState.audioBuffer.duration;
  studioState.selectionStart = Math.max(0, Math.min(studioState.selectionStart, duration));
  studioState.selectionEnd = Math.max(studioState.selectionStart, Math.min(studioState.selectionEnd, duration));
  const selectionDuration = studioState.selectionEnd - studioState.selectionStart;

  studio.start.value = studioState.selectionStart.toFixed(1);
  studio.end.value = studioState.selectionEnd.toFixed(1);
  studio.startOutput.textContent = `${studioState.selectionStart.toFixed(1)} s`;
  studio.endOutput.textContent = `${studioState.selectionEnd.toFixed(1)} s`;
  studio.startTime.textContent = formatClock(studioState.selectionStart);
  studio.endTime.textContent = formatClock(studioState.selectionEnd);
  studio.readout.textContent = selectionDuration >= 3 && selectionDuration <= 30
    ? `${selectionDuration.toFixed(1)} seconds marked · ready to study`
    : "Select between 3 and 30 seconds.";
  const valid = selectionDuration >= 3 && selectionDuration <= 30.05;
  studio.preview.disabled = !valid;
  studio.analyze.disabled = !valid;
  drawSourceWaveform();
}

function setSelection(start, end) {
  const duration = studioState.audioBuffer?.duration || 0;
  let nextStart = Math.max(0, Math.min(start, duration));
  let nextEnd = Math.max(0, Math.min(end, duration));
  if (nextEnd < nextStart) [nextStart, nextEnd] = [nextEnd, nextStart];
  if (nextEnd - nextStart > 30) nextEnd = nextStart + 30;
  studioState.selectionStart = nextStart;
  studioState.selectionEnd = nextEnd;
  updateSelectionControls();
}

async function loadAudioBlob(blob, name) {
  stopSelectionPreview();
  studio.sourceStatus.classList.remove("is-ready");
  studio.sourceStatus.querySelector("small").textContent = "Decoding source";
  studio.sourceStatus.querySelector("strong").textContent = name;
  studio.analyze.disabled = true;
  studio.preview.disabled = true;

  try {
    const buffer = await blob.arrayBuffer();
    const decoded = await getAudioContext().decodeAudioData(buffer.slice(0));
    studioState.audioBuffer = decoded;
    studioState.sourceName = name;
    studioState.sourceBytes = blob.size;
    studioState.localAnalysis = null;
    studioState.compositionPlan = null;
    studio.sheet.hidden = true;
    studio.generatedTake.hidden = true;
    studio.waveEditor.dataset.ready = "true";
    studio.start.disabled = false;
    studio.end.disabled = false;
    studio.start.max = decoded.duration.toFixed(1);
    studio.end.max = decoded.duration.toFixed(1);
    studio.sourceStatus.classList.add("is-ready");
    studio.sourceStatus.querySelector("small").textContent = `${formatClock(decoded.duration)} · ${humanFileSize(blob.size)} · ${decoded.numberOfChannels === 1 ? "mono" : "stereo"}`;
    studio.sourceStatus.querySelector("strong").textContent = name;
    setSelection(0, Math.min(30, decoded.duration));
    resizeStudioCanvas();
    setStudioStep("mark");
  } catch (error) {
    studioState.audioBuffer = null;
    studio.waveEditor.dataset.ready = "false";
    studio.sourceStatus.querySelector("small").textContent = "Could not decode source";
    studio.sourceStatus.querySelector("strong").textContent = error.message || "Unsupported audio format";
    studioToast("This browser could not decode that audio file. Try MP3, M4A, WAV, OGG or WebM.");
  }
}

async function loadLibraryTrack(file) {
  if (!file) return;
  studio.librarySelect.value = file;
  studio.sourceStatus.querySelector("small").textContent = "Recovering original file";
  studio.sourceStatus.querySelector("strong").textContent = file;
  try {
    const response = await fetch(`/download/track/${encodeURIComponent(file)}`);
    if (!response.ok) throw new Error(`Source returned ${response.status}`);
    await loadAudioBlob(await response.blob(), file);
  } catch (error) {
    studioToast(`The library track could not be loaded: ${error.message}`);
    studio.sourceStatus.querySelector("small").textContent = "Source unavailable";
  }
}

function pointerTime(event) {
  const bounds = studio.canvas.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
  return ratio * (studioState.audioBuffer?.duration || 0);
}

function estimateTempo(samples, sampleRate) {
  const hop = 1024;
  const envelope = [];
  let previousEnergy = 0;
  for (let from = 0; from + hop < samples.length; from += hop) {
    let energy = 0;
    for (let index = from; index < from + hop; index += 4) energy += samples[index] * samples[index];
    envelope.push(Math.max(0, energy - previousEnergy));
    previousEnergy = energy;
  }
  const mean = envelope.reduce((sum, value) => sum + value, 0) / Math.max(1, envelope.length);
  const normalized = envelope.map((value) => Math.max(0, value - mean));
  const frameRate = sampleRate / hop;
  let bestBpm = 0;
  let bestScore = 0;
  for (let bpm = 55; bpm <= 180; bpm += 1) {
    const lag = Math.max(1, Math.round((frameRate * 60) / bpm));
    let score = 0;
    for (let index = lag; index < normalized.length; index += 1) score += normalized[index] * normalized[index - lag];
    if (score > bestScore) {
      bestScore = score;
      bestBpm = bpm;
    }
  }
  return bestBpm || null;
}

function analyzeSignal() {
  const buffer = studioState.audioBuffer;
  const from = Math.floor(studioState.selectionStart * buffer.sampleRate);
  const to = Math.floor(studioState.selectionEnd * buffer.sampleRate);
  const source = buffer.getChannelData(0).subarray(from, to);
  const stride = Math.max(1, Math.floor(source.length / 250000));
  let squares = 0;
  let peak = 0;
  let crossings = 0;
  let difference = 0;
  let previous = source[0] || 0;
  let count = 0;

  for (let index = 0; index < source.length; index += stride) {
    const sample = source[index];
    squares += sample * sample;
    peak = Math.max(peak, Math.abs(sample));
    difference += Math.abs(sample - previous);
    if ((sample >= 0) !== (previous >= 0)) crossings += 1;
    previous = sample;
    count += 1;
  }

  const rms = Math.sqrt(squares / Math.max(1, count));
  const loudness = 20 * Math.log10(Math.max(rms, 0.000001));
  const peakDb = 20 * Math.log10(Math.max(peak, 0.000001));
  const crest = peak / Math.max(rms, 0.000001);
  const brightnessRatio = difference / Math.max(1, count) / Math.max(rms, 0.000001);
  const tempo = estimateTempo(source, buffer.sampleRate);
  const brightness = brightnessRatio > 0.72 ? "bright" : brightnessRatio < 0.35 ? "dark" : "balanced";
  const dynamics = crest > 4.8 ? "wide" : crest < 2.5 ? "compressed" : "moderate";
  const energy = loudness > -15 ? "strong" : loudness < -27 ? "gentle" : "restrained";

  return {
    duration: studioState.selectionEnd - studioState.selectionStart,
    sampleRate: buffer.sampleRate,
    channels: buffer.numberOfChannels,
    loudness,
    peakDb,
    tempo,
    brightness,
    dynamics,
    energy,
    zeroCrossingRate: crossings / Math.max(1, count),
  };
}

function extractPlanDetails(plan) {
  if (!plan) return { styles: [], sections: [], hasLyrics: false };
  const styles = new Set([...(plan.positive_global_styles || [])]);
  const sections = [];
  let hasLyrics = false;
  const chunks = plan.chunks || plan.sections || [];

  chunks.forEach((chunk, index) => {
    (chunk.positive_styles || chunk.positive_local_styles || []).forEach((style) => styles.add(style));
    const text = chunk.text || "";
    const sectionName = chunk.section_name || text.match(/^\[([^\]]+)\]/)?.[1] || `Section ${index + 1}`;
    sections.push(sectionName);
    if ((chunk.lines && chunk.lines.length) || text.split("\n").slice(1).join("").trim()) hasLyrics = true;
  });

  return { styles: [...styles].slice(0, 12), sections, hasLyrics };
}

function renderMeasurements(analysis) {
  const values = [
    ["Marked excerpt", `${analysis.duration.toFixed(1)} s`, `${formatClock(studioState.selectionStart)}–${formatClock(studioState.selectionEnd)}`],
    ["Pulse estimate", analysis.tempo ? `≈ ${analysis.tempo} BPM` : "Unresolved", "Approximate, signal-derived"],
    ["Average level", `${analysis.loudness.toFixed(1)} dBFS`, `Peak ${analysis.peakDb.toFixed(1)} dBFS`],
    ["Dynamic shape", analysis.dynamics, `${analysis.energy} energy`],
    ["Signal", `${(analysis.sampleRate / 1000).toFixed(1)} kHz`, `${analysis.channels === 1 ? "Mono" : "Stereo"} · ${analysis.brightness}`],
  ];
  studio.measurements.replaceChildren(...values.map(([label, value, note]) => {
    const card = document.createElement("div");
    card.className = "measurement";
    const labelNode = document.createElement("span");
    const valueNode = document.createElement("strong");
    const noteNode = document.createElement("small");
    labelNode.textContent = label;
    valueNode.textContent = value;
    noteNode.textContent = note;
    card.append(labelNode, valueNode, noteNode);
    return card;
  }));
}

function renderAnalysis(analysis, plan = null) {
  const planDetails = extractPlanDetails(plan);
  const tempoPhrase = analysis.tempo ? `an estimated ${analysis.tempo} beats per minute` : "a pulse that needs musical interpretation";
  studio.measured.textContent = `The marked ${analysis.duration.toFixed(1)}-second excerpt is ${analysis.channels === 1 ? "mono" : "stereo"} at ${(analysis.sampleRate / 1000).toFixed(1)} kHz. It carries ${analysis.energy} average energy, ${analysis.dynamics} dynamics, a ${analysis.brightness} spectral balance, and ${tempoPhrase}.`;

  if (planDetails.styles.length) {
    const structure = planDetails.sections.length ? ` The source reads as ${planDetails.sections.join(" → ")}.` : "";
    studio.interpreted.textContent = `The cloud listening pass describes a ${planDetails.styles.slice(0, 6).join(", ")} direction.${structure}`;
    studio.recipe.textContent = `Keep ${studio.preserve.options[studio.preserve.selectedIndex].text.toLowerCase()}, establish the selected instruments early, and build a clearly new motif rather than reproducing the source recording.`;
  } else {
    studio.interpreted.textContent = `The local signal suggests a ${analysis.energy}, ${analysis.brightness}-toned performance with ${analysis.dynamics} dynamic movement. Instrument identity, key, mode, and cultural character remain interpretive until an AI listening connection is available.`;
    studio.recipe.textContent = `Begin near ${analysis.tempo || "the source"} BPM, keep the ${analysis.brightness} tonal balance and ${analysis.dynamics} dynamic contour, then write a distinct melodic motif around the instruments chosen below.`;
  }

  studio.tags.replaceChildren(...planDetails.styles.slice(0, 8).map((style) => {
    const tag = document.createElement("span");
    tag.textContent = style;
    return tag;
  }));
  renderMeasurements(analysis);
  studio.sheet.hidden = false;
  updatePromptPreview();
}

function audioSelectionToWav() {
  const buffer = studioState.audioBuffer;
  const from = Math.floor(studioState.selectionStart * buffer.sampleRate);
  const to = Math.floor(studioState.selectionEnd * buffer.sampleRate);
  const frames = to - from;
  const channels = Math.min(2, buffer.numberOfChannels);
  const data = new ArrayBuffer(44 + frames * channels * 2);
  const view = new DataView(data);
  const writeText = (offset, text) => [...text].forEach((character, index) => view.setUint8(offset + index, character.charCodeAt(0)));
  writeText(0, "RIFF");
  view.setUint32(4, 36 + frames * channels * 2, true);
  writeText(8, "WAVE");
  writeText(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * channels * 2, true);
  view.setUint16(32, channels * 2, true);
  view.setUint16(34, 16, true);
  writeText(36, "data");
  view.setUint32(40, frames * channels * 2, true);
  let offset = 44;
  for (let frame = 0; frame < frames; frame += 1) {
    for (let channel = 0; channel < channels; channel += 1) {
      const sample = Math.max(-1, Math.min(1, buffer.getChannelData(channel)[from + frame]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([data], { type: "audio/wav" });
}

async function enrichAnalysisWithAi() {
  if (!studioState.aiAvailable) {
    studio.analyze.disabled = false;
    studio.analyze.innerHTML = 'Analyze fragment <span aria-hidden="true">→</span>';
    return null;
  }
  studio.analyze.disabled = true;
  studio.analyze.textContent = "Cloud listening…";
  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "audio/wav",
        "X-Audio-Filename": encodeURIComponent(studioState.sourceName || "reference.wav"),
      },
      body: audioSelectionToWav(),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || `Analysis returned ${response.status}`);
    return payload.composition_plan || null;
  } catch (error) {
    studioToast(`Local analysis is complete, but ElevenLabs could not enrich it: ${error.message}`);
    return null;
  } finally {
    studio.analyze.disabled = false;
    studio.analyze.innerHTML = 'Analyze fragment <span aria-hidden="true">→</span>';
  }
}

async function analyzeSelection() {
  if (!studioState.audioBuffer) return;
  stopSelectionPreview();
  setStudioStep("study");
  studio.analyze.disabled = true;
  studio.analyze.textContent = "Measuring signal…";
  await new Promise((resolve) => window.setTimeout(resolve, 40));
  const analysis = analyzeSignal();
  studioState.localAnalysis = analysis;
  renderAnalysis(analysis);
  const plan = await enrichAnalysisWithAi();
  if (plan) {
    studioState.compositionPlan = plan;
    renderAnalysis(analysis, plan);
  }
  studio.sheet.scrollIntoView({ behavior: "smooth", block: "start" });
  setStudioStep("compose");
}

function selectedInstruments() {
  return [...studio.form.querySelectorAll('input[name="instrument"]:checked')].map((input) => input.value);
}

function vocalistPhrase() {
  const value = studio.vocalistGender.value;
  if (value === "female") return "female lead vocals";
  if (value === "male") return "male lead vocals";
  if (value === "duet") return "male and female duet vocals";
  return "vocals";
}

function buildCompositionPrompt() {
  const instruments = selectedInstruments();
  const analysis = studioState.localAnalysis;
  const details = extractPlanDetails(studioState.compositionPlan);
  const voiceMode = studio.vocalMode.value;
  const singer = vocalistPhrase();
  const theme = studio.theme.value.trim() || "a journey whose emotional meaning changes as the landscape opens";
  const sourceEvidence = analysis
    ? `Use the marked source only as creative guidance: approximately ${analysis.tempo || "an organic"} BPM, ${analysis.brightness} tonal balance, ${analysis.dynamics} dynamics, and ${analysis.energy} energy.`
    : "Use an organic, human folk performance with natural timing.";
  const planEvidence = details.styles.length ? `Relevant source characteristics: ${details.styles.slice(0, 8).join(", ")}.` : "";
  const voiceInstruction = voiceMode === "instrumental"
    ? "Make it fully instrumental, with no sung or spoken voice."
    : voiceMode === "provided"
      ? `Use ${studio.language.value || "English"} ${singer} and these exact user-provided lyrics:\n${studio.lyrics.value.trim() || "[Instrumental until lyrics are supplied]"}`
      : `Write original ${studio.language.value || "English"} folk lyrics about ${theme}, sung with ${singer}, with concise verses and a memorable chorus.`;

  return [
    `Create a wholly original folk composition about ${theme}.`,
    sourceEvidence,
    planEvidence,
    `Carry forward ${studio.preserve.value}, without copying a recognizable melody or recording.`,
    `Feature ${instruments.length ? instruments.join(", ") : "a small acoustic folk ensemble"}.`,
    voiceInstruction,
    "Use a clear introduction, thematic development, contrast, and a resolved ending. Keep the performance intimate, acoustic, expressive, and production-ready.",
  ].filter(Boolean).join(" ");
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

function base64ToBlob(base64, mimeType) {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return new Blob([bytes], { type: mimeType || "audio/mpeg" });
}

const copyTimers = new WeakMap();
let lastCopyMessage = "";

function reportCopyStatus(button, ok, customMessage = "") {
  const tip = button.nextElementSibling;
  window.clearTimeout(copyTimers.get(button));
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");
  let message = customMessage || (ok ? "Copied" : "Copy failed");
  if (message === lastCopyMessage) message += "\u00A0";
  lastCopyMessage = message;
  if (tip) tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");
  window.requestAnimationFrame(() => {
    if (tip) tip.textContent = message;
  });
  copyTimers.set(button, window.setTimeout(() => {
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    if (tip) tip.textContent = "";
  }, 2000));
}

async function copyTargetText(button, target) {
  const text = target.matches("input, textarea") ? target.value.trim() : target.innerText.trim();
  if (!text) {
    reportCopyStatus(button, false, "Nothing to copy");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    reportCopyStatus(button, true);
  } catch {
    reportCopyStatus(button, false);
  }
}

function saveFieldText(textarea, filenamePrefix, label) {
  const text = textarea.value.trim();
  if (!text) {
    studioToast(`Nothing in ${label} to save yet.`);
    return;
  }
  const blob = new Blob([`${text}\n`], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filenamePrefix}-${Date.now()}.txt`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  studioToast(`Saved ${label} as a .txt file.`);
}

function syncDurationPresets(seconds) {
  studio.durationPresets.forEach((button) => {
    const active = Number(button.dataset.duration) === seconds;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function updatePromptPreview() {
  const seconds = Number(studio.duration.value);
  studio.durationOutput.textContent = formatSongLength(seconds);
  syncDurationPresets(seconds);

  const voiceMode = studio.vocalMode.value;
  const isInstrumental = voiceMode === "instrumental";
  studio.vocalistGender.disabled = isInstrumental;
  studio.lyricsField.hidden = isInstrumental;
  if (voiceMode === "provided") {
    studio.lyricsModeBadge.textContent = "Your lyrics";
    studio.lyrics.placeholder = "Write verses and chorus here…";
    studio.lyricsNote.textContent = "These exact lyrics are included in the composition brief for Eleven Music.";
  } else if (voiceMode === "generated") {
    studio.lyricsModeBadge.textContent = "Generated from theme";
    studio.lyrics.placeholder = "Generated lyrics will appear here after Eleven Music creates the track.";
    studio.lyricsNote.textContent = "Eleven Music writes lyrics from your theme and populates this box when the track is created. Copy, save, or switch to “Use my lyrics” to edit and reuse them.";
  }

  studio.prompt.textContent = buildCompositionPrompt();
  updateRendererInterface();
}

function setGenerationState(state, message) {
  studio.generationLight.classList.toggle("is-ready", state === "ready");
  studio.generationLight.classList.toggle("is-busy", state === "busy");
  studio.generationStatus.textContent = message;
  studio.generate.disabled = state === "busy";
}

function selectedRenderer() {
  return studio.renderers.find((input) => input.checked)?.value || "local";
}

function updateRendererInterface() {
  const renderer = selectedRenderer();
  if (renderer === "local") {
    studio.generate.innerHTML = 'Render local WAV <span aria-hidden="true">↗</span>';
    const vocalNote = studio.vocalMode.value === "instrumental"
      ? ""
      : " Lyrics remain in the brief, but this renderer produces an instrumental sketch.";
    setGenerationState("ready", `Rynell Local renders privately in this browser with no credits.${vocalNote}`);
  } else {
    studio.generate.innerHTML = 'Create with Eleven Music <span aria-hidden="true">↗</span>';
    setGenerationState(
      studioState.aiAvailable ? "ready" : "idle",
      studioState.aiAvailable
        ? "Eleven Music v2.5 is connected. This render can use account credits."
        : "Add ELEVENLABS_API_KEY to .env and restart the server to use Eleven Music.",
    );
  }
}

function publishGeneratedAudio(audio, options) {
  if (studioState.generatedUrl) URL.revokeObjectURL(studioState.generatedUrl);
  studioState.generatedUrl = URL.createObjectURL(audio);
  studio.generatedAudio.src = studioState.generatedUrl;
  studio.generatedDownload.href = studioState.generatedUrl;
  studio.generatedDownload.download = `rynell-${Date.now()}.${options.extension}`;
  studio.generatedDownload.textContent = `Download ${options.extension.toUpperCase()}`;
  studio.generatedProvider.textContent = options.provider;
  studio.generatedSummary.textContent = options.summary;
  studio.generatedTake.hidden = false;
  studio.generatedTake.scrollIntoView({ behavior: "smooth", block: "center" });
}

async function generateLocalTrack() {
  const duration = Number(studio.duration.value);
  const analysis = studioState.localAnalysis;
  setGenerationState("busy", "Rynell Local is writing the motif, voicing the ensemble, and bouncing a WAV in this browser…");
  studio.generate.textContent = "Rendering locally…";
  await new Promise((resolve) => window.setTimeout(resolve, 50));
  const result = await window.RynellRenderer.render({
    duration,
    tempo: analysis.tempo || 96,
    dynamics: analysis.dynamics,
    brightness: analysis.brightness,
    instruments: selectedInstruments(),
    theme: studio.theme.value.trim(),
    sourceName: studioState.sourceName,
  });
  publishGeneratedAudio(result.blob, {
    extension: "wav",
    provider: "Rynell Local · browser render",
    summary: `${formatSongLength(duration)} · ${result.metadata.key} · ${result.metadata.tempo} BPM · ${selectedInstruments().join(", ") || "folk ensemble"} · instrumental sketch`,
  });
  setGenerationState("ready", "The local WAV is ready. It never left this browser.");
}

async function generateElevenTrack() {
  if (!studioState.aiAvailable) {
    throw new Error("Add ELEVENLABS_API_KEY to the local .env file and restart the server first.");
  }
  if (studio.vocalMode.value === "provided" && !studio.lyrics.value.trim()) {
    studio.lyrics.focus();
    throw new Error("Add your lyrics, or switch Voice to instrumental or generated lyrics.");
  }

  const prompt = buildCompositionPrompt();
  setGenerationState("busy", "Eleven Music is planning the form, arranging the instruments, and rendering the track…");
  studio.generate.textContent = "Creating with Eleven…";
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      prompt,
      durationMs: Number(studio.duration.value) * 1000,
      forceInstrumental: studio.vocalMode.value === "instrumental",
      sourceCompositionPlan: studioState.compositionPlan,
    }),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || `Generation returned ${response.status}`);
  }
  const contentType = response.headers.get("content-type") || "";
  let audio;
  if (contentType.includes("application/json")) {
    const payload = await response.json();
    audio = base64ToBlob(payload.audioBase64, payload.mimeType);
    const returnedLyrics = (payload.lyrics || extractLyricsFromPlan(payload.compositionPlan) || "").trim();
    if (returnedLyrics && studio.vocalMode.value !== "instrumental") {
      studio.lyrics.value = returnedLyrics;
      studio.lyricsField.hidden = false;
    }
  } else {
    audio = await response.blob();
  }
  const singerSummary = studio.vocalMode.value !== "instrumental" && studio.vocalistGender.value !== "any"
    ? ` · ${studio.vocalistGender.options[studio.vocalistGender.selectedIndex].text}`
    : "";
  publishGeneratedAudio(audio, {
    extension: "mp3",
    provider: "Eleven Music v2.5",
    summary: `${formatSongLength(Number(studio.duration.value))} · ${selectedInstruments().join(", ") || "folk ensemble"} · ${studio.vocalMode.options[studio.vocalMode.selectedIndex].text}${singerSummary}`,
  });
  setGenerationState("ready", "The Eleven Music track is ready to hear and download.");
}

async function generateTrack(event) {
  event.preventDefault();
  if (!studioState.localAnalysis) {
    studioToast("Analyze a marked fragment before creating the new track.");
    return;
  }
  const renderer = selectedRenderer();
  try {
    if (renderer === "local") await generateLocalTrack();
    else await generateElevenTrack();
  } catch (error) {
    setGenerationState("ready", `Generation stopped: ${error.message}`);
    studioToast(`The new track could not be created: ${error.message}`);
  } finally {
    updateRendererInterface();
  }
}

async function checkStudioApi() {
  try {
    const response = await fetch("/api/status");
    const status = await response.json();
    studioState.aiAvailable = Boolean(status.elevenlabs);
  } catch {
    studioState.aiAvailable = false;
  }

  if (studioState.aiAvailable) {
    studio.aiStatus.textContent = "ElevenLabs · connected · credits";
    studio.aiStatus.classList.add("is-connected");
  } else {
    studio.aiStatus.textContent = "Local analysis only";
    studio.aiStatus.classList.remove("is-connected");
  }
  updateRendererInterface();
}

studio.librarySelect.addEventListener("change", () => loadLibraryTrack(studio.librarySelect.value));
studio.upload.addEventListener("change", () => {
  const file = studio.upload.files?.[0];
  if (!file) return;
  studio.librarySelect.value = "";
  loadAudioBlob(file, file.name);
});

document.querySelectorAll(".track-analyze").forEach((button) => {
  button.addEventListener("click", async () => {
    studio.modeButton.click();
    await loadLibraryTrack(button.dataset.sourceFile);
    studio.panel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

studio.canvas.addEventListener("pointerdown", (event) => {
  if (!studioState.audioBuffer) return;
  studio.canvas.setPointerCapture(event.pointerId);
  studioState.pointerAnchor = pointerTime(event);
  setSelection(studioState.pointerAnchor, studioState.pointerAnchor);
});

studio.canvas.addEventListener("pointermove", (event) => {
  if (studioState.pointerAnchor === null) return;
  setSelection(studioState.pointerAnchor, pointerTime(event));
});

studio.canvas.addEventListener("pointerup", () => {
  studioState.pointerAnchor = null;
});

studio.start.addEventListener("input", () => {
  let start = Number(studio.start.value);
  const end = studioState.selectionEnd;
  if (end - start > 30) start = end - 30;
  if (end - start < 0.1) start = Math.max(0, end - 0.1);
  setSelection(start, end);
});

studio.end.addEventListener("input", () => {
  const start = studioState.selectionStart;
  let end = Number(studio.end.value);
  if (end - start > 30) end = start + 30;
  if (end - start < 0.1) end = Math.min(studioState.audioBuffer.duration, start + 0.1);
  setSelection(start, end);
});

studio.preview.addEventListener("click", async () => {
  if (studioState.playingSource) {
    stopSelectionPreview();
    return;
  }
  const context = getAudioContext();
  if (context.state === "suspended") await context.resume();
  const source = context.createBufferSource();
  source.buffer = studioState.audioBuffer;
  source.connect(context.destination);
  source.addEventListener("ended", stopSelectionPreview, { once: true });
  source.start(0, studioState.selectionStart, studioState.selectionEnd - studioState.selectionStart);
  studioState.playingSource = source;
  studio.preview.textContent = "Stop listening";
});

studio.analyze.addEventListener("click", analyzeSelection);
if ("CommandEvent" in window) {
  document.addEventListener("command", (event) => {
    if (event.command === "--copy") copyTargetText(event.source, event.target);
  }, true);
} else {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest('button[command="--copy"]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute("commandfor"));
    if (target) copyTargetText(button, target);
  });
}
studio.saveTheme.addEventListener("click", () => saveFieldText(studio.theme, "rynell-theme", "main theme or scene"));
studio.saveLyrics.addEventListener("click", () => saveFieldText(studio.lyrics, "rynell-lyrics", "lyrics"));
studio.durationPresets.forEach((button) => {
  button.addEventListener("click", () => {
    studio.duration.value = button.dataset.duration;
    updatePromptPreview();
  });
});
studio.form.addEventListener("input", updatePromptPreview);
studio.form.addEventListener("change", updatePromptPreview);
studio.form.addEventListener("submit", generateTrack);
window.addEventListener("resize", resizeStudioCanvas);
window.addEventListener("beforeunload", () => {
  stopSelectionPreview();
  if (studioState.generatedUrl) URL.revokeObjectURL(studioState.generatedUrl);
});

updatePromptPreview();
checkStudioApi();
