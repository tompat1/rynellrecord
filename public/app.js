const elements = {
  panel: document.querySelector(".recorder-panel"),
  scope: document.querySelector(".scope"),
  canvas: document.querySelector("#waveform"),
  timer: document.querySelector("#timer"),
  status: document.querySelector("#statusText"),
  source: document.querySelector("#sourceText"),
  bytes: document.querySelector("#bytesText"),
  storageMode: document.querySelector("#storageMode"),
  format: document.querySelector("#formatText"),
  level: document.querySelector("#levelBar"),
  note: document.querySelector("#recorderNote"),
  start: document.querySelector("#startButton"),
  pause: document.querySelector("#pauseButton"),
  stop: document.querySelector("#stopButton"),
  micButton: document.querySelector("#recordMicButton"),
  takePanel: document.querySelector("#takePanel"),
  takeDuration: document.querySelector("#takeDuration"),
  preview: document.querySelector("#audioPreview"),
  download: document.querySelector("#downloadButton"),
  toast: document.querySelector("#toast"),
  modeButtons: [...document.querySelectorAll(".mode-button")],
  captureView: document.querySelector("#captureView"),
  sourceLibrary: document.querySelector("#sourceLibrary"),
  musicStudio: document.querySelector("#musicStudio"),
  studySection: document.querySelector("#studySection"),
  composeSection: document.querySelector("#composeSection"),
  merchView: document.querySelector("#merchView"),
  crumbText: document.querySelector("#crumbText"),
  instructions: document.querySelector("#recorderInstructions"),
  downloadAll: document.querySelector("#downloadAllButton"),
  libraryNote: document.querySelector("#libraryNote"),
};

let displayStream = null;
let audioStream = null;
let mediaRecorder = null;
let audioContext = null;
let analyser = null;
let recordedChunks = [];
let fileHandle = null;
let fileWriter = null;
let writeQueue = Promise.resolve();
let diskWriteError = null;
let outputPrepared = false;
let recordedBytes = 0;
let animationFrame = null;
let timerFrame = null;
let recordingStartedAt = 0;
let accumulatedTime = 0;
let pauseStartedAt = 0;
let previewUrl = null;
let toastTimer = null;

const canvasContext = elements.canvas.getContext("2d");

function bestMimeType() {
  if (!window.MediaRecorder) return "";
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/ogg;codecs=opus",
    "audio/mp4",
    "audio/webm",
  ];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || "";
}

function extensionFor(type) {
  if (type.includes("ogg")) return "ogg";
  if (type.includes("mp4")) return "m4a";
  return "webm";
}

function recordingFilename(type) {
  const stamp = new Date().toISOString().slice(0, 19).replaceAll(":", "-");
  const rawSource = document.querySelector("#sourceUrlInput")?.value.trim() || elements.source.textContent || "tab-audio";
  let slug = "tab-audio";
  try {
    slug = new URL(rawSource).hostname.replace(/^www\./, "").replace(/[^a-z0-9]+/gi, "-");
  } catch {
    slug = rawSource.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 32) || "tab-audio";
  }
  return `rynell-${slug}-${stamp}.${extensionFor(type)}`;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = units[0];
  for (let index = 1; index < units.length && value >= 1024; index += 1) {
    value /= 1024;
    unit = units[index];
  }
  const precision = value >= 100 ? 0 : value >= 10 ? 1 : 2;
  return `${value.toFixed(precision)} ${unit}`;
}

function updateStorageDisplay() {
  elements.bytes.textContent = formatBytes(recordedBytes);
}

function setStartLabel(label) {
  elements.start.querySelector("span:last-child").innerHTML = `<small>01</small> ${label}`;
}

function formatTrackDuration(seconds) {
  if (!Number.isFinite(seconds)) return "—";
  const wholeSeconds = Math.floor(seconds);
  const minutes = Math.floor(wholeSeconds / 60);
  return `${minutes}:${String(wholeSeconds % 60).padStart(2, "0")}`;
}

function configureSourceLibrary() {
  const serverBase = window.location.protocol === "file:" ? "http://localhost:4173" : "";
  elements.downloadAll.href = `${serverBase}/download/all`;
  document.querySelectorAll(".track-row[data-file]").forEach((row) => {
    const duration = row.querySelector(".track-duration");
    const download = row.querySelector(".track-download");
    const src = row.dataset.src;
    if (download) download.href = `${serverBase}/download/track/${encodeURIComponent(row.dataset.file)}`;
    const needsProbe = duration && (!duration.textContent.trim() || duration.textContent.includes("Loading"));
    if (src && needsProbe) {
      const probe = new Audio();
      probe.preload = "metadata";
      probe.src = src;
      probe.addEventListener("loadedmetadata", () => {
        duration.textContent = formatTrackDuration(probe.duration);
      }, { once: true });
      probe.addEventListener("error", () => {
        duration.textContent = "—";
      }, { once: true });
    }
  });

  if (window.location.protocol === "file:") {
    elements.libraryNote.textContent = "Preview works directly. Start the local server with npm start for forced downloads and the Download all ZIP.";
  }
}

function switchMode(rawMode) {
  const aliases = { record: "capture", source: "library", create: "study" };
  const mode = aliases[rawMode] || (["capture", "library", "study", "compose", "merch"].includes(rawMode) ? rawMode : "capture");

  if (mode !== "capture" && mode !== "study" && mediaRecorder && ["recording", "paused"].includes(mediaRecorder.state)) {
    showToast("Stop the current recording before leaving Capture.");
    return;
  }

  const isCaptureOrStudy = mode === "capture" || mode === "study";
  const isLibrary = mode === "library";
  const isStudy = mode === "study";
  const isCompose = mode === "compose";
  const isMerch = mode === "merch";

  if (elements.captureView) elements.captureView.hidden = !isCaptureOrStudy;
  elements.sourceLibrary.hidden = !isLibrary;
  elements.musicStudio.hidden = !isCompose;
  if (elements.composeSection) elements.composeSection.hidden = !isCompose;
  if (elements.merchView) elements.merchView.hidden = !isMerch;
  elements.takePanel.hidden = !isCaptureOrStudy || !elements.preview.getAttribute("src");

  if (isStudy && typeof window.switchCaptureSubTab === "function") {
    window.switchCaptureSubTab("study");
  } else if (mode === "capture" && typeof window.switchCaptureSubTab === "function") {
    window.switchCaptureSubTab("live");
  }

  const labels = { capture: "Capture & Study", library: "Library", study: "Capture & Study", compose: "Compose", merch: "Merch" };
  if (elements.crumbText) elements.crumbText.textContent = labels[mode];

  const navMode = isCaptureOrStudy ? "capture" : mode;
  elements.modeButtons.forEach((button) => {
    const active = button.dataset.mode === navMode;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  if (window.location.hash !== `#${mode}`) {
    window.history.replaceState(null, "", `#${mode}`);
  }
  window.dispatchEvent(new CustomEvent("recorder:viewchange", { detail: { mode } }));
}

window.recorderSwitchMode = switchMode;

function formatDuration(milliseconds) {
  const totalTenths = Math.floor(milliseconds / 100);
  const minutes = Math.floor(totalTenths / 600);
  const seconds = Math.floor((totalTenths % 600) / 10);
  const tenths = totalTenths % 10;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}<span>.${tenths}</span>`;
}

function plainDuration(milliseconds) {
  return formatDuration(milliseconds).replace("<span>", "").replace("</span>", "");
}

function elapsedTime() {
  if (!recordingStartedAt) return accumulatedTime;
  if (mediaRecorder?.state === "paused") return accumulatedTime + (pauseStartedAt - recordingStartedAt);
  return accumulatedTime + (performance.now() - recordingStartedAt);
}

function updateTimer() {
  elements.timer.innerHTML = formatDuration(elapsedTime());
  timerFrame = requestAnimationFrame(updateTimer);
}

function setState(state) {
  elements.panel.dataset.state = state;
  elements.scope.dataset.state = state;

  const states = {
    idle: ["Ready to capture", false, true, true],
    preparing: ["Choose output file", true, true, true],
    prepared: ["Output file ready", false, true, true],
    selecting: ["Waiting for a tab", true, true, true],
    recording: ["Recording live", true, false, false],
    paused: ["Recording paused", true, false, false],
    finishing: ["Finalizing file", true, true, true],
    finished: ["Take complete", false, true, true],
  };

  const [label, startDisabled, pauseDisabled, stopDisabled] = states[state];
  elements.status.textContent = label;
  elements.start.disabled = startDisabled;
  elements.pause.disabled = pauseDisabled;
  elements.stop.disabled = stopDisabled;
  elements.pause.querySelector("span:last-child").innerHTML = state === "paused"
    ? "<small>02</small> Resume"
    : "<small>02</small> Pause";
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  toastTimer = window.setTimeout(() => { elements.toast.hidden = true; }, 6500);
}

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const bounds = elements.canvas.getBoundingClientRect();
  elements.canvas.width = Math.round(bounds.width * ratio);
  elements.canvas.height = Math.round(bounds.height * ratio);
  canvasContext.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawIdleWave() {
  const width = elements.canvas.clientWidth;
  const height = elements.canvas.clientHeight;
  canvasContext.clearRect(0, 0, width, height);
  canvasContext.beginPath();
  canvasContext.moveTo(0, height / 2);
  canvasContext.lineTo(width, height / 2);
  canvasContext.strokeStyle = "rgba(240, 236, 223, 0.2)";
  canvasContext.lineWidth = 1;
  canvasContext.stroke();
}

function drawWaveform() {
  if (!analyser) return;
  const width = elements.canvas.clientWidth;
  const height = elements.canvas.clientHeight;
  const samples = new Uint8Array(analyser.fftSize);
  analyser.getByteTimeDomainData(samples);

  canvasContext.clearRect(0, 0, width, height);
  canvasContext.beginPath();
  const slice = width / (samples.length - 1);
  let sum = 0;

  for (let index = 0; index < samples.length; index += 1) {
    const normalized = (samples[index] - 128) / 128;
    const x = index * slice;
    const y = height / 2 + normalized * height * 0.38;
    sum += normalized * normalized;
    if (index === 0) canvasContext.moveTo(x, y);
    else canvasContext.lineTo(x, y);
  }

  canvasContext.strokeStyle = mediaRecorder?.state === "paused" ? "#91BDB5" : "#FF742E";
  canvasContext.lineWidth = 2;
  canvasContext.shadowColor = canvasContext.strokeStyle;
  canvasContext.shadowBlur = 6;
  canvasContext.stroke();
  canvasContext.shadowBlur = 0;

  const rms = Math.sqrt(sum / samples.length);
  const level = Math.min(100, Math.max(0, rms * 260));
  elements.level.style.transform = `scaleX(${level / 100})`;
  animationFrame = requestAnimationFrame(drawWaveform);
}

function stopTracks() {
  displayStream?.getTracks().forEach((track) => track.stop());
  audioStream?.getTracks().forEach((track) => track.stop());
  displayStream = null;
  audioStream = null;
}

function resetVisuals() {
  cancelAnimationFrame(animationFrame);
  cancelAnimationFrame(timerFrame);
  elements.level.style.transform = "scaleX(0)";
  analyser = null;
  if (audioContext && audioContext.state !== "closed") audioContext.close();
  audioContext = null;
  drawIdleWave();
}

function handleCaptureEnded() {
  if (mediaRecorder && ["recording", "paused"].includes(mediaRecorder.state)) {
    stopRecording();
  }
}

async function prepareOutputFile() {
  if (!("showSaveFilePicker" in window)) {
    outputPrepared = true;
    recordedBytes = 0;
    updateStorageDisplay();
    elements.storageMode.textContent = "Memory fallback · download after stop";
    showToast("Direct-to-disk saving is unavailable in this browser. This take will stay in memory until you download it.");
    return true;
  }

  const mimeType = bestMimeType() || "audio/webm";
  const extension = extensionFor(mimeType);
  setState("preparing");

  try {
    fileHandle = await window.showSaveFilePicker({
      id: "rynell-tab-recordings",
      startIn: "downloads",
      suggestedName: recordingFilename(mimeType),
      types: [{
        description: "Audio recording",
        accept: { [mimeType.split(";")[0]]: [`.${extension}`] },
      }],
    });
    outputPrepared = true;
    recordedBytes = 0;
    updateStorageDisplay();
    elements.storageMode.textContent = `Ready · ${fileHandle.name}`;
    elements.note.innerHTML = "Output file ready. Click <strong>Select tab &amp; record</strong>, choose the tab playing music, and turn on <strong>Share tab audio</strong>.";
    setStartLabel("Select tab & record");
    setState("prepared");
    elements.start.focus();
    return false;
  } catch (error) {
    setState("idle");
    setStartLabel("Choose output file");
    if (error.name !== "AbortError") {
      showToast(`The output file could not be prepared: ${error.message || "unknown browser error"}`);
    }
    return false;
  }
}

function queueChunk(chunk) {
  recordedBytes += chunk.size;
  updateStorageDisplay();

  if (!fileWriter) {
    recordedChunks.push(chunk);
    return;
  }

  writeQueue = writeQueue.then(async () => {
    if (diskWriteError) return;
    try {
      await fileWriter.write(chunk);
    } catch (error) {
      diskWriteError = error;
      showToast("Writing to disk failed. The recording will stop so the file can be finalized safely.");
      window.setTimeout(stopRecording, 0);
    }
  });
}

function isSafariBrowser() {
  const ua = navigator.userAgent || "";
  return /safari/i.test(ua) && !/chrome|chromium|crios|edg|fxios|opr|brave/i.test(ua);
}

async function beginRecordingWithAudioTracks(audioTracks, fallbackSourceLabel) {
  audioStream = new MediaStream(audioTracks);
  const mimeType = bestMimeType();
  const bitrate = Number(window.rynellStudioSettings?.recordingBitrate) || 256000;
  if (fileHandle) fileWriter = await fileHandle.createWritable();
  mediaRecorder = new MediaRecorder(audioStream, mimeType ? { mimeType, audioBitsPerSecond: bitrate } : { audioBitsPerSecond: bitrate });
  recordedChunks = [];
  recordedBytes = 0;
  writeQueue = Promise.resolve();
  diskWriteError = null;
  updateStorageDisplay();
  accumulatedTime = 0;
  recordingStartedAt = performance.now();
  pauseStartedAt = 0;

  mediaRecorder.addEventListener("dataavailable", (event) => {
    if (event.data.size > 0) queueChunk(event.data);
  });
  mediaRecorder.addEventListener("stop", finishRecording, { once: true });
  audioTracks[0].addEventListener("ended", handleCaptureEnded, { once: true });

  audioContext = new AudioContext();
  if (audioContext.state === "suspended") await audioContext.resume();
  analyser = audioContext.createAnalyser();
  analyser.fftSize = 2048;
  analyser.smoothingTimeConstant = 0.72;
  audioContext.createMediaStreamSource(audioStream).connect(analyser);

  mediaRecorder.start(1000);
  elements.source.textContent = audioTracks[0].label || fallbackSourceLabel;
  elements.format.textContent = (mediaRecorder.mimeType || "Browser default").replace(";codecs=", " / ");
  elements.storageMode.textContent = fileHandle
    ? `Buffering to disk · ${fileHandle.name}`
    : "Memory fallback · download after stop";
  elements.note.innerHTML = fileHandle
    ? "Capture is live and chunks are buffering to disk. Stop the take to commit the final file."
    : "Capture is live in memory. Stop the take, then download the finished file.";
  elements.takePanel.hidden = true;
  setState("recording");
  updateTimer();
  drawWaveform();
}

async function startMicRecording() {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    showToast("Microphone / audio input recording is unavailable in this browser.");
    return;
  }
  setState("selecting");
  elements.note.innerHTML = "Allow <strong>microphone or loopback audio input</strong> (e.g. BlackHole or speakers) to start recording.";
  try {
    displayStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
      video: false,
    });
    const audioTracks = displayStream.getAudioTracks();
    if (!audioTracks.length) {
      stopTracks();
      throw new Error("No audio input track was returned.");
    }
    await beginRecordingWithAudioTracks(audioTracks, "Microphone / Audio input");
    elements.panel?.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (error) {
    stopTracks();
    resetVisuals();
    setState("idle");
    if (error.name !== "NotAllowedError") {
      showToast(`Audio input capture failed: ${error.message || "permission denied"}`);
    } else {
      elements.note.innerHTML = "Microphone / audio input permission was dismissed. Click <strong>Record mic / input</strong> to try again.";
    }
  }
}

async function startRecording() {
  if (!navigator.mediaDevices?.getDisplayMedia || !window.MediaRecorder) {
    showToast("This browser cannot record a shared tab. Open the recorder in Chrome/Edge, or use Record mic / input.");
    return;
  }

  if (isSafariBrowser()) {
    elements.note.innerHTML = "<strong>Safari blocks tab audio in screen sharing.</strong> For silent browser-tab capture, open Recorder in <strong>Chrome or Edge</strong> — or click <strong>Record mic / input</strong> above to capture via speakers or a virtual loopback device (like BlackHole).";
    showToast("Safari does not share tab audio in screen sharing — use Chrome/Edge or Record mic / input.");
    elements.panel?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  if (!outputPrepared) {
    const continueImmediately = await prepareOutputFile();
    if (!continueImmediately) return;
  }

  setState("selecting");
  elements.note.innerHTML = "In the picker, choose <strong>any open tab playing music</strong> and switch on <strong>Share tab audio</strong>.";

  try {
    displayStream = await navigator.mediaDevices.getDisplayMedia({
      video: { displaySurface: "browser" },
      audio: { suppressLocalAudioPlayback: false },
      selfBrowserSurface: "exclude",
      surfaceSwitching: "exclude",
    });

    const audioTracks = displayStream.getAudioTracks();
    if (!audioTracks.length) {
      stopTracks();
      throw new Error("NO_AUDIO_TRACK");
    }

    await beginRecordingWithAudioTracks(audioTracks, "Shared browser tab");
  } catch (error) {
    if (fileWriter) {
      try { await fileWriter.abort(); } catch { /* The browser already closed it. */ }
      fileWriter = null;
    }
    stopTracks();
    resetVisuals();
    setState(outputPrepared ? "prepared" : "idle");

    if (error.message === "NO_AUDIO_TRACK") {
      elements.note.innerHTML = "<strong>No audio track was shared.</strong> In the picker, select a <strong>Chrome/Edge Tab</strong> (not Window/Screen) and toggle <strong>Also share tab audio</strong> on — or use <strong>Record mic / input</strong> instead.";
      showToast("No audio track was shared. Choose a browser Tab with “Also share tab audio” enabled, or use Record mic / input.");
    } else if (error.name !== "NotAllowedError") {
      elements.note.innerHTML = outputPrepared
        ? "Output file ready. Click <strong>Select tab &amp; record</strong> to try choosing your music tab again."
        : "Choose an output file, then select <strong>any open browser tab playing music</strong> with <strong>Share tab audio</strong> on.";
      showToast(`Capture could not start: ${error.message || "unknown browser error"}`);
    }
  }
}

function togglePause() {
  if (!mediaRecorder) return;

  if (mediaRecorder.state === "recording") {
    mediaRecorder.pause();
    pauseStartedAt = performance.now();
    setState("paused");
    elements.note.textContent = "The take is paused. The shared tab can keep playing; press Resume when you want to continue recording.";
  } else if (mediaRecorder.state === "paused") {
    mediaRecorder.resume();
    accumulatedTime += pauseStartedAt - recordingStartedAt;
    recordingStartedAt = performance.now();
    pauseStartedAt = 0;
    setState("recording");
    elements.note.textContent = "Capture is live again. Return here when you want to pause or finish.";
  }
}

function stopRecording() {
  if (!mediaRecorder || !["recording", "paused"].includes(mediaRecorder.state)) return;

  if (mediaRecorder.state === "recording") accumulatedTime += performance.now() - recordingStartedAt;
  else accumulatedTime += pauseStartedAt - recordingStartedAt;
  recordingStartedAt = 0;
  pauseStartedAt = 0;
  mediaRecorder.stop();
  stopTracks();
  resetVisuals();
  setState("finishing");
}

async function finishRecording() {
  stopTracks();
  resetVisuals();
  const type = mediaRecorder?.mimeType || recordedChunks[0]?.type || "audio/webm";
  let blob;
  let filename;
  let savedDirectly = false;

  await writeQueue;
  if (fileWriter) {
    try {
      if (diskWriteError) throw diskWriteError;
      await fileWriter.close();
      blob = await fileHandle.getFile();
      filename = fileHandle.name;
      savedDirectly = true;
    } catch (error) {
      showToast(`The file could not be finalized: ${error.message || "unknown disk error"}`);
      setState("idle");
      fileWriter = null;
      fileHandle = null;
      outputPrepared = false;
      setStartLabel("Choose output file");
      return;
    }
  } else {
    blob = new Blob(recordedChunks, { type });
    filename = recordingFilename(type);
  }

  if (!blob.size) {
    showToast("The recording ended without audio data. Try again and confirm that tab audio is being shared.");
    fileWriter = null;
    fileHandle = null;
    outputPrepared = false;
    setState("idle");
    setStartLabel("Choose output file");
    return;
  }

  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(blob);
  window.rynellLatestRecording = { blob, filename, durationMs: accumulatedTime };
  window.dispatchEvent(new CustomEvent("rynell:capture-complete", {
    detail: {
      blob,
      filename,
      durationMs: accumulatedTime,
      sourceLabel: elements.source?.textContent || "Tab audio",
      createdAt: Date.now(),
    },
  }));
  if (window.rynellStudioSettings?.autoSaveTakes) {
    window.dispatchEvent(new CustomEvent("rynell:autosave-take"));
  }

  elements.preview.src = previewUrl;
  elements.download.href = previewUrl;
  elements.download.download = filename;
  elements.download.firstChild.textContent = savedDirectly ? "Save another copy " : "Download recording ";
  elements.takeDuration.textContent = plainDuration(accumulatedTime);
  elements.takePanel.hidden = false;
  elements.takePanel.scrollIntoView({ behavior: "smooth", block: "center" });
  elements.storageMode.textContent = savedDirectly ? `Saved · ${filename}` : "Held in memory · download below";
  elements.note.textContent = savedDirectly
    ? `Take complete. ${filename} has been finalized on disk.`
    : "Take complete. Preview it below, then download the file before closing this tab.";
  fileWriter = null;
  fileHandle = null;
  outputPrepared = false;
  setState("finished");
  setStartLabel("New capture");
}

elements.start.addEventListener("click", startRecording);
elements.micButton?.addEventListener("click", startMicRecording);
elements.pause.addEventListener("click", togglePause);
elements.stop.addEventListener("click", stopRecording);
if (isSafariBrowser() && elements.note) {
  elements.note.innerHTML = "Safari does not share tab audio in screen sharing. Use <strong>Record mic / input</strong> above (works with speakers or BlackHole loopback), or open Recorder in <strong>Chrome / Edge</strong> for silent tab capture.";
}
elements.modeButtons.forEach((button) => button.addEventListener("click", () => switchMode(button.dataset.mode)));
elements.modeButtons.forEach((button) => button.addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const currentIndex = elements.modeButtons.indexOf(button);
  const direction = event.key === "ArrowRight" ? 1 : -1;
  const nextIndex = (currentIndex + direction + elements.modeButtons.length) % elements.modeButtons.length;
  const nextMode = elements.modeButtons[nextIndex].dataset.mode;
  switchMode(nextMode);
  elements.modeButtons[nextIndex].focus();
}));
window.addEventListener("resize", () => { resizeCanvas(); if (!analyser) drawIdleWave(); });
window.addEventListener("beforeunload", (event) => {
  if (mediaRecorder && ["recording", "paused"].includes(mediaRecorder.state)) {
    event.preventDefault();
    event.returnValue = "";
  }
  stopTracks();
  if (previewUrl) URL.revokeObjectURL(previewUrl);
});

resizeCanvas();
drawIdleWave();
setState("idle");
setStartLabel("showSaveFilePicker" in window ? "Choose output file" : "Start capture");
configureSourceLibrary();
const initialHash = window.location.hash.replace(/^#/, "");
if (["capture", "library", "study", "compose", "merch"].includes(initialHash)) {
  switchMode(initialHash);
}
window.addEventListener("hashchange", () => {
  const next = window.location.hash.replace(/^#/, "");
  if (["capture", "library", "study", "compose", "merch"].includes(next)) switchMode(next);
});
