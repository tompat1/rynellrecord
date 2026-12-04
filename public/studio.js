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
  studyProgressCard: document.querySelector("#studyProgressCard"),
  composeProgressCard: document.querySelector("#composeProgressCard"),
  sheet: document.querySelector("#analysisSheet"),
  measurements: document.querySelector("#measurementGrid"),
  measured: document.querySelector("#measuredDescription"),
  interpreted: document.querySelector("#interpretedDescription"),
  recipe: document.querySelector("#creativeRecipe"),
  tags: document.querySelector("#analysisStyleTags"),
  aiStatus: document.querySelector("#aiConnectionStatus"),
  form: document.querySelector("#compositionForm"),
  studyCarryBadge: document.querySelector("#studyCarryBadge"),
  instrumentGrid: document.querySelector("#instrumentGrid"),
  customInstrumentInput: document.querySelector("#customInstrumentInput"),
  addCustomInstrumentButton: document.querySelector("#addCustomInstrumentButton"),
  preserve: document.querySelector("#preserveMode"),
  theme: document.querySelector("#trackTheme"),
  suggestScene: document.querySelector("#suggestSceneButton"),
  copyTheme: document.querySelector("#copyThemeButton"),
  saveTheme: document.querySelector("#saveThemeButton"),
  vocalMode: document.querySelector("#vocalMode"),
  vocalistGender: document.querySelector("#vocalistGender"),
  language: document.querySelector("#lyricLanguage"),
  voiceAnalysisNote: document.querySelector("#voiceAnalysisNote"),
  lyricsField: document.querySelector("#lyricsField"),
  lyricsModeBadge: document.querySelector("#lyricsModeBadge"),
  lyricsNote: document.querySelector("#lyricsNote"),
  redraftLyricsLanguageButton: document.querySelector("#redraftLyricsLanguageButton"),
  lyrics: document.querySelector("#trackLyrics"),
  copyLyrics: document.querySelector("#copyLyricsButton"),
  saveLyrics: document.querySelector("#saveLyricsButton"),
  duration: document.querySelector("#trackDuration"),
  durationOutput: document.querySelector("#trackDurationOutput"),
  durationPresets: [...document.querySelectorAll(".duration-preset")],
  arrangementTotalTime: document.querySelector("#arrangementTotalTime"),
  arrangementCount: document.querySelector("#arrangementCount"),
  buildArrangementButton: document.querySelector("#buildArrangementButton"),
  draftPlanButton: document.querySelector("#draftPlanButton"),
  addBlockButtons: [...document.querySelectorAll("[data-add-role]")],
  timelineRuler: document.querySelector("#timelineRuler"),
  timelineTrack: document.querySelector("#timelineTrack"),
  inspectorRange: document.querySelector("#inspectorRange"),
  inspectorTitle: document.querySelector("#inspectorTitle"),
  moveSectionLeft: document.querySelector("#moveSectionLeft"),
  moveSectionRight: document.querySelector("#moveSectionRight"),
  duplicateSectionButton: document.querySelector("#duplicateSectionButton"),
  removeSectionButton: document.querySelector("#removeSectionButton"),
  sectionNameInput: document.querySelector("#sectionNameInput"),
  sectionRoleSelect: document.querySelector("#sectionRoleSelect"),
  sectionCarrySelect: document.querySelector("#sectionCarrySelect"),
  sectionDurationInput: document.querySelector("#sectionDurationInput"),
  sectionDurationOutput: document.querySelector("#sectionDurationOutput"),
  sectionInstrumentChips: document.querySelector("#sectionInstrumentChips"),
  sectionPositiveTags: document.querySelector("#sectionPositiveTags"),
  addPositiveTagInput: document.querySelector("#addPositiveTagInput"),
  addPositiveTagButton: document.querySelector("#addPositiveTagButton"),
  sectionNegativeTags: document.querySelector("#sectionNegativeTags"),
  addNegativeTagInput: document.querySelector("#addNegativeTagInput"),
  addNegativeTagButton: document.querySelector("#addNegativeTagButton"),
  sectionLyricsInput: document.querySelector("#sectionLyricsInput"),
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
  saveGeneratedToLibrary: document.querySelector("#saveGeneratedToLibraryButton"),
  savedLibraryOptgroup: document.querySelector("#savedLibraryOptgroup"),
  savedTrackList: document.querySelector("#savedTrackList"),
  savedLibraryEmpty: document.querySelector("#savedLibraryEmpty"),
  libraryUploadInput: document.querySelector("#libraryUploadInput"),
  libraryMasterPlayer: document.querySelector("#libraryMasterPlayer"),
  libraryCrossfadePlayer: document.querySelector("#libraryCrossfadePlayer"),
  deckThumb: document.querySelector("#deckThumb"),
  deckMeta: document.querySelector("#deckMeta"),
  deckStageExpandButton: document.querySelector("#deckStageExpandButton"),
  deckCounter: document.querySelector("#deckCounter"),
  deckTitle: document.querySelector("#deckTitle"),
  deckPrevButton: document.querySelector("#deckPrevButton"),
  deckRestartButton: document.querySelector("#deckRestartButton"),
  deckMobilePlayButton: document.querySelector("#deckMobilePlayButton"),
  deckForwardButton: document.querySelector("#deckForwardButton"),
  deckMobileSeek: document.querySelector("#deckMobileSeek"),
  deckMobileTimeCurrent: document.querySelector("#deckMobileTimeCurrent"),
  deckMobileTimeTotal: document.querySelector("#deckMobileTimeTotal"),
  deckNextButton: document.querySelector("#deckNextButton"),
  deckTransitionButton: document.querySelector("#deckTransitionButton"),
  libraryTransitionButton: document.querySelector("#libraryTransitionButton"),
  deckLoopButton: document.querySelector("#deckLoopButton"),
  libraryLoopButton: document.querySelector("#libraryLoopButton"),
  libraryOutputButton: document.querySelector("#libraryOutputButton"),
  sourcePickerForm: document.querySelector("#sourcePickerForm"),
  sourceUrlInput: document.querySelector("#sourceUrlInput"),
  activeSourceTitle: document.querySelector("#activeSourceTitle"),
  scanSourceUrlButton: document.querySelector("#scanSourceUrlButton"),
  openSourceTabButton: document.querySelector("#openSourceTabButton"),
  quickCaptureTabButton: document.querySelector("#quickCaptureTabButton"),
  sourcePresets: document.querySelector("#sourcePresets"),
  sourceTrackList: document.querySelector("#sourceLibrary > .track-list"),
  sourceLibraryKicker: document.querySelector("#sourceLibraryKicker"),
  sourceLibraryTitle: document.querySelector("#source-library-title"),
  sourceLibrarySubtitle: document.querySelector("#sourceLibrarySubtitle"),
  sourceLibraryStats: document.querySelector("#sourceLibraryStats"),
  downloadAllButton: document.querySelector("#downloadAllButton"),
  sourceModeButton: document.querySelector("#sourceModeButton"),
  recordModeButton: document.querySelector("#recordModeButton"),
  startCaptureButton: document.querySelector("#startButton"),
  saveTakeToLibraryButton: document.querySelector("#saveTakeToLibraryButton"),
  projectTitleInput: document.querySelector("#projectTitleInput"),
  savedProjectsSelect: document.querySelector("#savedProjectsSelect"),
  saveProjectButton: document.querySelector("#saveProjectButton"),
  newProjectButton: document.querySelector("#newProjectButton"),
  deleteProjectButton: document.querySelector("#deleteProjectButton"),
  dbStatus: document.querySelector("#dbConnectionStatus"),
  toast: document.querySelector("#toast"),
  steps: [...document.querySelectorAll("[data-studio-step]")],
};

const studioState = {
  audioBuffer: null,
  audioContext: null,
  sourceName: "",
  sourceMediaId: null,
  sourceBytes: 0,
  selectionStart: 0,
  selectionEnd: 0,
  pointerAnchor: null,
  playingSource: null,
  localAnalysis: null,
  compositionPlan: null,
  transcription: null,
  aiAvailable: false,
  workersAiAvailable: false,
  dbAvailable: false,
  authEnabled: false,
  currentUser: null,
  currentProjectId: null,
  savedProjects: [],
  savedLibraryTracks: [],
  generatedUrl: null,
  latestBlob: null,
  latestMediaId: null,
  latestProvider: "",
  latestSummary: "",
  latestExtension: "mp3",
  toastTimer: null,
  sections: [],
  selectedSectionId: null,
  sectionCounter: 0,
  arrangementFromPlan: false,
  dragSectionId: null,
  activeLibraryRow: null,
  selectedOutputSinkId: "",
  selectedOutputLabel: "",
  libraryLoop: false,
  libraryTransition: "dissolve",
  activeDeckSlot: "a",
  deckBaseVolume: 1,
  deckFadeTimer: null,
  deckDissolving: false,
  deckTransitionId: 0,
  wakeLockSentinel: null,
  shuffleHistory: new Set(),
  sleepTimerMode: "off",
  sleepTimerEndsAt: 0,
  sleepTimerInterval: null,
  sleepTimerFading: false,
  settings: {
    crossfadeSec: 13.5,
    crossfadeCurve: "ambient",
    dissolveSec: 1.6,
    keepAwake: true,
    shuffle: false,
    kenBurnsSpeed: "slow",
    splashIntensity: 100,
    hudHideDelay: 3000,
    eqPreset: "flat",
    normalizeAudio: false,
    recordingBitrate: 256000,
    autoSaveTakes: false,
    defaultComposeLength: 60,
    defaultRenderer: "elevenlabs",
    hideRendererList: false,
    hideApiKeyRenderers: true,
  },
  serverProviders: {},
  activeDeckBlobUrl: null,
  preparedTransition: null,
  preparingTransitionKey: "",
  discoveredSource: null,
  defaultTrackListHtml: "",
  timelinePxPerSec: 5.5,
  availableInstruments: [],
  studyProfile: null,
  vocalCharacter: "",
  lyricsDraftedLanguage: "",
  lyricsDetectionTimer: null,
  lyricsDetectionRequest: 0,
  lastDetectedLyricsText: "",
  defaultVocalDirection: {
    gender: "female",
    tone: "balanced",
    manner: "calm",
    personaName: "",
  },
  lastAppliedStudyKey: "",
  referenceSongId: "",
  referenceMatchStrength: "high",
  fxFingerprint: null,
  extractedStems: [],
  latestSongId: "",
  renderedBaselineSections: [],
};

const PX_PER_SECOND = 5.5;
const MAX_SONG_SECONDS = 600;
const MAX_SECTIONS = 30;

const DEFAULT_VOCAL_DIRECTION = Object.freeze({
  gender: "female",
  tone: "balanced",
  manner: "calm",
  personaName: "",
});

const VOCAL_DIRECTION_VALUES = {
  gender: new Set(["male", "female", "duet", "any"]),
  tone: new Set(["darker", "warm", "balanced", "lighter", "raspy", "airy"]),
  manner: new Set(["calm", "intimate", "happy", "excited", "passionate", "angry", "melancholic", "whispered"]),
};

function normalizeVocalDirection(value = {}) {
  const direction = value && typeof value === "object" ? value : {};
  return {
    gender: VOCAL_DIRECTION_VALUES.gender.has(direction.gender) ? direction.gender : DEFAULT_VOCAL_DIRECTION.gender,
    tone: VOCAL_DIRECTION_VALUES.tone.has(direction.tone) ? direction.tone : DEFAULT_VOCAL_DIRECTION.tone,
    manner: VOCAL_DIRECTION_VALUES.manner.has(direction.manner) ? direction.manner : DEFAULT_VOCAL_DIRECTION.manner,
    personaName: typeof direction.personaName === "string" ? direction.personaName : "",
  };
}

function vocalDirectionPhrase(value) {
  const direction = normalizeVocalDirection(value);
  const gender = direction.gender === "any" ? "versatile voice" : `${direction.gender} voice`;
  return `${gender}, ${direction.tone} tone, ${direction.manner} delivery`;
}

const DEFAULT_INSTRUMENTS = [
  { label: "Fiddle", value: "expressive solo fiddle" },
  { label: "Nyckelharpa", value: "resonant nyckelharpa" },
  { label: "Accordion", value: "warm folk accordion" },
  { label: "Guitar", value: "fingerpicked acoustic guitar" },
  { label: "Flute", value: "wooden transverse flute" },
  { label: "Frame drum", value: "restrained frame drum" },
  { label: "Bass", value: "upright bass" },
  { label: "Vocal drone", value: "wordless vocal drone" },
];

studioState.availableInstruments = DEFAULT_INSTRUMENTS.map((item) => ({ ...item }));

const CARRY_SHORT_LABELS = {
  "the atmosphere, pacing, and instrumental character": "Atmosphere",
  "the melodic contour as a transformed new motif": "Melody",
  "the rhythmic pulse and phrase lengths": "Rhythm",
  "the arrangement arc and dynamic shape": "Dynamics",
};

const SECTION_ROLE_PRESETS = {
  intro: {
    name: "Intro",
    duration: 12,
    carryForward: "the atmosphere, pacing, and instrumental character",
    positiveStyles: ["spacious opening", "gentle entrance"],
    negativeStyles: ["heavy drums"],
    contour: [22, 30, 38, 44, 52, 58],
  },
  verse: {
    name: "Verse",
    duration: 20,
    carryForward: "the melodic contour as a transformed new motif",
    positiveStyles: ["intimate phrasing", "steady organic pulse"],
    negativeStyles: ["overcrowded mix"],
    contour: [44, 54, 48, 60, 52, 46],
  },
  chorus: {
    name: "Chorus",
    duration: 22,
    carryForward: "the arrangement arc and dynamic shape",
    positiveStyles: ["lifted energy", "memorable hook", "full ensemble"],
    negativeStyles: [],
    contour: [74, 86, 94, 88, 96, 84],
  },
  buildup: {
    name: "Build-up",
    duration: 14,
    carryForward: "the arrangement arc and dynamic shape",
    positiveStyles: ["gradual crescendo", "rising tension", "layering instruments"],
    negativeStyles: ["abrupt drop"],
    contour: [28, 40, 54, 68, 82, 96],
  },
  solo: {
    name: "Instrumental Solo",
    duration: 20,
    carryForward: "the melodic contour as a transformed new motif",
    positiveStyles: ["expressive lead solo", "improvisatory phrasing"],
    negativeStyles: ["lead vocals"],
    contour: [66, 84, 72, 96, 88, 76],
  },
  slower: {
    name: "Slower Section",
    duration: 18,
    carryForward: "the atmosphere, pacing, and instrumental character",
    positiveStyles: ["slower tempo feel", "rubato phrasing", "tender dynamic drop"],
    negativeStyles: ["driving percussion"],
    contour: [46, 36, 28, 34, 26, 30],
  },
  breakdown: {
    name: "Breakdown",
    duration: 14,
    carryForward: "the rhythmic pulse and phrase lengths",
    positiveStyles: ["stripped-back sparse arrangement", "exposed pulse"],
    negativeStyles: ["dense chords"],
    contour: [30, 22, 26, 20, 32, 40],
  },
  breath: {
    name: "Vocal Breath",
    duration: 6,
    carryForward: "the atmosphere, pacing, and instrumental character",
    positiveStyles: ["smooth instrumental breathing space between vocal phrases", "strictly instrumental"],
    negativeStyles: ["vocals", "singing", "spoken word"],
    contour: [26, 22, 20, 20, 24, 28],
  },
  outro: {
    name: "Outro",
    duration: 14,
    carryForward: "the atmosphere, pacing, and instrumental character",
    positiveStyles: ["resolved ending", "warm natural fade"],
    negativeStyles: ["sudden cutoff"],
    contour: [60, 48, 38, 30, 22, 16],
  },
};

const waveContext = studio.canvas.getContext("2d");

const busyProgressTimers = new WeakMap();

function setBusyProgressCard(card, { active = false, title = "", detail = "" } = {}) {
  if (!card) return;
  const existing = busyProgressTimers.get(card);
  if (existing) {
    window.clearInterval(existing);
    busyProgressTimers.delete(card);
  }
  if (!active) {
    card.hidden = true;
    return;
  }
  const titleEl = card.querySelector(".busy-progress-title");
  const detailEl = card.querySelector(".busy-progress-detail");
  const elapsedEl = card.querySelector(".busy-progress-elapsed");
  if (titleEl && title) titleEl.textContent = title;
  if (detailEl && detail) detailEl.textContent = detail;
  const startedAt = Date.now();
  if (elapsedEl) elapsedEl.textContent = "0:00";
  card.hidden = false;
  const timer = window.setInterval(() => {
    const secs = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
    if (elapsedEl) elapsedEl.textContent = formatSongLength(secs);
  }, 1000);
  busyProgressTimers.set(card, timer);
}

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
  waveformPath(width, height, samples, "rgba(245, 235, 220, 0.38)");

  const duration = studioState.audioBuffer.duration;
  const startX = (studioState.selectionStart / duration) * width;
  const endX = (studioState.selectionEnd / duration) * width;
  waveContext.fillStyle = "rgba(255, 116, 46, 0.18)";
  waveContext.fillRect(startX, 0, Math.max(1, endX - startX), height);

  waveContext.save();
  waveContext.beginPath();
  waveContext.rect(startX, 0, Math.max(1, endX - startX), height);
  waveContext.clip();
  waveformPath(width, height, samples, "#FF742E", true);
  waveContext.restore();

  waveContext.fillStyle = "#FF742E";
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
  studio.sourceStatus.classList.add("is-loading");
  studio.sourceStatus.querySelector("small").textContent = "Decoding source…";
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
    studio.sourceStatus.classList.remove("is-loading");
    studio.sourceStatus.classList.add("is-ready");
    studio.sourceStatus.querySelector("small").textContent = `${formatClock(decoded.duration)} · ${humanFileSize(blob.size)} · ${decoded.numberOfChannels === 1 ? "mono" : "stereo"}`;
    studio.sourceStatus.querySelector("strong").textContent = name;
    setSelection(0, Math.min(30, decoded.duration));
    resizeStudioCanvas();
    setStudioStep("mark");
  } catch (error) {
    studioState.audioBuffer = null;
    studio.waveEditor.dataset.ready = "false";
    studio.sourceStatus.classList.remove("is-loading");
    studio.sourceStatus.querySelector("small").textContent = "Could not decode source";
    studio.sourceStatus.querySelector("strong").textContent = error.message || "Unsupported audio format";
    studioToast("This browser could not decode that audio file. Try MP3, M4A, WAV, OGG or WebM.");
  }
}

async function loadLibraryTrack(file) {
  if (!file) return;
  studio.librarySelect.value = file;
  studio.sourceStatus.classList.remove("is-ready");
  studio.sourceStatus.classList.add("is-loading");
  studio.sourceStatus.querySelector("small").textContent = "Loading audio file…";
  studio.sourceStatus.querySelector("strong").textContent = file;
  try {
    const response = await fetch(`/download/track/${encodeURIComponent(file)}`);
    if (!response.ok) throw new Error(`Source returned ${response.status}`);
    await loadAudioBlob(await response.blob(), file);
  } catch (error) {
    studio.sourceStatus.classList.remove("is-loading");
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
  if (!plan) return { styles: [], allStyles: [], sections: [], hasLyrics: false };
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

  const allStyles = [...styles].map((item) => String(item || "").trim()).filter(Boolean);
  return { styles: allStyles.slice(0, 12), allStyles, sections, hasLyrics };
}

function cleanStudySourceTitle(rawName) {
  const base = String(rawName || "")
    .replace(/\.[a-z0-9]{2,5}$/i, "")
    .replace(/[_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!base || /^rynell-\d+$/i.test(base) || /^reference$/i.test(base) || /^recording-\d+$/i.test(base)) {
    return "";
  }
  return base;
}

function titleCaseChip(text) {
  const clean = String(text || "").trim().replace(/\s+/g, " ");
  if (!clean) return "";
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

const GENRE_PROFILES = {
  synthwave: {
    keywords: ["synthwave", "retrowave", "darksynth", "outrun", "vaporwave", "cyberpunk", "chillwave", "synth-pop", "synthpop", "new wave", "80s synth"],
    label: "synthwave / electronic",
    adjective: "synthwave",
    productionNote: "Keep the mix wide, analog-warm, atmospheric, punchy, and production-ready.",
    complementary: [
      { label: "Analog lead synth", value: "warm analog lead synthesizer" },
      { label: "Synth bass", value: "pulsing analog synth bass" },
      { label: "Atmospheric pad", value: "wide atmospheric synth pads" },
      { label: "Electronic beat", value: "steady punchy electronic beat" },
      { label: "Arpeggiated synth", value: "shimmering arpeggiated synthesizer" },
      { label: "Gated snare", value: "retro gated reverb snare" },
      { label: "Tape delay & reverb", value: "lush hall reverb and warm tape delay" },
      { label: "Sub bass", value: "deep cinematic sub bass" },
    ],
    defaultVoice: (analysis) => analysis?.brightness === "dark"
      ? { gender: "female", character: "airy, reverb-washed nocturnal female lead vocals", label: "airy nocturnal female lead" }
      : { gender: "male", character: "warm, hazy synth-pop male lead vocals with subtle chorus", label: "hazy synth-pop male lead" },
    sceneTemplates: [
      (c) => `A late-night drive down rain-slicked neon avenues under a low coastal mist — ${c.groove} pulsing at ${c.bpm} while ${c.tone} atmospheric synth textures open toward a glowing horizon. Extend the studied ${c.structure} fragment into a complete nocturnal journey with a fresh soaring lead motif.`,
      (c) => `City skyline lights reflected across wet glass at 2 a.m., steady momentum carrying a solitary traveler from quiet shadows into a wide, luminous release at ${c.bpm}. Build a full-length ${c.genre} track that evolves the fragment's ${c.tone} character into new melodic territory.`,
      (c) => `Distant headlights cutting through midnight fog as analog circuits warm up — intimate tension giving way to a sweeping, widescreen chorus at ${c.bpm}. Expand the studied ${c.genre} clip into an original cinematic track with layered synth movement.`,
    ],
  },
  electronic: {
    keywords: ["electronic", "edm", "house", "techno", "trance", "ambient", "downtempo", "idm", "drum and bass", "dnb", "dubstep", "electro", "club", "dance", "electronica", "synth", "arpeggio", "pad"],
    label: "electronic",
    adjective: "electronic",
    productionNote: "Keep the sound design crisp, spatial, tactile, and club- or headphone-ready.",
    complementary: [
      { label: "Analog synth", value: "evolving analog synthesizer" },
      { label: "Synth bass", value: "deep sculpted synth bass" },
      { label: "Electronic drums", value: "crisp electronic drum groove" },
      { label: "Atmospheric pad", value: "immersive atmospheric pads" },
      { label: "Modular arpeggio", value: "hypnotic modular arpeggio" },
      { label: "Shimmer reverb", value: "spacious shimmer reverb" },
      { label: "Sidechain pulse", value: "subtle sidechained harmonic swell" },
      { label: "Filter sweep", value: "dynamic analog filter sweeps" },
    ],
    defaultVoice: (analysis) => analysis?.energy === "strong"
      ? { gender: "female", character: "crisp, ethereal electronic female lead vocals with subtle delay", label: "ethereal electronic female lead" }
      : { gender: "any", character: "intimate, atmospheric processed vocals blended into the stereo field", label: "atmospheric blended voice" },
    sceneTemplates: [
      (c) => `Glass towers glowing at dusk as a steady ${c.bpm} pulse builds beneath wide, ${c.tone} electronic textures. Extend the studied ${c.structure} clip into a full-length original track that opens from subtle tension into a euphoric, hypnotic release.`,
      (c) => `A quiet station platform before dawn, distant city hum turning into a driving ${c.bpm} rhythm and luminous harmonic swells. Carry the fragment's ${c.tone} atmosphere forward into an expansive, original ${c.genre} arrangement.`,
      (c) => `Moving through strobe-lit mist toward open water at midnight, where sculpted bass and shimmering textures lock into a mesmerizing groove at ${c.bpm}. Grow the analyzed motif into a complete multi-section track.`,
    ],
  },
  lofi: {
    keywords: ["lo-fi", "lofi", "chillhop", "boom bap", "chillout", "study beat", "tape hiss", "vinyl"],
    label: "lo-fi / chill",
    adjective: "lo-fi",
    productionNote: "Keep the tone dusty, warm, relaxed, tape-saturated, and intimate.",
    complementary: [
      { label: "Warm Rhodes", value: "warm dusty Rhodes electric piano" },
      { label: "Muted bass", value: "round muted bassline" },
      { label: "Dusty drums", value: "laid-back dusty boom-bap drums" },
      { label: "Vinyl texture", value: "subtle vinyl crackle and tape warmth" },
      { label: "Clean jazz guitar", value: "soft clean jazz guitar chords" },
      { label: "Tape wobble", value: "gentle analog tape saturation" },
    ],
    defaultVoice: () => ({ gender: "female", character: "soft, close-mic lo-fi female vocals with warm tape intimacy", label: "soft close-mic female voice" }),
    sceneTemplates: [
      (c) => `Rain tapping softly on a late-night window while warm lamplight fills a quiet room at ${c.bpm}. Extend the studied ${c.structure} groove into a relaxed, full-length ${c.genre} track with fresh melodic turns.`,
      (c) => `Early morning coffee steam drifting across a sunlit desk, dust motes suspended over a gentle ${c.bpm} sway. Grow the analyzed clip's ${c.tone} warmth into a complete, unhurried composition.`,
      (c) => `A slow train ride past blurred streetlights at midnight, carried by warm chords and tactile tape texture at ${c.bpm}.`,
    ],
  },
  hiphop: {
    keywords: ["hip-hop", "hip hop", "rap", "trap", "drill", "r&b", "rnb", "neo-soul", "soul", "808"],
    label: "hip-hop / R&B",
    adjective: "hip-hop & R&B",
    productionNote: "Keep the low end tight and deep, the pocket locked, and the mix crisp and modern.",
    complementary: [
      { label: "808 sub bass", value: "deep punchy 808 sub bass" },
      { label: "Crisp trap hats", value: "crisp syncopated hi-hats and snare" },
      { label: "Electric piano", value: "lush neo-soul electric piano" },
      { label: "Atmospheric pad", value: "dark moody vocal pad" },
      { label: "Guitar loop", value: "melancholic clean electric guitar motif" },
      { label: "Plate reverb", value: "smooth vocal plate reverb" },
    ],
    defaultVoice: (analysis) => analysis?.brightness === "dark"
      ? { gender: "male", character: "smooth, rhythmic low-register male R&B/rap vocals", label: "smooth low-register male lead" }
      : { gender: "duet", character: "velvety R&B female hook paired with rhythmic male verses", label: "R&B female & male duet" },
    sceneTemplates: [
      (c) => `Midnight streets after the rain, streetlights gleaming on asphalt as a locked ${c.bpm} pocket drives forward. Extend the studied ${c.structure} fragment into a full track balancing ${c.tone} introspection with a bold, memorable hook.`,
      (c) => `Late-night studio glow overlooking a sleeping skyline, deep low-end weight and unhurried swagger at ${c.bpm}. Carry the analyzed groove into an original full-length ${c.genre} cut.`,
      (c) => `Quiet reflection turning into quiet confidence on a cross-town drive at dusk, anchored by the fragment's ${c.tone} energy and ${c.bpm} pulse.`,
    ],
  },
  rock: {
    keywords: ["rock", "indie", "alternative", "post-rock", "shoegaze", "metal", "punk", "grunge", "psychedelic", "electric guitar", "overdrive", "distortion"],
    label: "indie / rock",
    adjective: "indie rock",
    productionNote: "Keep the band performance live-feeling, cohesive, dynamic, and punchy.",
    complementary: [
      { label: "Electric guitar", value: "expressive overdriven electric guitar" },
      { label: "Bass guitar", value: "driving electric bass guitar" },
      { label: "Live drum kit", value: "punchy live acoustic drum kit" },
      { label: "Ambient guitar", value: "reverb-drenched shimmer guitar" },
      { label: "Analog organ", value: "warm vintage organ pad" },
      { label: "Room reverb", value: "natural live studio room reverb" },
    ],
    defaultVoice: (analysis) => analysis?.energy === "strong"
      ? { gender: "male", character: "gritty, impassioned indie-rock male lead vocals", label: "impassioned indie-rock male lead" }
      : { gender: "female", character: "hazy, expressive dream-rock female lead vocals", label: "hazy dream-rock female lead" },
    sceneTemplates: [
      (c) => `An open coastal highway under gathering storm clouds, guitars swelling against a steady ${c.bpm} pulse. Extend the studied ${c.structure} fragment into a soaring ${c.genre} anthem with raw dynamic lift.`,
      (c) => `Amber stage lights in a small brick venue as a quiet riff builds into a wall of ${c.tone} sound at ${c.bpm}. Carry the clip's energy into a full original band arrangement.`,
      (c) => `Dusk settling over an empty industrial pier, restless momentum breaking into a cathartic chorus at ${c.bpm}.`,
    ],
  },
  jazz: {
    keywords: ["jazz", "blues", "swing", "bebop", "bossa", "fusion", "lounge", "funk", "disco", "saxophone", "trumpet", "upright bass", "rhodes"],
    label: "jazz / groove",
    adjective: "jazz",
    productionNote: "Keep the pocket fluid, warm, resonant, and alive with natural room acoustics.",
    complementary: [
      { label: "Upright bass", value: "warm walking upright bass" },
      { label: "Brushed drums", value: "expressive brushed jazz drum kit" },
      { label: "Grand piano", value: "warm acoustic jazz grand piano" },
      { label: "Muted trumpet", value: "velvety muted trumpet" },
      { label: "Tenor saxophone", value: "smoky tenor saxophone" },
      { label: "Warm room reverb", value: "intimate jazz club room reverb" },
    ],
    defaultVoice: () => ({ gender: "female", character: "smoky, velvet-toned jazz female lead vocals", label: "smoky velvet female voice" }),
    sceneTemplates: [
      (c) => `Warm amber lamps inside a late-night listening bar as rain streaks the front window, an unhurried ${c.bpm} groove weaving between close-mic instruments. Extend the studied ${c.structure} fragment into an expressive full-length ${c.genre} piece.`,
      (c) => `Golden hour spilling across a quiet courtyard, conversational phrasing and rich harmony breathing at ${c.bpm}.`,
      (c) => `Midnight velvet and brass reflections in a dimly lit cellar room, expanding the clip's ${c.tone} pocket into fresh improvisatory turns.`,
    ],
  },
  cinematic: {
    keywords: ["cinematic", "orchestral", "soundtrack", "score", "classical", "chamber", "epic", "neoclassical", "strings", "cello", "violin", "piano", "choir"],
    label: "cinematic / orchestral",
    adjective: "cinematic",
    productionNote: "Keep the staging wide, filmic, emotionally resonant, and concert-hall ready.",
    complementary: [
      { label: "String ensemble", value: "lush expressive string ensemble" },
      { label: "Solo cello", value: "deep resonant solo cello" },
      { label: "Felt piano", value: "intimate felt grand piano" },
      { label: "French horns", value: "warm cinematic French horns" },
      { label: "Cinematic percussion", value: "deep resonant cinematic percussion" },
      { label: "Concert hall reverb", value: "expansive concert hall reverb" },
    ],
    defaultVoice: () => ({ gender: "female", character: "soaring, ethereal cinematic mezzo-soprano vocals", label: "ethereal cinematic female voice" }),
    sceneTemplates: [
      (c) => `First light breaking over snow-dusted mountain ridges as a lone motif swells into a widescreen horizon at ${c.bpm}. Extend the studied ${c.structure} fragment into an emotional, full-length ${c.genre} score.`,
      (c) => `Quiet footsteps echoing across an empty stone hall before strings and low brass bloom into full motion at ${c.bpm}.`,
      (c) => `A slow aerial drift above dark northern fjords at twilight, expanding the analyzed clip's ${c.tone} depth into a sweeping resolution.`,
    ],
  },
  pop: {
    keywords: ["pop", "dream pop", "indie pop", "ballad", "singer-songwriter", "contemporary", "hook", "upbeat"],
    label: "modern pop",
    adjective: "modern pop",
    productionNote: "Keep the production polished, emotionally clear, hook-driven, and radio-ready.",
    complementary: [
      { label: "Warm synth keys", value: "polished modern synth keys" },
      { label: "Punchy bass", value: "clean punchy bassline" },
      { label: "Crisp drums", value: "modern crisp pop drum groove" },
      { label: "Acoustic guitar", value: "bright strummed acoustic guitar" },
      { label: "Shimmer pad", value: "wide atmospheric pop pad" },
      { label: "Vocal shimmer", value: "silky plate reverb and delay" },
    ],
    defaultVoice: (analysis) => analysis?.brightness === "dark"
      ? { gender: "male", character: "intimate, modern baritone-tenor pop male lead vocals", label: "intimate modern male lead" }
      : { gender: "female", character: "clear, expressive modern pop female lead vocals", label: "expressive modern female lead" },
    sceneTemplates: [
      (c) => `Golden sunset light pouring through car windows on the last evening of summer, an effortless ${c.bpm} groove lifting into a wide-open chorus. Extend the studied ${c.structure} fragment into a complete, original ${c.genre} song.`,
      (c) => `Two people walking home through warm twilight streets as unspoken feelings finally surface at ${c.bpm}.`,
      (c) => `A bright rooftop view overlooking dusk-lit streets, transforming the clip's ${c.tone} character into a memorable new hook.`,
    ],
  },
  folk: {
    keywords: ["folk", "nordic", "scandinavian", "celtic", "acoustic", "country", "bluegrass", "americana", "fiddle", "nyckelharpa", "accordion", "banjo", "mandolin", "traditional"],
    label: "acoustic folk",
    adjective: "folk",
    productionNote: "Keep the performance intimate, acoustic, expressive, and production-ready.",
    complementary: DEFAULT_INSTRUMENTS.map((item) => ({ ...item })),
    defaultVoice: () => ({ gender: "female", character: "clear, intimate acoustic folk female lead vocals", label: "intimate acoustic folk female voice" }),
    sceneTemplates: [
      (c) => `A winter road home through pine forest at first light, wooden resonance and steady ${c.bpm} footfalls opening into a warm clearing. Extend the studied ${c.structure} fragment into a full original ${c.genre} composition.`,
      (c) => `Lantern light in a timber cabin as snow settles outside, intimate acoustic phrases gathering strength at ${c.bpm}.`,
      (c) => `Early autumn wind moving across open valleys and stone walls, turning the fragment's ${c.tone} melody into a lasting story.`,
    ],
  },
};

const INSTRUMENT_OR_EFFECT_PATTERNS = [
  /\b(synth|synthesizer|pad|pads|arp|arpeggio|arpeggiated|bass|sub|808|lead|keys|keyboard|piano|rhodes|organ|mellotron|electric piano)\b/i,
  /\b(drum|drums|beat|beats|percussion|kick|snare|hi-?hat|hat|cymbal|clap|shaker|tambourine|taiko|timpani|rhythm|groove|pulse|breakbeat)\b/i,
  /\b(guitar|fiddle|violin|viola|cello|strings|nyckelharpa|accordion|flute|whistle|clarinet|oboe|horn|brass|trumpet|sax|saxophone|trombone|harp|banjo|mandolin|ukulele|sitar|koto)\b/i,
  /\b(reverb|delay|echo|chorus|flanger|phaser|distortion|overdrive|fuzz|saturation|tape|vinyl|crackle|sidechain|filter|sweep|shimmer|ambient|atmospheric|drone|texture|textures|lush|gated|lo-?fi|glitch)\b/i,
];

const VOCAL_TAG_PATTERNS = {
  duet: /\b(duet|male and female|male & female|dual vocal|call and response vocal)\b/i,
  female: /\b(female vocal|female singer|female voice|female lead|soprano|mezzo|alto|woman singing)\b/i,
  male: /\b(male vocal|male singer|male voice|male lead|baritone|tenor|bass vocal|man singing)\b/i,
  generic: /\b(vocal|vocals|singer|singing|sung|choir|choral|rap|rapping|spoken|harmony vocals|harmonies|lyric|lyrics|chant)\b/i,
  instrumental: /\b(instrumental|no vocals|without vocals|non-vocal)\b/i,
};

function detectGenreFamily(allTags, sourceName = "") {
  const haystack = `${allTags.join(" ")} ${sourceName}`.toLowerCase();
  const scores = Object.entries(GENRE_PROFILES).map(([family, profile]) => {
    let score = 0;
    profile.keywords.forEach((kw) => {
      if (haystack.includes(kw)) {
        score += kw.includes(" ") ? 3 : 2;
      }
    });
    return { family, score };
  });
  scores.sort((a, b) => b.score - a.score);
  if (scores[0] && scores[0].score > 0) return scores[0].family;
  return "electronic";
}

function normalizeChipKey(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function extractAnalyzedInstrumentsAndEffects(allTags, profile) {
  const items = [];
  const seen = new Set();
  const checkedValues = new Set();

  const addItem = (label, value, checked = false) => {
    const cleanLabel = titleCaseChip(label);
    const cleanValue = String(value || label).trim();
    const key = normalizeChipKey(cleanLabel);
    if (!cleanLabel || !cleanValue || !key || seen.has(key)) return;
    seen.add(key);
    items.push({ label: cleanLabel, value: cleanValue });
    if (checked) checkedValues.add(cleanValue);
  };

  allTags.forEach((rawTag) => {
    const tag = String(rawTag || "").trim();
    if (!tag) return;
    if (VOCAL_TAG_PATTERNS.instrumental.test(tag)) return;
    const isInstOrFx = INSTRUMENT_OR_EFFECT_PATTERNS.some((pattern) => pattern.test(tag));
    if (!isInstOrFx) return;

    // Give short atmospheric/effect tags a richer prompt value while keeping the chip label clean
    let label = tag;
    let value = tag;
    if (/^atmospheric$/i.test(tag)) {
      label = "Atmospheric pad";
      value = "wide atmospheric pads and ambient texture";
    } else if (/^steady rhythm$/i.test(tag)) {
      label = "Steady rhythm";
      value = "steady locked rhythmic groove";
    } else if (/^electronic beat$/i.test(tag)) {
      label = "Electronic beat";
      value = "punchy electronic drum beat";
    } else if (/^synth bass$/i.test(tag)) {
      label = "Synth bass";
      value = "pulsing analog synth bass";
    }
    addItem(label, value, true);
  });

  // Always include complementary genre-matched instruments & effects
  const minChecked = Math.min(3, profile.complementary.length);
  profile.complementary.forEach((comp) => {
    const compKey = normalizeChipKey(comp.label);
    const alreadySimilar = [...seen].some((existing) => existing.includes(compKey) || compKey.includes(existing));
    if (alreadySimilar) return;
    const shouldCheck = checkedValues.size < minChecked;
    addItem(comp.label, comp.value, shouldCheck);
  });

  return {
    items: items.slice(0, 12),
    checkedValues: [...checkedValues],
  };
}

function detectVoiceFromStudy(allTags, hasLyrics, analysis, profile) {
  const joined = allTags.join(", ");
  const explicitlyInstrumental = VOCAL_TAG_PATTERNS.instrumental.test(joined);
  const matchingVocalTags = allTags.filter((tag) => (
    !VOCAL_TAG_PATTERNS.instrumental.test(tag)
    && (
      VOCAL_TAG_PATTERNS.duet.test(tag)
      || VOCAL_TAG_PATTERNS.female.test(tag)
      || VOCAL_TAG_PATTERNS.male.test(tag)
      || VOCAL_TAG_PATTERNS.generic.test(tag)
    )
  ));

  const hasDetectedVoice = !explicitlyInstrumental && (matchingVocalTags.length > 0 || hasLyrics);

  if (hasDetectedVoice) {
    let gender = "any";
    if (VOCAL_TAG_PATTERNS.duet.test(joined)) gender = "duet";
    else if (VOCAL_TAG_PATTERNS.female.test(joined)) gender = "female";
    else if (VOCAL_TAG_PATTERNS.male.test(joined)) gender = "male";

    const character = matchingVocalTags.length
      ? matchingVocalTags.slice(0, 2).join(", ")
      : (gender === "female" ? "expressive female lead vocals"
        : gender === "male" ? "expressive male lead vocals"
          : gender === "duet" ? "male and female duet vocals"
            : "expressive lead vocals");

    return {
      detectedInClip: true,
      mode: "generated",
      gender,
      character,
      note: `Voice detected in clip (${character}) — matched automatically.`,
    };
  }

  const created = profile.defaultVoice(analysis);
  return {
    detectedInClip: false,
    mode: "generated",
    gender: created.gender,
    character: created.character,
    note: `No vocals detected in clip — created a new ${created.label} to fit this ${profile.label} scene (switch Voice to Instrumental anytime).`,
  };
}

function inferPreserveModeFromStudy(allTags, analysis) {
  const joined = allTags.join(" ").toLowerCase();
  if (/\b(atmospheric|ambient|cinematic|dreamy|dark|ethereal|moody|synthwave|pad|spacious)\b/.test(joined)) {
    return "the atmosphere, pacing, and instrumental character";
  }
  if (/\b(steady rhythm|driving|groovy|beat|funk|house|techno|drum|percussive|upbeat)\b/.test(joined) && analysis?.energy === "strong") {
    return "the rhythmic pulse and phrase lengths";
  }
  if (/\b(melodic|lead|solo|lyrical|hook|fiddle|violin|piano)\b/.test(joined)) {
    return "the melodic contour as a transformed new motif";
  }
  if (analysis?.dynamics === "wide") {
    return "the arrangement arc and dynamic shape";
  }
  return "the atmosphere, pacing, and instrumental character";
}

function buildStudyProfile(analysis, plan, sourceName) {
  const planDetails = extractPlanDetails(plan);
  const allTags = planDetails.allStyles;
  const family = detectGenreFamily(allTags, sourceName);
  const profile = GENRE_PROFILES[family] || GENRE_PROFILES.electronic;

  const { items: instruments, checkedValues } = extractAnalyzedInstrumentsAndEffects(allTags, profile);
  const vocal = detectVoiceFromStudy(allTags, planDetails.hasLyrics, analysis, profile);
  const preserveMode = inferPreserveModeFromStudy(allTags, analysis);

  const primaryGenreTags = allTags
    .filter((tag) => !VOCAL_TAG_PATTERNS.instrumental.test(tag))
    .slice(0, 4);
  const genreLabel = primaryGenreTags.length ? primaryGenreTags.slice(0, 2).join(" · ") : profile.label;

  const bpm = analysis?.tempo ? `${analysis.tempo} BPM` : "a steady midtempo pulse";
  const tone = analysis?.brightness === "dark"
    ? "dark, rich"
    : analysis?.brightness === "bright"
      ? "bright, luminous"
      : "warm, balanced";
  const structure = planDetails.sections.length ? planDetails.sections.join(" → ") : "studied";
  const groove = checkedValues[0] || profile.complementary[0]?.value || "layered instrumentation";
  const cleanTitle = cleanStudySourceTitle(sourceName);

  const sceneCtx = {
    bpm,
    tone,
    structure,
    groove,
    genre: profile.label,
    sourceTitle: "",
  };
  const scenes = profile.sceneTemplates.map((fn) => fn(sceneCtx));

  const suggestedProjectTitle = cleanTitle
    ? `${cleanTitle} (Extended)`
    : `${titleCaseChip(profile.adjective)} ${analysis?.brightness === "dark" ? "Nocturne" : "Horizon"}`;

  const studyKey = JSON.stringify({
    sourceName,
    start: Math.round((studioState.selectionStart || 0) * 10),
    end: Math.round((studioState.selectionEnd || 0) * 10),
    tempo: analysis?.tempo || 0,
    tags: allTags.slice(0, 8),
  });

  return {
    family,
    genreLabel,
    genreAdjective: profile.adjective,
    productionNote: profile.productionNote,
    preserveMode,
    instruments,
    checkedValues,
    vocal,
    scenes,
    sceneIndex: 0,
    analyzedTags: allTags,
    analyzedSections: planDetails.sections,
    suggestedProjectTitle,
    studyKey,
  };
}

function renderInstrumentGrid(items, checkedValues = null) {
  if (!studio.instrumentGrid) return;
  const checkedSet = new Set(
    Array.isArray(checkedValues)
      ? checkedValues
      : selectedInstruments(),
  );
  studioState.availableInstruments = items.map((item) => ({
    label: titleCaseChip(item.label || item.value),
    value: String(item.value || item.label).trim(),
  }));

  studio.instrumentGrid.replaceChildren(...studioState.availableInstruments.map(({ label, value }) => {
    const wrapper = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = "instrument";
    input.value = value;
    input.checked = checkedSet.has(value);
    const span = document.createElement("span");
    span.textContent = label;
    wrapper.append(input, span);
    return wrapper;
  }));

  const emptyHint = document.querySelector("#instrumentEmptyHint");
  if (emptyHint) emptyHint.hidden = studioState.availableInstruments.length > 0;
  renderSectionInspector();
  window.syncTimelinePlayheadUi?.();
}

function addCustomInstrument(rawName) {
  const clean = String(rawName || "").trim().replace(/\s+/g, " ");
  if (!clean) return;
  const key = normalizeChipKey(clean);
  const existing = studioState.availableInstruments.find((item) => normalizeChipKey(item.label) === key || normalizeChipKey(item.value) === key);
  if (existing) {
    const input = [...studio.instrumentGrid.querySelectorAll('input[name="instrument"]')].find((el) => el.value === existing.value);
    if (input) input.checked = true;
  } else {
    const nextItems = [...studioState.availableInstruments, { label: titleCaseChip(clean), value: clean.toLowerCase() }];
    const nextChecked = [...selectedInstruments(), clean.toLowerCase()];
    renderInstrumentGrid(nextItems, nextChecked);
  }
  const activeSection = getSelectedSection();
  if (activeSection) {
    const val = existing ? existing.value : clean.toLowerCase();
    if (!activeSection.instruments.includes(val)) {
      activeSection.instruments.push(val);
    }
    renderArrangementSuite();
  }
  updatePromptPreview();
}

function buildExtendedArrangementFromStudy(profile, targetSeconds = Number(studio.duration.value) || 60) {
  const safeTarget = Math.max(15, Math.min(MAX_SONG_SECONDS, Math.round(targetSeconds)));
  const analyzedTags = (profile?.analyzedTags || [])
    .filter((tag) => !VOCAL_TAG_PATTERNS.instrumental.test(tag))
    .slice(0, 4);
  const firstTwoNames = profile?.analyzedSections?.slice(0, 2) || [];
  const introName = firstTwoNames[0] || "Intro";
  const mainName = firstTwoNames[1] || "Main Theme";

  const template = safeTarget < 95
    ? [
      ["intro", introName, 10],
      ["verse", mainName, 16],
      ["buildup", "Build-up", 10],
      ["chorus", "Expanded Peak", 14],
      ["outro", "Outro", 10],
    ]
    : safeTarget < 210
      ? [
        ["intro", introName, 14],
        ["verse", mainName, 22],
        ["buildup", "Build-up", 14],
        ["chorus", "Expanded Chorus", 24],
        ["breakdown", "Atmospheric Break", 16],
        ["solo", "New Motif Lead", 22],
        ["chorus", "Final Peak", 24],
        ["outro", "Outro", 14],
      ]
      : [
        ["intro", introName, 18],
        ["verse", mainName, 28],
        ["buildup", "First Build", 18],
        ["chorus", "Chorus 1", 28],
        ["verse", "Verse 2", 28],
        ["chorus", "Chorus 2", 28],
        ["breakdown", "Atmospheric Break", 20],
        ["solo", "New Motif Lead", 32],
        ["buildup", "Final Build-up", 18],
        ["chorus", "Final Peak", 34],
        ["outro", "Outro", 22],
      ];

  studioState.sections = [];
  studioState.arrangementFromPlan = false;
  const rawTotal = template.reduce((sum, [, , sec]) => sum + sec, 0);
  const scale = safeTarget / rawTotal;
  let running = 0;

  template.forEach(([role, name, sec], index) => {
    const isLast = index === template.length - 1;
    const scaled = isLast
      ? Math.max(3, Math.min(120, safeTarget - running))
      : Math.max(3, Math.min(120, Math.round(sec * scale)));
    running += scaled;
    const preset = SECTION_ROLE_PRESETS[role] || SECTION_ROLE_PRESETS.verse;
    const mergedStyles = [...new Set([...analyzedTags.slice(0, 2), ...preset.positiveStyles])];
    studioState.sections.push(createSection(role, {
      name,
      duration: scaled,
      carryForward: index < 2 ? profile.preserveMode : preset.carryForward,
      positiveStyles: mergedStyles,
    }));
  });

  studioState.selectedSectionId = studioState.sections[0]?.id || null;
  syncDurationFromArrangement();
  renderArrangementSuite();
}

function setSelectLanguageValue(lang) {
  if (!studio.language || !lang) return;
  const clean = String(lang).trim();
  if (!clean) return;
  const existing = [...studio.language.options].find((opt) => opt.value.toLowerCase() === clean.toLowerCase());
  if (existing) {
    studio.language.value = existing.value;
    return;
  }
  const opt = document.createElement("option");
  opt.value = clean;
  opt.textContent = clean;
  studio.language.append(opt);
  studio.language.value = clean;
}

function recordLyricsLanguage(lyrics, language = "") {
  window.clearTimeout(studioState.lyricsDetectionTimer);
  studioState.lyricsDetectionRequest += 1;
  studioState.lyricsDraftedLanguage = language;
  studioState.lastDetectedLyricsText = lyrics;
}

async function detectLyricsLanguage({ force = false } = {}) {
  const lyrics = (studio.lyrics?.value || "").trim();
  if (!lyrics || studio.vocalMode.value === "instrumental") return;
  if (!force && lyrics === studioState.lastDetectedLyricsText) return;
  const requestId = studioState.lyricsDetectionRequest + 1;
  studioState.lyricsDetectionRequest = requestId;
  try {
    const response = await fetch("/api/compose/detect-lyrics-language", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lyrics: lyrics.slice(0, 12000) }),
      signal: AbortSignal.timeout(10000),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || requestId !== studioState.lyricsDetectionRequest || studio.lyrics.value.trim() !== lyrics) return;
    recordLyricsLanguage(lyrics, typeof payload.language === "string" ? payload.language : "");
    updatePromptPreview();
  } catch {
    // Language detection enriches the editor but should never interrupt lyric editing.
  }
}

function scheduleLyricsLanguageDetection({ force = false } = {}) {
  window.clearTimeout(studioState.lyricsDetectionTimer);
  studioState.lyricsDetectionRequest += 1;
  if (studio.lyrics.value.trim() !== studioState.lastDetectedLyricsText) studioState.lyricsDraftedLanguage = "";
  studioState.lyricsDetectionTimer = window.setTimeout(() => {
    detectLyricsLanguage({ force });
  }, 850);
}

function formatEmphasizedLyricsForEngine(rawText) {
  const input = String(rawText || "");
  let hasEmphasis = false;
  const text = input.replace(/\*\*([^*\n]+)\*\*/g, (_, inner) => {
    hasEmphasis = true;
    const upper = inner.trim().toUpperCase();
    return /[!?.]$/.test(upper) ? upper : `${upper}!`;
  });
  return { text, hasEmphasis };
}

function syncArrangementLyricsFromBox({ distributeUnmatched = true } = {}) {
  const raw = (studio.lyrics?.value || "").trim();
  if (!studioState.sections.length) return 0;

  const cleanLyricText = (txt) => String(txt || "").trim();

  const vocalSections = studioState.sections.filter(
    (s) => s.role !== "intro" && s.role !== "outro" && s.role !== "solo" && s.role !== "breath",
  );
  const targetPool = vocalSections.length ? vocalSections : studioState.sections;

  const headingPattern = /^\[([^\]]+)\]\s*$/gm;
  const headings = [...raw.matchAll(headingPattern)];
  let updatedCount = 0;

  if (headings.length) {
    const unmatchedBodies = [];
    const matchedIds = new Set();
    headings.forEach((match, index) => {
      const name = match[1].trim().toLowerCase();
      const bodyStart = (match.index || 0) + match[0].length;
      const bodyEnd = headings[index + 1]?.index ?? raw.length;
      const body = cleanLyricText(raw.slice(bodyStart, bodyEnd));
      const section = studioState.sections.find((item) => item.name.trim().toLowerCase() === name);
      if (section) {
        section.lyrics = body;
        matchedIds.add(section.id);
        updatedCount += 1;
      } else if (body) {
        unmatchedBodies.push(body);
      }
    });

    if (distributeUnmatched && unmatchedBodies.length) {
      const openPool = targetPool.filter((s) => !matchedIds.has(s.id));
      const pool = openPool.length ? openPool : targetPool;
      unmatchedBodies.forEach((body, i) => {
        const dest = pool[Math.min(i, pool.length - 1)];
        if (!dest) return;
        dest.lyrics = i >= pool.length && dest.lyrics ? `${dest.lyrics}\n\n${body}` : body;
        updatedCount += 1;
      });
    }
  } else if (distributeUnmatched) {
    const stanzas = raw
      .split(/\r?\n\s*\r?\n/)
      .map((s) => cleanLyricText(s))
      .filter(Boolean);
    if (!stanzas.length) {
      targetPool.forEach((s) => { s.lyrics = ""; });
    } else {
      targetPool.forEach((s, idx) => {
        if (idx < stanzas.length) {
          s.lyrics = stanzas[idx];
          updatedCount += 1;
        } else {
          s.lyrics = "";
        }
      });
      if (stanzas.length > targetPool.length) {
        const last = targetPool[targetPool.length - 1];
        last.lyrics = `${last.lyrics}\n\n${stanzas.slice(targetPool.length).join("\n\n")}`;
      }
    }
  }

  const selected = getSelectedSection();
  if (selected && studio.sectionLyricsInput && document.activeElement !== studio.sectionLyricsInput) {
    studio.sectionLyricsInput.value = selected.lyrics;
  }
  window.syncTimelinePlayheadUi?.();
  return updatedCount;
}

function applyStudyToCompose({ force = false, silent = false } = {}) {
  const analysis = studioState.localAnalysis;
  if (!analysis) return false;

  const profile = buildStudyProfile(analysis, studioState.compositionPlan, studioState.sourceName);
  studioState.studyProfile = profile;

  if (!force && studioState.lastAppliedStudyKey === profile.studyKey) {
    return false;
  }
  studioState.lastAppliedStudyKey = profile.studyKey;

  // 1. Starting point: What should carry forward
  window.setComposeStarterVisible?.(false);
  setSelectedPreserveModes(profile.preserveMode);

  // 2. Dynamic Main instruments & effects from Study
  renderInstrumentGrid(profile.instruments, profile.checkedValues);

  // 3. Study summary badge in "The starting point"
  if (studio.studyCarryBadge) {
    const bpmText = analysis.tempo ? `${analysis.tempo} BPM` : "free tempo";
    studio.studyCarryBadge.textContent = `From study · ${profile.genreLabel} · ${bpmText} · ${analysis.brightness}`;
    studio.studyCarryBadge.hidden = false;
  }

  // Persist analyzed genre to Capture History / Latest metadata
  if (typeof window.saveCaptureGenreMeta === "function") {
    const bpmSuffix = analysis.tempo ? ` · ${analysis.tempo} BPM` : "";
    window.saveCaptureGenreMeta({
      mediaId: studioState.sourceMediaId,
      filename: studioState.sourceName,
      genre: `${titleCaseChip(profile.genreLabel)}${bpmSuffix}`,
    });
  }

  // 4. Auto-populate "Give it a scene."
  studio.theme.value = profile.scenes[0] || "";

  // 5. Voice / Singer inference (use clip's voice if present, otherwise create a tailored new voice)
  studio.vocalMode.value = profile.vocal.mode;
  studio.vocalistGender.value = profile.vocal.gender;
  studioState.defaultVocalDirection = normalizeVocalDirection({
    ...studioState.defaultVocalDirection,
    gender: profile.vocal.gender,
  });
  window.syncSceneVocalPillsUi?.();
  studioState.vocalCharacter = profile.vocal.character;
  const whisper = studioState.transcription;
  const whisperWords = String(whisper?.text || "").trim().split(/\s+/).filter(Boolean).length;
  const trustWhisperVocals = Boolean(whisper?.hasVocals && (profile.vocal.detectedInClip || whisperWords >= 5));
  if (trustWhisperVocals && whisper.language) {
    setSelectLanguageValue(whisper.language);
  }
  if (studio.voiceAnalysisNote) {
    const whisperSuffix = trustWhisperVocals
      ? ` Whisper detected ${whisper.language || "sung"} lyrics in the clip.`
      : "";
    studio.voiceAnalysisNote.textContent = `${profile.vocal.note}${whisperSuffix}`;
    studio.voiceAnalysisNote.hidden = false;
  }

  // 6. Populate Project title if blank or previously auto-generated
  if (studio.projectTitleInput && (!studio.projectTitleInput.value.trim() || studio.projectTitleInput.dataset.autoTitle === "true")) {
    studio.projectTitleInput.value = profile.suggestedProjectTitle;
    studio.projectTitleInput.dataset.autoTitle = "true";
    syncSidebarProjectTitle();
  }

  // 7. Rebuild Arrangement Timeline with analyzed instruments, effects, and structure
  buildExtendedArrangementFromStudy(profile, Number(studio.duration.value) || 60);

  // 8. Refresh prompt preview & UI state
  updatePromptPreview();

  if (!silent) {
    studioToast(`Loaded ${profile.genreLabel} study: ${profile.checkedValues.length} instruments & effects, scene idea, and voice configured.`);
  }
  return true;
}

function cycleSuggestedScene() {
  const profile = studioState.studyProfile;
  if (!profile || !profile.scenes.length) {
    if (studioState.localAnalysis) {
      applyStudyToCompose({ force: true, silent: true });
      studioToast("Generated a scene idea from your analyzed clip.");
    } else {
      studioToast("Analyze a fragment in 03 Study first to generate tailored scene ideas.");
    }
    return;
  }
  profile.sceneIndex = (profile.sceneIndex + 1) % profile.scenes.length;
  studio.theme.value = profile.scenes[profile.sceneIndex];
  updatePromptPreview();
  studioToast(`Scene idea ${profile.sceneIndex + 1} of ${profile.scenes.length} applied.`);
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
    const lyricNote = studioState.transcription?.hasVocals
      ? ` Whisper detected ${studioState.transcription.language || "sung"} vocals: “${studioState.transcription.text.slice(0, 120)}${studioState.transcription.text.length > 120 ? "…" : ""}”`
      : "";
    studio.interpreted.textContent = `The cloud listening pass describes a ${planDetails.styles.slice(0, 6).join(", ")} direction.${structure}${lyricNote}`;
    const activeLabels = [...document.querySelectorAll("#preserveModePills .carry-pill.is-active strong")]
      .map((el) => el.textContent.trim().toLowerCase())
      .filter(Boolean);
    const keepText = activeLabels.length ? activeLabels.join(", ") : "atmosphere & character";
    studio.recipe.textContent = `Keep ${keepText}, establish the selected instruments early, and build a clearly new motif rather than reproducing the source recording.`;
  } else if (studioState.transcription?.hasVocals) {
    studio.interpreted.textContent = `Whisper detected ${studioState.transcription.language || "sung"} vocals: “${studioState.transcription.text.slice(0, 140)}${studioState.transcription.text.length > 140 ? "…" : ""}”. Signal suggests a ${analysis.energy}, ${analysis.brightness}-toned performance.`;
    studio.recipe.textContent = `Begin near ${analysis.tempo || "the source"} BPM, keep the ${analysis.brightness} tonal balance and ${analysis.dynamics} dynamic contour, and build a fresh motif in ${studioState.transcription.language || "English"}.`;
  } else {
    studio.interpreted.textContent = `The local signal suggests a ${analysis.energy}, ${analysis.brightness}-toned performance with ${analysis.dynamics} dynamic movement. Instrument identity, key, mode, and cultural character remain interpretive until an AI listening connection is available.`;
    studio.recipe.textContent = `Begin near ${analysis.tempo || "the source"} BPM, keep the ${analysis.brightness} tonal balance and ${analysis.dynamics} dynamic contour, then write a distinct melodic motif around the instruments chosen below.`;
  }

  const displayTags = [...planDetails.styles.slice(0, 8)];
  if (studioState.transcription?.hasVocals && studioState.transcription.language) {
    displayTags.push(`vocals · ${studioState.transcription.language.toLowerCase()}`);
  }
  studio.tags.replaceChildren(...displayTags.map((style) => {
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

function measureDeepFxMetrics(audioBuffer, startSec = 0, endSec = null) {
  if (!audioBuffer) return null;
  const sr = audioBuffer.sampleRate || 44100;
  const totalDur = audioBuffer.duration || 0;
  const s0 = Math.max(0, Math.min(startSec, totalDur));
  const s1 = endSec && endSec > s0 ? Math.min(endSec, totalDur) : Math.min(totalDur, s0 + 30);
  const startIdx = Math.floor(s0 * sr);
  const endIdx = Math.min(audioBuffer.length, Math.floor(s1 * sr));
  const len = Math.max(1, endIdx - startIdx);
  const ch0 = audioBuffer.getChannelData(0);
  const ch1 = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : null;

  const aSub = Math.exp((-2 * Math.PI * 120) / sr);
  const aMid = Math.exp((-2 * Math.PI * 3200) / sr);
  let lpSub = 0;
  let lpMid = 0;
  let eSub = 0;
  let eMid = 0;
  let eHigh = 0;
  let midSq = 0;
  let sideSq = 0;
  let sumSq = 0;
  let peak = 0;

  const maxSamples = Math.min(len, Math.floor(sr * 12));
  const stride = Math.max(1, Math.floor(len / maxSamples));
  let count = 0;
  for (let i = 0; i < len; i += stride) {
    const idx = startIdx + i;
    const l = ch0[idx] || 0;
    const r = ch1 ? (ch1[idx] || 0) : l;
    const m = (l + r) * 0.5;
    const s = (l - r) * 0.5;
    midSq += m * m;
    sideSq += s * s;
    sumSq += m * m;
    const am = Math.abs(m);
    if (am > peak) peak = am;

    lpSub = aSub * lpSub + (1 - aSub) * m;
    lpMid = aMid * lpMid + (1 - aMid) * m;
    const subVal = lpSub;
    const midVal = lpMid - lpSub;
    const highVal = m - lpMid;
    eSub += subVal * subVal;
    eMid += midVal * midVal;
    eHigh += highVal * highVal;
    count += 1;
  }

  const rms = Math.sqrt(sumSq / Math.max(1, count)) || 0.0001;
  const transientPunch = peak / rms;
  const stereoWidth = ch1 ? Math.min(1, Math.sqrt(sideSq / Math.max(1e-9, midSq))) : 0;
  const totalBand = eSub + eMid + eHigh + 1e-12;
  const subRatio = eSub / totalBand;
  const midRatio = eMid / totalBand;
  const highRatio = eHigh / totalBand;

  const frameSize = Math.max(256, Math.floor(sr * 0.045));
  const frameCount = Math.min(260, Math.floor(len / frameSize));
  const frameRms = [];
  let satSamples = 0;
  let satTotal = 0;
  const satThreshold = Math.max(0.15, peak * 0.62);
  for (let f = 0; f < frameCount; f += 1) {
    const fStart = startIdx + f * frameSize;
    let fSq = 0;
    for (let k = 0; k < frameSize; k += 4) {
      const v = ch0[fStart + k] || 0;
      fSq += v * v;
      if (Math.abs(v) >= satThreshold) satSamples += 1;
      satTotal += 1;
    }
    frameRms.push(Math.sqrt(fSq / Math.max(1, frameSize / 4)));
  }

  let reverbTail = 0.35;
  let pumpDepth = 0.15;
  if (frameRms.length >= 10) {
    const sorted = [...frameRms].sort((a, b) => a - b);
    const p25 = sorted[Math.floor(sorted.length * 0.25)] || 0;
    const p80 = sorted[Math.floor(sorted.length * 0.8)] || 0.0001;
    reverbTail = Math.max(0, Math.min(1, p25 / Math.max(0.0001, p80)));
    let diffSum = 0;
    let meanRms = 0;
    for (let i = 0; i < frameRms.length; i += 1) {
      meanRms += frameRms[i];
      if (i > 0) diffSum += Math.abs(frameRms[i] - frameRms[i - 1]);
    }
    meanRms /= frameRms.length;
    pumpDepth = Math.max(0, Math.min(1, (diffSum / Math.max(1, frameRms.length - 1)) / Math.max(0.0001, meanRms)));
  }

  const saturation = Math.max(0, Math.min(1, (satSamples / Math.max(1, satTotal)) * 4.5));
  return {
    subRatio,
    midRatio,
    highRatio,
    stereoWidth,
    reverbTail,
    saturation,
    transientPunch,
    pumpDepth,
  };
}

function renderFxFingerprintUi() {
  const card = document.querySelector("#fxFingerprintCard");
  const metricsEl = document.querySelector("#fxFingerprintMetrics");
  const summaryEl = document.querySelector("#fxFingerprintSummary");
  const tagsEl = document.querySelector("#fxFingerprintTags");
  const refBox = document.querySelector("#audioRefMatchBox");
  const refStatus = document.querySelector("#audioRefMatchStatus");
  const composeFxRow = document.querySelector("#composeFxTagsPreview");

  const fp = studioState.fxFingerprint;
  const hasSongRef = Boolean(studioState.referenceSongId);
  const fxTags = Array.isArray(fp?.fxTags) ? fp.fxTags : [];

  if (card) {
    card.hidden = !fxTags.length;
    if (fxTags.length) {
      const m = fp.metrics || {};
      if (metricsEl) {
        metricsEl.textContent = `Width ${m.stereoWidth ?? 0}% · Reverb tail ${m.reverbTail ?? 0}% · Grit ${m.saturation ?? 0}% · Punch ${m.transientPunch ?? 0}`;
      }
      if (summaryEl) summaryEl.textContent = fp.summary || "";
      if (tagsEl) {
        tagsEl.replaceChildren(...fxTags.map((tag) => {
          const span = document.createElement("span");
          span.className = "style-tag";
          span.textContent = tag;
          return span;
        }));
      }
    }
  }

  if (refBox) {
    refBox.hidden = !hasSongRef && !fxTags.length;
    if (refStatus) {
      refStatus.textContent = hasSongRef
        ? `Clip audio DNA linked · ${fxTags.length} FX locked`
        : `${fxTags.length} Deep FX tags locked into every section`;
    }
  }
  if (composeFxRow) {
    composeFxRow.hidden = !fxTags.length;
    composeFxRow.replaceChildren(...fxTags.slice(0, 6).map((tag) => {
      const span = document.createElement("span");
      span.className = "audio-ref-fx-chip";
      span.textContent = `✦ ${tag}`;
      return span;
    }));
  }
}

async function enrichAnalysisWithAi() {
  if (!studioState.aiAvailable && !studioState.workersAiAvailable) {
    studio.analyze.disabled = false;
    studio.analyze.classList.remove("is-loading");
    studio.analyze.innerHTML = 'Analyze fragment <span aria-hidden="true">→</span>';
    return null;
  }
  studio.analyze.disabled = true;
  studio.analyze.classList.add("is-loading");
  studio.analyze.textContent = "Cloud listening…";
  setBusyProgressCard(studio.studyProgressCard, {
    active: true,
    title: "Cloud listening, FX fingerprint & lyric detection…",
    detail: "Linking audio reference DNA, extracting reverb/stereo/FX textures, tempo, and Whisper vocals…",
  });
  try {
    const deepMetrics = measureDeepFxMetrics(
      studioState.audioBuffer,
      studioState.selectionStart,
      studioState.selectionEnd,
    );
    const analyzePromise = fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "audio/wav",
        "X-Audio-Filename": encodeURIComponent(studioState.sourceName || "reference.wav"),
      },
      body: audioSelectionToWav(),
    }).then(async (response) => {
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || `Analysis returned ${response.status}`);
      return payload;
    });

    const fxPromise = deepMetrics
      ? fetch("/api/compose/fx-fingerprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: studioState.sourceName || "audio clip",
          tempo: studioState.localAnalysis?.tempo || 0,
          ...deepMetrics,
        }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null)
      : Promise.resolve(null);

    const [payload, fxFingerprint] = await Promise.all([analyzePromise, fxPromise]);
    return {
      songId: payload.song_id || "",
      compositionPlan: payload.composition_plan || null,
      transcription: payload.transcription || null,
      fxFingerprint: fxFingerprint || null,
    };
  } catch (error) {
    studioToast(`Local analysis is complete, but cloud listening could not enrich it: ${error.message}`);
    return null;
  } finally {
    studio.analyze.disabled = false;
    studio.analyze.classList.remove("is-loading");
    studio.analyze.innerHTML = 'Analyze fragment <span aria-hidden="true">→</span>';
  }
}

async function analyzeSelection() {
  if (!studioState.audioBuffer) return;
  stopSelectionPreview();
  setStudioStep("study");
  studio.analyze.disabled = true;
  studio.analyze.classList.add("is-loading");
  studio.analyze.textContent = "Measuring signal…";
  setBusyProgressCard(studio.studyProgressCard, {
    active: true,
    title: "Analyzing fragment…",
    detail: "Measuring pulse, loudness, spectral balance, and dynamic shape…",
  });
  try {
    await new Promise((resolve) => window.setTimeout(resolve, 40));
    const analysis = analyzeSignal();
    studioState.localAnalysis = analysis;
    studioState.transcription = null;
    renderAnalysis(analysis);
    const enriched = await enrichAnalysisWithAi();
    if (enriched) {
      studioState.referenceSongId = enriched.songId || "";
      studioState.compositionPlan = enriched.compositionPlan || null;
      studioState.transcription = enriched.transcription || null;
      studioState.fxFingerprint = enriched.fxFingerprint || null;
      renderAnalysis(analysis, studioState.compositionPlan);
      renderFxFingerprintUi();
    }
    applyStudyToCompose({ force: true, silent: true });
    studio.sheet.scrollIntoView({ behavior: "smooth", block: "start" });
    setStudioStep("compose");
  } finally {
    studio.analyze.disabled = false;
    studio.analyze.classList.remove("is-loading");
    studio.analyze.innerHTML = 'Analyze fragment <span aria-hidden="true">→</span>';
    setBusyProgressCard(studio.studyProgressCard, { active: false });
  }
}

function selectedInstruments() {
  return [...studio.form.querySelectorAll('input[name="instrument"]:checked')].map((input) => input.value);
}

function vocalistPhrase() {
  const value = studio.vocalistGender.value;
  if (studioState.vocalCharacter) {
    const lower = studioState.vocalCharacter.toLowerCase();
    if (value === "any"
      || (value === "female" && lower.includes("female"))
      || (value === "male" && lower.includes("male") && !lower.includes("female"))
      || (value === "duet" && lower.includes("duet"))) {
      return studioState.vocalCharacter;
    }
  }
  if (value === "female") return "female lead vocals";
  if (value === "male") return "male lead vocals";
  if (value === "duet") return "male and female duet vocals";
  return "vocals";
}

function buildCompositionPrompt() {
  const instruments = selectedInstruments();
  const analysis = studioState.localAnalysis;
  const details = extractPlanDetails(studioState.compositionPlan);
  const profile = studioState.studyProfile;
  const genreLabel = profile?.genreLabel || (details.styles.length ? details.styles.slice(0, 2).join(" ") : "acoustic folk");
  const genreAdjective = profile?.genreAdjective || (details.styles[0] || "folk");
  const productionNote = profile?.productionNote || "Keep the performance intimate, acoustic, expressive, and production-ready.";
  const voiceMode = studio.vocalMode.value;
  const singer = vocalistPhrase();
  const defaultVoiceDirection = vocalDirectionPhrase(studioState.defaultVocalDirection);
  const theme = studio.theme.value.trim() || "a journey whose emotional meaning changes as the landscape opens";
  const sourceEvidence = analysis
    ? `Extend the studied ${analysis.duration.toFixed(1)}-second fragment into a full original track using its measured character: approximately ${analysis.tempo || "an organic"} BPM, ${analysis.brightness} spectral balance, ${analysis.dynamics} dynamics, and ${analysis.energy} energy.`
    : "Use an expressive, cohesive performance with natural timing.";
  const planEvidence = details.styles.length ? `Analyzed style, instrument, and production cues: ${details.styles.slice(0, 10).join(", ")}.` : "";
  const voiceInstruction = voiceMode === "instrumental"
    ? "Make it fully instrumental, with no sung or spoken voice."
    : voiceMode === "provided"
      ? `Use ${studio.language.value || "English"} ${singer} with the default direction ${defaultVoiceDirection}, and these exact user-provided lyrics:\n${studio.lyrics.value.trim() || "[Instrumental until lyrics are supplied]"}`
      : `Write original ${studio.language.value || "English"} ${genreAdjective} lyrics about ${theme}, sung with ${singer} using ${defaultVoiceDirection}, with concise verses and a memorable chorus.`;

  const bedList = studioState.bedLayerEnabled && Array.isArray(studioState.bedInstruments) ? studioState.bedInstruments : [];
  const bedInstruction = bedList.length
    ? `Continuous full-track instrument layer playing underneath every section from start to finish: ${bedList.join(", ")}.`
    : "";

  const sectionArc = studioState.sections.length
    ? `Follow this exact section sequence (${formatSongLength(totalArrangementSeconds())} total): ${studioState.sections.map((section) => {
        const vocalCue = typeof window.describeSectionVocal === "function" ? window.describeSectionVocal(section) : "";
        return `${section.name} (${section.duration}s, ${section.role}, carry ${CARRY_SHORT_LABELS[section.carryForward] || "character"}${section.instruments.length ? `, instruments & effects: ${section.instruments.join(", ")}` : ""}${vocalCue ? `, vocals: ${vocalCue}` : ""}${section.positiveStyles.length ? `, style: ${section.positiveStyles.join(", ")}` : ""})`;
      }).join(" -> ")}.`
    : "";

  const preserveList = getSelectedPreserveModes();
  const preserveSummary = preserveList.length > 1
    ? `${preserveList.slice(0, -1).join(", ")}, and ${preserveList[preserveList.length - 1]}`
    : (preserveList[0] || "the atmosphere, pacing, and instrumental character");

  return [
    `Create a wholly original ${genreLabel} composition extending the analyzed fragment, centered on this scene: ${theme}.`,
    sourceEvidence,
    planEvidence,
    `Carry forward ${preserveSummary}, building a clearly new motif rather than copying the source recording.`,
    `Feature ${instruments.length ? instruments.join(", ") : `a cohesive ${genreLabel} arrangement`}.`,
    bedInstruction,
    sectionArc,
    voiceInstruction,
    `Use a clear introduction, thematic development, contrast, and a resolved ending. ${productionNote}`,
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
    if (Array.isArray(chunk.lines)) {
      const cleanLines = chunk.lines.map((l) => String(l || "").trim()).filter(Boolean);
      if (cleanLines.length) {
        const heading = chunk.section_name ? `[${chunk.section_name}]\n` : "";
        parts.push(`${heading}${cleanLines.join("\n")}`);
      }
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

function totalArrangementSeconds() {
  return studioState.sections.reduce((sum, section) => sum + section.duration, 0);
}

function nextSectionId() {
  studioState.sectionCounter += 1;
  return `sec-${studioState.sectionCounter}`;
}

function inferRoleFromName(name) {
  const lower = String(name || "").toLowerCase();
  if (lower.includes("intro")) return "intro";
  if (lower.includes("outro") || lower.includes("ending")) return "outro";
  if (lower.includes("chorus") || lower.includes("hook")) return "chorus";
  if (lower.includes("build") || lower.includes("swell") || lower.includes("rise")) return "buildup";
  if (lower.includes("solo") || lower.includes("instrumental") || lower.includes("interlude")) return "solo";
  if (lower.includes("slow") || lower.includes("rubato") || lower.includes("quiet") || lower.includes("bridge")) return "slower";
  if (lower.includes("break") || lower.includes("sparse") || lower.includes("drop")) return "breakdown";
  return "verse";
}

function createSection(role, overrides = {}) {
  const preset = SECTION_ROLE_PRESETS[role] || SECTION_ROLE_PRESETS.verse;
  const activeInstruments = selectedInstruments();
  const existingSameRole = studioState.sections.filter((item) => item.role === role).length;
  const defaultName = (role === "verse" || role === "chorus") && existingSameRole > 0
    ? `${preset.name} ${existingSameRole + 1}`
    : preset.name;
  let blockInstruments = activeInstruments.length
    ? [...activeInstruments]
    : [studioState.availableInstruments[0]?.value || "expressive solo fiddle"];
  if (role === "intro" || role === "slower" || role === "breakdown") {
    blockInstruments = blockInstruments.slice(0, Math.max(1, Math.min(2, blockInstruments.length)));
  } else if (role === "solo") {
    blockInstruments = [blockInstruments[0]];
  }
  return {
    id: nextSectionId(),
    name: overrides.name || defaultName,
    role,
    duration: Math.max(3, Math.min(120, Math.round(overrides.duration || preset.duration))),
    carryForward: overrides.carryForward || preset.carryForward || getSelectedPreserveModes()[0],
    instruments: Array.isArray(overrides.instruments) ? [...overrides.instruments] : blockInstruments,
    positiveStyles: Array.isArray(overrides.positiveStyles) ? [...overrides.positiveStyles] : [...preset.positiveStyles],
    negativeStyles: Array.isArray(overrides.negativeStyles) ? [...overrides.negativeStyles] : [...preset.negativeStyles],
    lyrics: typeof overrides.lyrics === "string" ? overrides.lyrics : "",
    vocalDirection: normalizeVocalDirection(overrides.vocalDirection || studioState.defaultVocalDirection),
  };
}

function buildDefaultArrangement(targetSeconds = Number(studio.duration.value) || 60) {
  const safeTarget = Math.max(15, Math.min(MAX_SONG_SECONDS, Math.round(targetSeconds)));
  const template = safeTarget < 95
    ? [
      ["intro", "Intro", 10],
      ["verse", "Verse 1", 16],
      ["buildup", "Build-up", 10],
      ["chorus", "Chorus", 14],
      ["outro", "Outro", 10],
    ]
    : safeTarget < 210
      ? [
        ["intro", "Intro", 14],
        ["verse", "Verse 1", 22],
        ["chorus", "Chorus 1", 22],
        ["buildup", "Build-up", 14],
        ["solo", "Instrumental Solo", 22],
        ["slower", "Slower Bridge", 18],
        ["chorus", "Final Chorus", 24],
        ["outro", "Outro", 14],
      ]
      : [
        ["intro", "Intro", 18],
        ["verse", "Verse 1", 28],
        ["chorus", "Chorus 1", 28],
        ["verse", "Verse 2", 28],
        ["buildup", "Build-up", 18],
        ["chorus", "Chorus 2", 28],
        ["solo", "Instrumental Solo", 34],
        ["slower", "Slower Section", 26],
        ["breakdown", "Breakdown", 20],
        ["buildup", "Final Build-up", 18],
        ["chorus", "Final Chorus", 32],
        ["outro", "Outro", 22],
      ];

  studioState.sections = [];
  studioState.arrangementFromPlan = false;
  const rawTotal = template.reduce((sum, [, , sec]) => sum + sec, 0);
  const scale = safeTarget / rawTotal;
  let running = 0;

  template.forEach(([role, name, sec], index) => {
    const isLast = index === template.length - 1;
    const scaled = isLast
      ? Math.max(3, Math.min(120, safeTarget - running))
      : Math.max(3, Math.min(120, Math.round(sec * scale)));
    running += scaled;
    studioState.sections.push(createSection(role, { name, duration: scaled }));
  });

  studioState.selectedSectionId = studioState.sections[0]?.id || null;
  syncDurationFromArrangement();
  renderArrangementSuite();
}

function scaleArrangementToDuration(targetSeconds) {
  if (!studioState.sections.length) {
    buildDefaultArrangement(targetSeconds);
    return;
  }
  const safeTarget = Math.max(studioState.sections.length * 3, Math.min(MAX_SONG_SECONDS, Math.round(targetSeconds)));
  const currentTotal = Math.max(1, totalArrangementSeconds());
  const scale = safeTarget / currentTotal;
  let remaining = safeTarget;
  studioState.sections.forEach((section, index) => {
    const sectionsLeft = studioState.sections.length - index - 1;
    const maxForThis = Math.min(120, remaining - sectionsLeft * 3);
    const nextDuration = index === studioState.sections.length - 1
      ? Math.max(3, maxForThis)
      : Math.max(3, Math.min(maxForThis, Math.round(section.duration * scale)));
    section.duration = nextDuration;
    remaining -= nextDuration;
  });
  syncDurationFromArrangement();
  renderArrangementSuite();
}

function importPlanToArrangement(plan) {
  if (!plan || typeof plan !== "object") return false;
  const rawChunks = Array.isArray(plan.chunks) ? plan.chunks : Array.isArray(plan.sections) ? plan.sections : [];
  if (!rawChunks.length) return false;
  const activeInstruments = selectedInstruments();
  studioState.sections = [];
  let running = 0;

  rawChunks.slice(0, MAX_SECTIONS).forEach((chunk, index) => {
    const duration = Math.max(3, Math.min(120, Math.round((Number(chunk.duration_ms) || 15000) / 1000)));
    if (running + duration > MAX_SONG_SECONDS) return;
    running += duration;
    const rawText = typeof chunk.text === "string" && chunk.text.trim()
      ? chunk.text.trim()
      : Array.isArray(chunk.lines)
        ? chunk.lines.join("\n").trim()
        : "";
    const headingMatch = rawText.match(/^\[([^\]]+)\]\s*\n?/);
    const name = chunk.section_name || headingMatch?.[1] || `Section ${index + 1}`;
    const lyrics = headingMatch ? rawText.slice(headingMatch[0].length).trim() : rawText;
    const role = inferRoleFromName(name);
    const positiveStyles = (chunk.positive_styles || chunk.positive_local_styles || []).map((tag) => String(tag).trim()).filter(Boolean);
    const negativeStyles = (chunk.negative_styles || chunk.negative_local_styles || []).map((tag) => String(tag).trim()).filter(Boolean);
    studioState.sections.push(createSection(role, {
      name,
      duration,
      instruments: activeInstruments,
      positiveStyles,
      negativeStyles,
      lyrics,
    }));
  });

  if (!studioState.sections.length) return false;
  studioState.arrangementFromPlan = true;
  studioState.selectedSectionId = studioState.sections[0].id;
  syncDurationFromArrangement();
  syncLyricsBoxFromArrangement();
  renderArrangementSuite();
  return true;
}

function sectionEditSignature(section) {
  if (!section) return "";
  return JSON.stringify({
    name: String(section.name || "").trim(),
    role: String(section.role || ""),
    duration: Math.round(Number(section.duration) || 0),
    carryForward: String(section.carryForward || ""),
    instruments: Array.isArray(section.instruments) ? [...section.instruments].sort() : [],
    positiveStyles: Array.isArray(section.positiveStyles) ? [...section.positiveStyles].sort() : [],
    negativeStyles: Array.isArray(section.negativeStyles) ? [...section.negativeStyles].sort() : [],
    lyrics: String(section.lyrics || "").trim(),
    vocalDirection: section.vocalDirection || null,
  });
}

function snapshotRenderedBaseline(sections) {
  let cursorMs = 0;
  return (sections || []).map((section) => {
    const durMs = Math.max(3000, Math.round((Number(section.duration) || 12) * 1000));
    const entry = {
      id: section.id,
      sig: sectionEditSignature(section),
      startMs: cursorMs,
      endMs: cursorMs + durMs,
    };
    cursorMs += durMs;
    return entry;
  });
}

function buildSurgicalInpaintingPlan() {
  const hasSourceAudio = Boolean(studioState.latestSongId || studioState.latestMediaId);
  const baseline = Array.isArray(studioState.renderedBaselineSections) ? studioState.renderedBaselineSections : [];
  if (!hasSourceAudio || !baseline.length || !studioState.sections.length) return null;

  const fullPlan = buildTimelineCompositionPlan();
  if (!fullPlan?.chunks?.length || fullPlan.chunks.length !== studioState.sections.length) return null;

  const baselineById = new Map(baseline.map((item) => [item.id, item]));
  const songRefId = studioState.latestSongId || "__HYDRATE__";
  const chunks = [];
  let keptCount = 0;
  let editedCount = 0;

  studioState.sections.forEach((section, idx) => {
    const base = baselineById.get(section.id);
    const unchanged = Boolean(base && base.sig === sectionEditSignature(section) && base.endMs > base.startMs);
    if (unchanged) {
      keptCount += 1;
      const prev = chunks[chunks.length - 1];
      // Merge adjacent contiguous untouched audio slices into one seamless Audio Reference Chunk
      if (prev && prev.song_id === songRefId && prev.range && prev.range.end_ms === base.startMs) {
        prev.range.end_ms = base.endMs;
      } else {
        chunks.push({
          song_id: songRefId,
          range: { start_ms: base.startMs, end_ms: base.endMs },
        });
      }
    } else {
      editedCount += 1;
      chunks.push(fullPlan.chunks[idx]);
    }
  });

  // Also detect pure deletions/reorders where every remaining block matched baseline
  const structuralChange = baseline.length !== studioState.sections.length
    || baseline.some((b, i) => studioState.sections[i]?.id !== b.id);

  if (keptCount === 0 || (editedCount === 0 && !structuralChange)) return null;
  return {
    inpaintPlan: { chunks },
    fallbackPlan: fullPlan,
    keptCount,
    editedCount,
  };
}

function buildTimelineCompositionPlan() {
  const analysis = studioState.localAnalysis;
  const profile = studioState.studyProfile;
  const isInstrumental = studio.vocalMode.value === "instrumental";
  const singer = vocalistPhrase();
  const lang = studio.language.value.trim() || "English";
  const tempoTag = analysis?.tempo ? `${analysis.tempo} BPM` : null;
  const globalCues = (profile?.analyzedTags || [])
    .filter((tag) => !VOCAL_TAG_PATTERNS.instrumental.test(tag))
    .slice(0, 4);
  const fxCues = (studioState.fxFingerprint?.fxTags || []).slice(0, 5);
  const carryCues = getSelectedPreserveModes();
  const bedCues = studioState.bedLayerEnabled && Array.isArray(studioState.bedInstruments)
    ? studioState.bedInstruments
    : [];

  return {
    chunks: studioState.sections.map((section, idx) => {
      const styles = new Set();
      if (tempoTag && section.role !== "slower") styles.add(tempoTag);
      globalCues.forEach((cue) => styles.add(cue));
      fxCues.forEach((cue) => styles.add(cue));
      carryCues.forEach((cue) => styles.add(cue));
      bedCues.forEach((inst) => styles.add(inst));
      section.instruments.forEach((instrument) => styles.add(instrument));
      if (section.carryForward) styles.add(section.carryForward);

      const isSectionInstrumental = isInstrumental
        || section.role === "solo"
        || section.role === "breath"
        || section.role === "intro"
        || section.role === "outro";
      const rawLyricBody = isSectionInstrumental ? "" : section.lyrics.trim();
      const { text: lyricBody, hasEmphasis } = formatEmphasizedLyricsForEngine(rawLyricBody);
      const prevSec = idx > 0 ? studioState.sections[idx - 1] : null;
      const nextSec = idx < studioState.sections.length - 1 ? studioState.sections[idx + 1] : null;
      const hasVocal = (sec) => Boolean(
        sec
        && !isInstrumental
        && sec.role !== "solo"
        && sec.role !== "breath"
        && sec.role !== "intro"
        && sec.role !== "outro"
        && (sec.lyrics || "").trim()
      );

      if (!isSectionInstrumental) {
        styles.add(`${lang} ${singer}`);
        styles.add(vocalDirectionPhrase(section.vocalDirection || studioState.defaultVocalDirection));
        styles.add("unhurried vocal phrasing with clear natural breathing room");
        if (hasEmphasis) styles.add("louder emphatic vocal punch and belted accent on capitalized phrases");
        if (hasVocal(prevSec)) styles.add("2-second instrumental pause before vocals enter");
        if (hasVocal(nextSec)) styles.add("clean vocal tail-off with 2-second instrumental breath before next section");
      } else if (section.role === "breath") {
        styles.add("strictly instrumental");
      }
      section.positiveStyles.forEach((tag) => styles.add(tag));

      const negative = new Set(section.negativeStyles);
      if (isSectionInstrumental) {
        negative.add("vocals");
        if (section.role === "breath") {
          negative.add("singing");
          negative.add("spoken word");
        }
      }

      const text = lyricBody ? `[${section.name}]\n${lyricBody}` : (section.role === "solo" ? `{${section.name}}` : "");

      return {
        text,
        duration_ms: section.duration * 1000,
        positive_styles: [...styles].slice(0, 50),
        negative_styles: [...negative].slice(0, 50),
        context_adherence: "high",
      };
    }),
  };
}

function syncLyricsBoxFromArrangement() {
  const blocksWithLyrics = studioState.sections.filter((section) => section.lyrics.trim());
  if (!blocksWithLyrics.length) return;
  studio.lyrics.value = blocksWithLyrics
    .map((section) => `[${section.name}]\n${section.lyrics.trim()}`)
    .join("\n\n");
  scheduleLyricsLanguageDetection();
}

function syncDurationFromArrangement() {
  const total = Math.max(15, Math.min(MAX_SONG_SECONDS, totalArrangementSeconds()));
  const formatted = formatSongLength(total);
  const countText = `${studioState.sections.length} section${studioState.sections.length === 1 ? "" : "s"}`;
  studio.duration.value = String(total);
  studio.durationOutput.textContent = formatted;
  syncDurationPresets(total);
  studio.arrangementTotalTime.textContent = formatted;
  studio.arrangementCount.textContent = `${countText} · max 10:00`;
  window.updateRenderCreditsEstimate?.();
  const timelineTotal = document.querySelector("#timelineTotalLength");
  if (timelineTotal) timelineTotal.textContent = formatted;
  const renderBadge = document.querySelector("#renderLengthBadge");
  if (renderBadge) renderBadge.textContent = `${formatted} · ${countText}`;
}

function getSelectedSection() {
  return studioState.sections.find((section) => section.id === studioState.selectedSectionId) || studioState.sections[0] || null;
}

function timelineMetricAtTime(metrics, timeSec) {
  if (!Array.isArray(metrics) || !metrics.length) return null;
  const clampedTime = Math.max(0, Number(timeSec) || 0);
  return metrics.find((metric, index) => (
    clampedTime >= metric.start
    && (clampedTime < metric.end || (index === metrics.length - 1 && clampedTime <= metric.end))
  )) || null;
}

function sectionStartTime(sectionId) {
  let start = 0;
  for (const section of studioState.sections) {
    if (section.id === sectionId) return start;
    start += section.duration;
  }
  return 0;
}

function sectionRangeText(targetSection) {
  let cursor = 0;
  for (const section of studioState.sections) {
    const start = cursor;
    const end = cursor + section.duration;
    if (section.id === targetSection.id) return `${formatSongLength(start)} – ${formatSongLength(end)}`;
    cursor = end;
  }
  return "0:00 – 0:00";
}

function renderTagChips(container, tags, isNegative, onRemove) {
  container.replaceChildren(...tags.map((tag, index) => {
    const chip = document.createElement("span");
    chip.className = `style-chip${isNegative ? " is-negative" : ""}`;
    const label = document.createElement("span");
    label.textContent = tag;
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.setAttribute("aria-label", `Remove ${tag}`);
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => onRemove(index));
    chip.append(label, removeBtn);
    return chip;
  }));
}

function renderSectionInspector() {
  const section = getSelectedSection();
  if (!section) return;
  const index = studioState.sections.findIndex((item) => item.id === section.id);
  studio.inspectorRange.textContent = `${sectionRangeText(section)} · Block ${index + 1} of ${studioState.sections.length}`;
  studio.inspectorTitle.textContent = section.name;
  studio.sectionNameInput.value = section.name;
  studio.sectionRoleSelect.value = section.role;
  studio.sectionCarrySelect.value = section.carryForward;
  studio.sectionDurationInput.value = String(section.duration);
  studio.sectionDurationOutput.textContent = `${section.duration}s`;
  studio.sectionLyricsInput.value = section.lyrics;

  studio.moveSectionLeft.disabled = index <= 0;
  studio.moveSectionRight.disabled = index >= studioState.sections.length - 1;
  studio.duplicateSectionButton.disabled = studioState.sections.length >= MAX_SECTIONS || totalArrangementSeconds() + section.duration > MAX_SONG_SECONDS;
  studio.removeSectionButton.disabled = studioState.sections.length <= 1;

  studio.sectionInstrumentChips.replaceChildren(...studioState.availableInstruments.map(({ label, value }) => {
    const chip = document.createElement("button");
    chip.type = "button";
    const active = section.instruments.includes(value);
    chip.className = `instrument-chip${active ? " is-active" : ""}`;
    chip.setAttribute("aria-pressed", String(active));
    chip.textContent = label;
    chip.addEventListener("click", () => {
      if (section.instruments.includes(value)) {
        section.instruments = section.instruments.filter((item) => item !== value);
      } else {
        section.instruments.push(value);
      }
      renderArrangementSuite();
      updatePromptPreview();
    });
    return chip;
  }));

  renderTagChips(studio.sectionPositiveTags, section.positiveStyles, false, (tagIndex) => {
    section.positiveStyles.splice(tagIndex, 1);
    renderArrangementSuite();
    updatePromptPreview();
  });
  renderTagChips(studio.sectionNegativeTags, section.negativeStyles, true, (tagIndex) => {
    section.negativeStyles.splice(tagIndex, 1);
    renderArrangementSuite();
    updatePromptPreview();
  });
}

function startBlockResize(event, section, blockElement) {
  event.preventDefault();
  event.stopPropagation();
  const handle = event.currentTarget;
  handle.setPointerCapture(event.pointerId);
  const startX = event.clientX;
  const startDuration = section.duration;
  const otherSeconds = totalArrangementSeconds() - startDuration;
  const maxAllowed = Math.min(120, Math.max(3, MAX_SONG_SECONDS - otherSeconds));
  blockElement.classList.add("is-resizing");

  const onMove = (moveEvent) => {
    const pxPerSec = studioState.timelinePxPerSec || PX_PER_SECOND;
    const deltaSeconds = Math.round((moveEvent.clientX - startX) / pxPerSec);
    const nextDuration = Math.max(3, Math.min(maxAllowed, startDuration + deltaSeconds));
    if (nextDuration === section.duration) return;
    section.duration = nextDuration;
    blockElement.style.width = `${Math.max(74, Math.round(section.duration * pxPerSec))}px`;
    const durationBadge = blockElement.querySelector(".block-duration");
    if (durationBadge) durationBadge.textContent = formatSongLength(section.duration);
    syncDurationFromArrangement();
    if (studioState.selectedSectionId === section.id) {
      studio.sectionDurationInput.value = String(section.duration);
      studio.sectionDurationOutput.textContent = `${section.duration}s`;
      studio.inspectorRange.textContent = sectionRangeText(section);
    }
  };

  const onUp = () => {
    blockElement.classList.remove("is-resizing");
    handle.removeEventListener("pointermove", onMove);
    handle.removeEventListener("pointerup", onUp);
    handle.removeEventListener("pointercancel", onUp);
    renderArrangementSuite();
    updatePromptPreview();
  };

  handle.addEventListener("pointermove", onMove);
  handle.addEventListener("pointerup", onUp);
  handle.addEventListener("pointercancel", onUp);
}

function moveSectionBy(sectionId, delta) {
  const from = studioState.sections.findIndex((item) => item.id === sectionId);
  const to = from + delta;
  if (from < 0 || to < 0 || to >= studioState.sections.length) return;
  const [moved] = studioState.sections.splice(from, 1);
  studioState.sections.splice(to, 0, moved);
  renderArrangementSuite();
  updatePromptPreview();
}

function reorderSection(fromId, toId) {
  if (!fromId || !toId || fromId === toId) return;
  const fromIndex = studioState.sections.findIndex((item) => item.id === fromId);
  const toIndex = studioState.sections.findIndex((item) => item.id === toId);
  if (fromIndex < 0 || toIndex < 0) return;
  const [moved] = studioState.sections.splice(fromIndex, 1);
  studioState.sections.splice(toIndex, 0, moved);
  renderArrangementSuite();
  updatePromptPreview();
}

function insertSectionBlockAt(role = "verse", insertIndex = null) {
  if ((role === "intro" || role === "outro") && studioState.sections.some((item) => item.role === role)) {
    studioToast(`This arrangement already has an ${role} block.`);
    return;
  }
  if (studioState.sections.length >= MAX_SECTIONS) {
    studioToast("Maximum of 30 section blocks reached.");
    return;
  }
  const remaining = MAX_SONG_SECONDS - totalArrangementSeconds();
  if (remaining < 3) {
    studioToast("Song is already at the 10:00 maximum. Shorten a block to add another.");
    return;
  }
  const preset = SECTION_ROLE_PRESETS[role] || SECTION_ROLE_PRESETS.verse;
  const section = createSection(role, { duration: Math.min(preset.duration, remaining) });
  if (typeof insertIndex === "number" && Number.isFinite(insertIndex)) {
    const clampedIdx = Math.max(0, Math.min(studioState.sections.length, Math.round(insertIndex)));
    studioState.sections.splice(clampedIdx, 0, section);
  } else if (role === "intro") {
    studioState.sections.unshift(section);
  } else if (role === "breath") {
    const selIdx = studioState.sections.findIndex((item) => item.id === studioState.selectedSectionId);
    if (selIdx >= 0) {
      studioState.sections.splice(selIdx + 1, 0, section);
    } else {
      studioState.sections.push(section);
    }
  } else {
    studioState.sections.push(section);
  }
  studioState.selectedSectionId = section.id;
  syncDurationFromArrangement();
  renderArrangementSuite();
  updatePromptPreview();
  if (typeof insertIndex === "number") {
    const pos = studioState.sections.findIndex((s) => s.id === section.id) + 1;
    studioToast(`Inserted "${section.name}" at block ${pos}.`);
  }
}

function appendSectionBlock(role = "verse") {
  insertSectionBlockAt(role, null);
}

function syncAddBlockChips() {
  const hasIntro = studioState.sections.some((item) => item.role === "intro");
  const hasOutro = studioState.sections.some((item) => item.role === "outro");
  document.querySelectorAll('.add-block-chip[data-add-role="intro"]').forEach((btn) => {
    btn.hidden = hasIntro;
  });
  document.querySelectorAll('.add-block-chip[data-add-role="outro"]').forEach((btn) => {
    btn.hidden = hasOutro;
  });
}

function renderArrangementSuite() {
  syncAddBlockChips();
  window.renderBedLayerUi?.();
  if (!studioState.sections.length) return;
  let cursor = 0;
  const rulerNodes = [];
  const blockNodes = [];

  const pxPerSec = studioState.timelinePxPerSec || PX_PER_SECOND;
  studioState.sections.forEach((section) => {
    const widthPx = Math.max(74, Math.round(section.duration * pxPerSec));
    const tick = document.createElement("span");
    tick.className = "ruler-tick";
    tick.style.width = `${widthPx + 8}px`;
    tick.textContent = formatSongLength(cursor);
    rulerNodes.push(tick);
    cursor += section.duration;

    const block = document.createElement("div");
    block.className = `timeline-block${section.id === studioState.selectedSectionId ? " is-selected" : ""}`;
    block.dataset.role = section.role;
    block.dataset.sectionId = section.id;
    block.setAttribute("role", "listitem");
    block.setAttribute("tabindex", "0");
    block.draggable = true;
    block.style.width = `${widthPx}px`;

    const top = document.createElement("div");
    top.className = "block-top";
    const title = document.createElement("span");
    title.className = "block-title";
    title.textContent = section.name;
    const duration = document.createElement("span");
    duration.className = "block-duration";
    duration.textContent = formatSongLength(section.duration);
    top.append(title, duration);

    const contour = document.createElement("div");
    contour.className = "block-contour";
    contour.setAttribute("aria-hidden", "true");
    const bars = (SECTION_ROLE_PRESETS[section.role] || SECTION_ROLE_PRESETS.verse).contour;
    bars.forEach((pct) => {
      const bar = document.createElement("i");
      bar.style.height = `${pct}%`;
      contour.append(bar);
    });

    const badges = document.createElement("div");
    badges.className = "block-badges";
    if (section.lyrics.trim()) {
      const lyricBadge = document.createElement("span");
      lyricBadge.className = "block-badge is-lyrics";
      lyricBadge.textContent = "Lyrics";
      badges.append(lyricBadge);
    }
    const carryBadge = document.createElement("span");
    carryBadge.className = "block-badge";
    carryBadge.textContent = CARRY_SHORT_LABELS[section.carryForward] || "Character";
    badges.append(carryBadge);
    if (section.instruments.length) {
      const instBadge = document.createElement("span");
      instBadge.className = "block-badge";
      instBadge.textContent = `${section.instruments.length} inst`;
      badges.append(instBadge);
    }

    const resizeHandle = document.createElement("div");
    resizeHandle.className = "block-resize-handle";
    resizeHandle.title = "Drag to resize block length";
    resizeHandle.addEventListener("pointerdown", (event) => startBlockResize(event, section, block));

    block.addEventListener("click", () => {
      const startSec = sectionStartTime(section.id);
      studioState.selectedSectionId = section.id;
      renderArrangementSuite();
      window.seekTimelineToSec?.(startSec);
    });
    block.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const startSec = sectionStartTime(section.id);
        studioState.selectedSectionId = section.id;
        renderArrangementSuite();
        window.seekTimelineToSec?.(startSec);
      }
    });
    block.addEventListener("dragstart", (event) => {
      if (event.target.closest(".block-resize-handle")) {
        event.preventDefault();
        return;
      }
      studioState.dragSectionId = section.id;
      studioState.dragSectionName = section.name || "block";
      studioState.dragOutsideTimeline = false;
      studioState.dragDroppedOnTimeline = false;
      block.classList.add("is-dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", section.id);
    });
    block.addEventListener("dragover", (event) => {
      event.preventDefault();
      if (studioState.dragAddRole) {
        if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
        const rect = block.getBoundingClientRect();
        const before = event.clientX < rect.left + rect.width / 2;
        block.classList.toggle("is-insert-before", before);
        block.classList.toggle("is-insert-after", !before);
        block.classList.remove("is-drop-target");
      } else {
        block.classList.add("is-drop-target");
      }
    });
    block.addEventListener("dragleave", () => {
      block.classList.remove("is-drop-target", "is-insert-before", "is-insert-after");
    });
    block.addEventListener("drop", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const rawData = event.dataTransfer?.getData("text/plain") || "";
      const addRole = studioState.dragAddRole || (rawData.startsWith("add:") ? rawData.slice(4) : "");
      const rect = block.getBoundingClientRect();
      const before = event.clientX < rect.left + rect.width / 2;
      block.classList.remove("is-drop-target", "is-insert-before", "is-insert-after");
      if (addRole) {
        studioState.dragAddRole = null;
        const targetIdx = studioState.sections.findIndex((item) => item.id === section.id);
        insertSectionBlockAt(addRole, targetIdx >= 0 ? (before ? targetIdx : targetIdx + 1) : studioState.sections.length);
        return;
      }
      studioState.dragDroppedOnTimeline = true;
      studioState.dragOutsideTimeline = false;
      window.clearTimelineDragTrashUi?.();
      reorderSection(studioState.dragSectionId || rawData, section.id);
    });
    block.addEventListener("dragend", () => {
      const draggedId = studioState.dragSectionId;
      const shouldDelete = Boolean(
        draggedId
        && studioState.dragOutsideTimeline
        && !studioState.dragDroppedOnTimeline
        && studioState.sections.length > 1
      );
      studioState.dragSectionId = null;
      studioState.dragOutsideTimeline = false;
      studioState.dragDroppedOnTimeline = false;
      block.classList.remove("is-dragging", "is-drag-delete-armed");
      window.clearTimelineDragTrashUi?.();
      if (shouldDelete) {
        removeSectionById(draggedId);
      }
    });

    block.append(top, contour, badges, resizeHandle);
    blockNodes.push(block);
  });

  const endTick = document.createElement("span");
  endTick.className = "ruler-tick";
  endTick.textContent = formatSongLength(cursor);
  rulerNodes.push(endTick);

  const appendBtn = document.createElement("button");
  appendBtn.type = "button";
  appendBtn.className = "timeline-append-button";
  appendBtn.title = "Add section block";
  appendBtn.setAttribute("aria-label", "Add section block");
  appendBtn.textContent = "+";
  appendBtn.addEventListener("click", () => appendSectionBlock("verse"));
  appendBtn.addEventListener("dragover", (event) => {
    if (!studioState.dragAddRole) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    appendBtn.classList.add("is-drop-target");
  });
  appendBtn.addEventListener("dragleave", () => appendBtn.classList.remove("is-drop-target"));
  appendBtn.addEventListener("drop", (event) => {
    const rawData = event.dataTransfer?.getData("text/plain") || "";
    const addRole = studioState.dragAddRole || (rawData.startsWith("add:") ? rawData.slice(4) : "");
    appendBtn.classList.remove("is-drop-target");
    if (!addRole) return;
    event.preventDefault();
    event.stopPropagation();
    studioState.dragAddRole = null;
    insertSectionBlockAt(addRole, studioState.sections.length);
  });
  blockNodes.push(appendBtn);

  studio.timelineRuler.replaceChildren(...rulerNodes);
  studio.timelineTrack.replaceChildren(...blockNodes);
  const emptyHint = document.querySelector("#instrumentEmptyHint");
  if (emptyHint) emptyHint.hidden = studioState.availableInstruments.length > 0;
  renderSectionInspector();
  window.syncTimelinePlayheadUi?.();
}

async function draftPlanWithEleven() {
  if (!studioState.aiAvailable) {
    studioToast("Add ELEVENLABS_API_KEY to .env and restart the server to draft a plan with ElevenLabs.");
    return;
  }
  const original = studio.draftPlanButton.textContent;
  studio.draftPlanButton.disabled = true;
  studio.draftPlanButton.classList.add("is-loading");
  studio.draftPlanButton.textContent = "Drafting plan…";
  setBusyProgressCard(studio.composeProgressCard, {
    active: true,
    title: "Drafting arrangement with ElevenLabs…",
    detail: "Building section blocks, dynamics, and lyrics from your study profile…",
  });
  try {
    const targetLang = studio.language.value || "English";
    const isVocalDraft = studio.vocalMode.value !== "instrumental";
    const langSwitchRedraft = isVocalDraft && Boolean(
      studioState.lyricsDraftedLanguage && studioState.lyricsDraftedLanguage !== targetLang
    );
    const basePrompt = buildCompositionPrompt();
    const draftPrompt = isVocalDraft
      ? `${basePrompt} IMPORTANT: Write complete, singable ${targetLang} lyrics (2-4 lines per verse and chorus) in ${targetLang}; do not leave lyric sections empty.`
      : basePrompt;
    const response = await fetch("/api/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: draftPrompt,
        durationMs: totalArrangementSeconds() * 1000,
        sourceCompositionPlan: langSwitchRedraft ? null : studioState.compositionPlan,
        ignoreSourcePlan: langSwitchRedraft,
        language: targetLang,
        vocalMode: studio.vocalMode.value,
        theme: (studio.theme?.value || "").trim(),
        existingLyrics: (studio.lyrics?.value || "").trim(),
      }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `Plan returned ${response.status}`);
    if (importPlanToArrangement(payload.compositionPlan)) {
      if (payload.lyrics && studio.vocalMode.value !== "instrumental") {
        studio.lyrics.value = payload.lyrics;
        studio.lyricsField.hidden = false;
        recordLyricsLanguage("");
        scheduleLyricsLanguageDetection();
      }
      updatePromptPreview();
      studioToast("ElevenLabs drafted the timeline blocks. Drag, resize, or edit any section before rendering.");
    } else {
      studioToast("ElevenLabs returned an empty arrangement plan.");
    }
  } catch (error) {
    studioToast(`Could not draft arrangement plan: ${error.message}`);
  } finally {
    studio.draftPlanButton.disabled = false;
    studio.draftPlanButton.classList.remove("is-loading");
    studio.draftPlanButton.textContent = original;
    setBusyProgressCard(studio.composeProgressCard, { active: false });
  }
}

function updatePromptPreview() {
  const seconds = totalArrangementSeconds() || Number(studio.duration.value);
  studio.durationOutput.textContent = formatSongLength(seconds);
  syncDurationPresets(seconds);

  const voiceMode = studio.vocalMode.value;
  const isInstrumental = voiceMode === "instrumental";
  const lang = studio.language.value || "English";
  const lyricsLang = studioState.lyricsDraftedLanguage;
  studio.vocalistGender.disabled = isInstrumental;
  studio.language.disabled = isInstrumental;
  document.querySelectorAll(".scene-vocal-direction .vocal-pill").forEach((button) => {
    button.disabled = isInstrumental;
  });
  studio.lyricsField.hidden = isInstrumental;
  if (voiceMode === "provided") {
    studio.lyricsModeBadge.textContent = lyricsLang ? `Your lyrics · ${lyricsLang}` : "Your lyrics";
    studio.lyrics.placeholder = `Write ${lang} verses and chorus here…`;
    studio.lyricsNote.textContent = `These exact ${lang} lyrics are included in the composition brief.`;
    if (studio.redraftLyricsLanguageButton) studio.redraftLyricsLanguageButton.hidden = true;
  } else if (voiceMode === "generated") {
    const hasLyrics = Boolean(studio.lyrics.value.trim());
    const langChanged = hasLyrics && lyricsLang && lyricsLang !== lang;
    studio.lyricsModeBadge.textContent = hasLyrics && lyricsLang
      ? `Lyrics in ${lyricsLang}`
      : "Generated from theme";
    studio.lyrics.placeholder = `Click “Draft in ${lang} →” (or “Draft with ElevenLabs” below) to preview ${lang} lyrics, or render directly.`;
    studio.lyricsNote.textContent = langChanged
      ? `These lyrics are in ${lyricsLang}. Redraft in ${lang} to match your selected language.`
      : hasLyrics
        ? `Edit these lyrics directly or redraft in ${lang}.`
        : `Changing Language updates the composition brief. Click “Draft in ${lang} →” (or “Draft with ElevenLabs” below) to write ${lang} lyrics now, or render directly.`;
    if (studio.redraftLyricsLanguageButton) {
      if (!studio.redraftLyricsLanguageButton.classList.contains("is-loading")) {
        studio.redraftLyricsLanguageButton.textContent = hasLyrics ? `Redraft in ${lang} →` : `Draft in ${lang} →`;
      }
      studio.redraftLyricsLanguageButton.hidden = false;
    }
  }

  studio.prompt.textContent = buildCompositionPrompt();
  updateRendererInterface();
}

const RENDERER_META = {
  elevenlabs: { name: "Eleven Music v2.5", cta: "Create with Eleven Music", busy: "Composing with Eleven Music…", status: "Eleven Music v2.5 is ready. This render can use account credits." },
  local: { name: "Rynell Local", cta: "Render local WAV", busy: "Rendering local WAV…", status: "Rynell Local renders privately in this browser with no credits." },
  mureka: { name: "Mureka", cta: "Create with Mureka", busy: "Composing with Mureka…", status: "Mureka is ready using your configured API key." },
  lyria: { name: "Google Lyria 3.5", cta: "Create with Google Lyria", busy: "Composing with Google Lyria 3.5…", status: "Google Lyria 3.5 is ready via Cloudflare Workers AI (or your Gemini key)." },
  treblo: { name: "Treblo", cta: "Create with Treblo", busy: "Composing with Treblo…", status: "Treblo is ready using your configured API key." },
  minimax: { name: "MiniMax Music 2.6", cta: "Create with MiniMax 2.6", busy: "Composing with MiniMax Music 2.6…", status: "MiniMax Music 2.6 is ready via Cloudflare Workers AI (no extra key needed)." },
};

const PROVIDER_KEYS_STORAGE = "rynell.providerKeys";
function loadProviderKeys() {
  try { return JSON.parse(window.localStorage.getItem(PROVIDER_KEYS_STORAGE) || "{}") || {}; }
  catch { return {}; }
}
function saveProviderKeys(map) {
  try { window.localStorage.setItem(PROVIDER_KEYS_STORAGE, JSON.stringify(map)); } catch {}
}
function getProviderKey(provider) {
  const keys = loadProviderKeys();
  return String(keys[`${provider}_key`] || "").trim();
}
function getProviderEndpoint(provider) {
  const keys = loadProviderKeys();
  return String(keys[`${provider}_url`] || "").trim();
}
function isProviderReady(provider) {
  if (provider === "local") return true;
  if (getProviderKey(provider)) return true;
  if (provider === "minimax") return Boolean(studioState.workersAiAvailable || studioState.serverProviders?.minimax);
  if (provider === "lyria") return Boolean(studioState.workersAiAvailable || studioState.serverProviders?.lyria);
  if (provider === "elevenlabs") return Boolean(studioState.aiAvailable || studioState.serverProviders?.elevenlabs);
  return Boolean(studioState.serverProviders?.[provider]);
}

function setGenerationState(state, message) {
  const isBusy = state === "busy";
  studio.generationLight.classList.toggle("is-ready", state === "ready");
  studio.generationLight.classList.toggle("is-busy", isBusy);
  studio.generationStatus.textContent = message;
  studio.generate.disabled = isBusy;
  studio.generate.classList.toggle("is-loading", isBusy);
  if (isBusy) {
    const renderer = selectedRenderer();
    const meta = RENDERER_META[renderer] || RENDERER_META.elevenlabs;
    setBusyProgressCard(studio.composeProgressCard, {
      active: true,
      title: meta.busy,
      detail: message,
    });
  } else {
    setBusyProgressCard(studio.composeProgressCard, { active: false });
  }
}

function selectedRenderer() {
  return studio.renderers.find((input) => input.checked)?.value || studioState.settings.defaultRenderer || "elevenlabs";
}

function applyRendererSelection(rendererId) {
  const target = RENDERER_META[rendererId] ? rendererId : "elevenlabs";
  studio.renderers.forEach((input) => {
    input.checked = input.value === target;
  });
  updateRendererInterface();
}

function canCurrentUserRenderMusic() {
  if (!studioState.authEnabled) return true;
  return Boolean(studioState.currentUser && studioState.currentUser.role === "admin");
}

function updateRendererInterface() {
  const renderer = selectedRenderer();
  const meta = RENDERER_META[renderer] || RENDERER_META.elevenlabs;
  if (studioState.authEnabled && !canCurrentUserRenderMusic()) {
    const isSignedIn = Boolean(studioState.currentUser);
    studio.generate.innerHTML = isSignedIn
      ? 'Admin only · Render locked'
      : 'Sign in as Admin to render <span aria-hidden="true">→</span>';
    setGenerationState(
      "idle",
      isSignedIn
        ? `Signed in as ${studioState.currentUser.name} (Member) — only the admin account can render music.`
        : "Sign in with your admin account (top right) to render music.",
    );
    studio.generate.disabled = isSignedIn;
    return;
  }
  if (renderer === "local") {
    studio.generate.innerHTML = `${meta.cta} <span aria-hidden="true">↗</span>`;
    const vocalNote = studio.vocalMode.value === "instrumental"
      ? ""
      : " Lyrics remain in the brief, but this renderer produces an instrumental sketch.";
    setGenerationState("ready", `${meta.status}${vocalNote}`);
  } else {
    const ready = isProviderReady(renderer);
    studio.generate.innerHTML = `${meta.cta} <span aria-hidden="true">↗</span>`;
    setGenerationState(
      ready ? "ready" : "idle",
      ready
        ? meta.status
        : `Add your ${meta.name} API key in Settings → Audio Renderers & Provider Keys to render with ${meta.name}.`,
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
  window.markTimelineRealTrackBaseline?.();
  studio.generatedTake.scrollIntoView({ behavior: "smooth", block: "center" });
}

async function uploadMediaBlob(blob, filename) {
  if (!studioState.dbAvailable || !blob) return null;
  const response = await fetch("/api/media", {
    method: "POST",
    headers: {
      "Content-Type": blob.type || "application/octet-stream",
      "X-Filename": encodeURIComponent(filename || "audio.bin"),
    },
    body: blob,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || `Media upload returned ${response.status}`);
  return payload;
}

async function refreshSavedLibrary() {
  if (!studioState.dbAvailable) return;
  try {
    const response = await fetch("/api/library");
    if (!response.ok) return;
    const payload = await response.json();
    studioState.savedLibraryTracks = Array.isArray(payload.tracks) ? payload.tracks : [];
    renderSavedLibrary();
    if (typeof window.refreshCaptureHistoryView === "function") {
      window.refreshCaptureHistoryView();
    }
  } catch {
    // Keep existing UI state if offline.
  }
}

function ensurePlayingBars(row) {
  if (!row || row.querySelector(".playing-bars")) return;
  const bars = document.createElement("span");
  bars.className = "playing-bars";
  bars.setAttribute("aria-hidden", "true");
  bars.innerHTML = "<i></i><i></i><i></i><i></i>";
  const number = row.querySelector(".track-number");
  if (number) number.after(bars);
  else row.prepend(bars);
}

function libraryTrackRows() {
  return [...document.querySelectorAll("#sourceLibrary .track-row[data-src]")];
}

const ICON_PLAY_SVG = '<svg class="icon-play" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M4.2 2.75c0-.72.78-1.17 1.4-.81l8.15 4.76a.93.93 0 0 1 0 1.6l-8.15 4.76c-.62.36-1.4-.09-1.4-.81V2.75Z"/></svg>';
const ICON_PAUSE_SVG = '<svg class="icon-pause" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><rect x="3.4" y="2.5" width="3.2" height="11" rx="1.1"/><rect x="9.4" y="2.5" width="3.2" height="11" rx="1.1"/></svg>';

function updateLibraryRowButton(row, isPlaying) {
  const glyph = row?.querySelector(".play-glyph");
  const label = row?.querySelector(".play-label");
  if (glyph) glyph.innerHTML = isPlaying ? ICON_PAUSE_SVG : ICON_PLAY_SVG;
  if (label) label.textContent = isPlaying ? "Pause" : "Play";
}

function getDeckPlayers() {
  const deckA = studio.libraryMasterPlayer;
  const deckB = studio.libraryCrossfadePlayer;
  if (studioState.activeDeckSlot === "b" && deckB) {
    return { active: deckB, standby: deckA };
  }
  return { active: deckA, standby: deckB };
}

function formatDeckClock(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const whole = Math.floor(sec);
  const mins = Math.floor(whole / 60);
  const rem = whole % 60;
  return `${mins}:${String(rem).padStart(2, "0")}`;
}

function syncMobileDeckControls() {
  const { active: player } = getDeckPlayers();
  const isPlaying = Boolean(player && !player.paused && !player.ended);
  if (studio.deckMobilePlayButton) {
    studio.deckMobilePlayButton.innerHTML = isPlaying ? ICON_PAUSE_SVG : ICON_PLAY_SVG;
    studio.deckMobilePlayButton.classList.toggle("is-playing", isPlaying);
    studio.deckMobilePlayButton.setAttribute("aria-pressed", String(isPlaying));
    studio.deckMobilePlayButton.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
  }
  const cur = player && Number.isFinite(player.currentTime) ? player.currentTime : 0;
  const dur = player && Number.isFinite(player.duration) && player.duration > 0 ? player.duration : 0;
  const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
  if (studio.deckMobileTimeCurrent) studio.deckMobileTimeCurrent.textContent = formatDeckClock(cur);
  if (studio.deckMobileTimeTotal) studio.deckMobileTimeTotal.textContent = formatDeckClock(dur);
  if (studio.deckMobileSeek && document.activeElement !== studio.deckMobileSeek) {
    studio.deckMobileSeek.value = String(Math.round(pct * 10));
    studio.deckMobileSeek.style.setProperty("--seek-pct", `${pct.toFixed(1)}%`);
  }
}

function syncActiveLibraryVisuals() {
  const { active: player } = getDeckPlayers();
  const isPlaying = Boolean(player && !player.paused && !player.ended && studioState.activeLibraryRow);
  const rows = libraryTrackRows();
  rows.forEach((row) => {
    const active = row === studioState.activeLibraryRow;
    row.classList.toggle("is-playing", active && isPlaying);
    updateLibraryRowButton(row, active && isPlaying);
    if (!active) {
      const fill = row.querySelector(".track-progress-fill");
      if (fill) fill.style.width = "0%";
      const bar = row.querySelector(".track-progress");
      if (bar) bar.setAttribute("aria-valuenow", "0");
    }
  });

  if (studioState.activeLibraryRow) {
    const index = rows.indexOf(studioState.activeLibraryRow);
    const title = studioState.activeLibraryRow.querySelector(".track-title strong")?.textContent || "Playing track";
    const thumb = studioState.activeLibraryRow.querySelector(".track-thumb")?.getAttribute("src");
    studio.deckTitle.textContent = title;
    const outputSuffix = studioState.selectedOutputLabel ? ` · ${studioState.selectedOutputLabel}` : "";
    studio.deckCounter.textContent = `${isPlaying ? "Playing" : "Paused"} · ${String(index + 1).padStart(2, "0")} / ${String(rows.length).padStart(2, "0")}${outputSuffix}`;
    if (thumb && studio.deckThumb) studio.deckThumb.src = thumb;
    if (typeof window.syncNowPlayingStageMeta === "function") {
      window.syncNowPlayingStageMeta();
    }
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: "Rynell Library",
        artwork: thumb ? [{ src: new URL(thumb, window.location.href).href, sizes: "256x256", type: "image/jpeg" }] : [],
      });
      navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";
    }
  }
  syncMobileDeckControls();
}

function crossfadeCurveExponent() {
  const curve = studioState.settings.crossfadeCurve;
  if (curve === "tight") return 1.35;
  if (curve === "equal") return 1.0;
  return 0.62;
}

async function syncPlaybackWakeLock() {
  if (!("wakeLock" in navigator) || typeof navigator.wakeLock?.request !== "function") return;
  const { active } = getDeckPlayers();
  const shouldHold = Boolean(studioState.settings.keepAwake && studioState.libraryLoop && active && !active.paused && !active.ended);
  if (shouldHold) {
    if (studioState.wakeLockSentinel) return;
    try {
      const sentinel = await navigator.wakeLock.request("screen");
      studioState.wakeLockSentinel = sentinel;
      sentinel.addEventListener("release", () => {
        if (studioState.wakeLockSentinel === sentinel) {
          studioState.wakeLockSentinel = null;
        }
      });
    } catch {
      // Ignore if tab is hidden or browser denies wake lock.
    }
  } else if (studioState.wakeLockSentinel) {
    const sentinel = studioState.wakeLockSentinel;
    studioState.wakeLockSentinel = null;
    sentinel.release().catch(() => {});
  }
}

function cancelDeckFade() {
  if (studioState.deckFadeTimer) {
    window.clearInterval(studioState.deckFadeTimer);
    studioState.deckFadeTimer = null;
  }
}

function fadeDeckVolume(targetPlayer, fromVol, toVol, durationMs) {
  const player = targetPlayer || getDeckPlayers().active;
  if (!player) return Promise.resolve();
  cancelDeckFade();
  const start = Date.now();
  return new Promise((resolve) => {
    const step = () => {
      const progress = Math.min(1, (Date.now() - start) / Math.max(1, durationMs));
      // Smooth sine ease-in-out dissolve curve (uses wall-clock interval so background tabs never stall)
      const eased = 0.5 - 0.5 * Math.cos(progress * Math.PI);
      player.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * eased));
      if (progress >= 1) {
        cancelDeckFade();
        resolve();
      }
    };
    step();
    studioState.deckFadeTimer = window.setInterval(step, 40);
  });
}

function crossfadeDeckVolumes(outPlayer, inPlayer, durationMs) {
  if (!outPlayer || !inPlayer) return Promise.resolve();
  cancelDeckFade();
  const outStart = outPlayer.volume;
  const targetVol = studioState.deckBaseVolume;
  const start = Date.now();
  return new Promise((resolve) => {
    const step = () => {
      const progress = Math.min(1, (Date.now() - start) / Math.max(1, durationMs));
      const angle = progress * (Math.PI / 2);
      const exp = crossfadeCurveExponent();
      const outGain = Math.pow(Math.cos(angle), exp);
      const inGain = Math.pow(Math.sin(angle), exp);
      outPlayer.volume = Math.max(0, Math.min(1, outStart * outGain));
      inPlayer.volume = Math.max(0, Math.min(1, targetVol * inGain));
      if (progress >= 1) {
        cancelDeckFade();
        resolve();
      }
    };
    step();
    studioState.deckFadeTimer = window.setInterval(step, 40);
  });
}

function nextLibraryRowAfter(currentRow, delta = 1) {
  const rows = libraryTrackRows().filter((r) => !r.hidden);
  if (!rows.length) return null;

  if (studioState.settings.shuffle && delta > 0) {
    if (currentRow) studioState.shuffleHistory.add(trackKeyForRow(currentRow));
    let unplayed = rows.filter((r) => r !== currentRow && !studioState.shuffleHistory.has(trackKeyForRow(r)));
    if (!unplayed.length) {
      if (!studioState.libraryLoop) return null;
      studioState.shuffleHistory.clear();
      if (currentRow) studioState.shuffleHistory.add(trackKeyForRow(currentRow));
      unplayed = rows.filter((r) => r !== currentRow);
      if (!unplayed.length) return rows[0];
    }
    return unplayed[Math.floor(Math.random() * unplayed.length)];
  }

  const currentIndex = rows.indexOf(currentRow);
  if (currentIndex < 0) return rows[0];
  const rawNext = currentIndex + delta;
  if (rawNext >= 0 && rawNext < rows.length) return rows[rawNext];
  if (studioState.libraryLoop) {
    return rows[(rawNext + rows.length) % rows.length];
  }
  return null;
}

const deckEqChains = new WeakMap();
const EQ_PRESETS = {
  flat: { low: 0, mid: 0, high: 0 },
  warm: { low: 3.5, mid: -0.5, high: -1.5 },
  latenight: { low: -6, mid: 1, high: -1 },
  acoustic: { low: 0.5, mid: 2.5, high: 3 },
};

const IS_SAFARI_WEBKIT = /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent || "");

function ensureDeckAudioAudible(player) {
  if (!player) return;
  player.muted = false;
  if (!Number.isFinite(studioState.deckBaseVolume) || studioState.deckBaseVolume < 0.05) {
    studioState.deckBaseVolume = 1;
  }
  const chain = deckEqChains.get(player);
  if (chain?.ctx && chain.ctx.state === "suspended") {
    chain.ctx.resume().catch(() => {});
  }
}

function applyStudioEq() {
  const { active } = getDeckPlayers();
  const preset = EQ_PRESETS[studioState.settings.eqPreset] || EQ_PRESETS.flat;
  const wantProcessing = studioState.settings.eqPreset !== "flat" || studioState.settings.normalizeAudio;
  const decks = [studio.libraryMasterPlayer, studio.libraryCrossfadePlayer].filter(Boolean);

  // Safari/WebKit silently drops audio when createMediaElementSource is bound before a gesture
  // or on cross-origin/AirPlay streams. Keep Safari on native <audio> output for 100% reliable sound.
  if (IS_SAFARI_WEBKIT) return;

  for (const el of decks) {
    let chain = deckEqChains.get(el);
    if (!chain) {
      if (!wantProcessing || isDeckAirPlayActive(el)) continue;
      try {
        const ctx = getAudioContext();
        const source = ctx.createMediaElementSource(el);
        const low = ctx.createBiquadFilter();
        low.type = "lowshelf";
        low.frequency.value = 110;
        const mid = ctx.createBiquadFilter();
        mid.type = "peaking";
        mid.frequency.value = 1400;
        mid.Q.value = 1.0;
        const high = ctx.createBiquadFilter();
        high.type = "highshelf";
        high.frequency.value = 6500;
        const comp = ctx.createDynamicsCompressor();
        comp.attack.value = 0.015;
        comp.release.value = 0.25;
        source.connect(low);
        low.connect(mid);
        mid.connect(high);
        high.connect(comp);
        comp.connect(ctx.destination);
        chain = { ctx, low, mid, high, comp };
        deckEqChains.set(el, chain);
      } catch {
        continue;
      }
    }
    const now = chain.ctx.currentTime;
    chain.low.gain.setTargetAtTime(preset.low, now, 0.04);
    chain.mid.gain.setTargetAtTime(preset.mid, now, 0.04);
    chain.high.gain.setTargetAtTime(preset.high, now, 0.04);
    if (studioState.settings.normalizeAudio) {
      chain.comp.threshold.setTargetAtTime(-20, now, 0.04);
      chain.comp.knee.setTargetAtTime(18, now, 0.04);
      chain.comp.ratio.setTargetAtTime(4, now, 0.04);
    } else {
      chain.comp.threshold.setTargetAtTime(0, now, 0.04);
      chain.comp.knee.setTargetAtTime(0, now, 0.04);
      chain.comp.ratio.setTargetAtTime(1, now, 0.04);
    }
  }
  if (wantProcessing && active && deckEqChains.has(active)) {
    const chain = deckEqChains.get(active);
    if (chain.ctx.state === "suspended") chain.ctx.resume().catch(() => {});
  }
}

const decodedTrackCache = new Map();
const decodingInFlight = new Map();

function fetchUrlForDecode(src) {
  if (!src) return "";
  if (src.startsWith("/") || src.startsWith("blob:") || src.startsWith(window.location.origin)) {
    return src;
  }
  return `/api/proxy-audio?url=${encodeURIComponent(src)}`;
}

async function decodeLibraryTrack(src) {
  if (!src) return null;
  if (decodedTrackCache.has(src)) {
    const cached = decodedTrackCache.get(src);
    decodedTrackCache.delete(src);
    decodedTrackCache.set(src, cached);
    return cached;
  }
  if (decodingInFlight.has(src)) return decodingInFlight.get(src);

  const task = (async () => {
    try {
      const res = await fetch(fetchUrlForDecode(src));
      if (!res.ok) return null;
      const arrayBuffer = await res.arrayBuffer();
      const ctx = getAudioContext();
      const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
      decodedTrackCache.set(src, decoded);
      while (decodedTrackCache.size > 4) {
        const oldestKey = decodedTrackCache.keys().next().value;
        decodedTrackCache.delete(oldestKey);
      }
      return decoded;
    } catch {
      return null;
    } finally {
      decodingInFlight.delete(src);
    }
  })();

  decodingInFlight.set(src, task);
  return task;
}

function isDeckAirPlayActive(player) {
  return Boolean(player && player.webkitCurrentPlaybackTargetIsWireless);
}

async function playLibraryRow(row, { restart = false, auto = false } = {}) {
  const { active: currentPlayer, standby: standbyPlayer } = getDeckPlayers();
  if (!currentPlayer || !row?.dataset.src) return;
  const src = row.dataset.src;
  const prevRow = studioState.activeLibraryRow;
  const sameRow = prevRow === row;
  const mode = studioState.libraryTransition;
  const airplayLocked = isDeckAirPlayActive(currentPlayer);

  if (sameRow && !restart) {
    cancelDeckFade();
    studioState.deckDissolving = false;
    if (studio.deckThumb) studio.deckThumb.classList.remove("is-dissolving");
    if (standbyPlayer && !standbyPlayer.paused) standbyPlayer.pause();
    ensureDeckAudioAudible(currentPlayer);
    currentPlayer.volume = studioState.deckBaseVolume;
    if (currentPlayer.paused) {
      await currentPlayer.play().catch(() => {});
    } else {
      currentPlayer.pause();
    }
    syncActiveLibraryVisuals();
    return;
  }

  const transitionId = ++studioState.deckTransitionId;
  const wasPlaying = !currentPlayer.paused && !currentPlayer.ended && Boolean(prevRow);
  studioState.deckDissolving = true;
  if (studio.deckThumb) studio.deckThumb.classList.add("is-dissolving");

  // True overlapping equal-power Crossfade on two real HTTP <audio> elements (no blob: URLs so Apple TV AirPlay is never blocked).
  // Skipped only while in-page Safari AirPlay is active on a single element so AirPlay stays connected.
  if (mode === "crossfade" && wasPlaying && standbyPlayer && !airplayLocked) {
    const outgoing = currentPlayer;
    const incoming = standbyPlayer;

    if (!incoming.paused) incoming.pause();
    incoming.preload = "auto";
    if (incoming.getAttribute("src") !== src) {
      incoming.src = src;
    }
    if (studioState.selectedOutputSinkId && typeof incoming.setSinkId === "function" && incoming.sinkId !== studioState.selectedOutputSinkId) {
      await incoming.setSinkId(studioState.selectedOutputSinkId).catch(() => {});
      if (transitionId !== studioState.deckTransitionId) return;
    }
    incoming.currentTime = 0;
    ensureDeckAudioAudible(incoming);
    incoming.volume = 0;

    await incoming.play().catch(() => {});
    if (transitionId !== studioState.deckTransitionId) return;

    studioState.activeLibraryRow = row;
    studioState.activeDeckSlot = incoming === studio.libraryCrossfadePlayer ? "b" : "a";
    outgoing.hidden = true;
    incoming.hidden = false;
    row.scrollIntoView({ behavior: "smooth", block: "nearest" });
    syncActiveLibraryVisuals();
    if (studio.deckThumb) studio.deckThumb.classList.remove("is-dissolving");

    const targetOverlapMs = Math.max(2000, studioState.settings.crossfadeSec * 1000);
    const manualOverlapMs = Math.max(2000, Math.min(targetOverlapMs * 0.5, 8000));
    const remainingMs = Number.isFinite(outgoing.duration) && outgoing.duration > 0
      ? Math.max(1500, (outgoing.duration - outgoing.currentTime) * 960)
      : targetOverlapMs;
    const crossfadeMs = auto ? Math.min(targetOverlapMs, remainingMs) : manualOverlapMs;
    await crossfadeDeckVolumes(outgoing, incoming, crossfadeMs);
    if (transitionId !== studioState.deckTransitionId) return;

    outgoing.pause();
    outgoing.currentTime = 0;
    outgoing.volume = studioState.deckBaseVolume;
    studioState.deckDissolving = false;
    decodeLibraryTrack(src);
    return;
  }

  // Single-deck real HTTP playback (Dissolve, or AirPlay-locked track change so Apple TV AirPlay stays 100% connected)
  if (standbyPlayer && !standbyPlayer.paused) {
    standbyPlayer.pause();
    standbyPlayer.currentTime = 0;
  }
  const dissolveMs = Math.max(500, studioState.settings.dissolveSec * 1000);
  if (!airplayLocked && wasPlaying && currentPlayer.volume > 0.05) {
    await fadeDeckVolume(currentPlayer, currentPlayer.volume, 0.02, Math.round(dissolveMs * 0.45));
    if (transitionId !== studioState.deckTransitionId) return;
  }

  studioState.activeLibraryRow = row;
  if (currentPlayer.getAttribute("src") !== src) {
    currentPlayer.src = src;
  }
  if (studioState.selectedOutputSinkId && typeof currentPlayer.setSinkId === "function" && currentPlayer.sinkId !== studioState.selectedOutputSinkId) {
    await currentPlayer.setSinkId(studioState.selectedOutputSinkId).catch(() => {});
    if (transitionId !== studioState.deckTransitionId) return;
  }
  currentPlayer.currentTime = 0;
  row.scrollIntoView({ behavior: "smooth", block: "nearest" });
  ensureDeckAudioAudible(currentPlayer);
  currentPlayer.volume = (!airplayLocked && wasPlaying) ? 0.02 : studioState.deckBaseVolume;

  await currentPlayer.play().catch(() => {});
  if (transitionId !== studioState.deckTransitionId) return;
  syncActiveLibraryVisuals();
  if (studio.deckThumb) studio.deckThumb.classList.remove("is-dissolving");

  if (!airplayLocked && wasPlaying) {
    await fadeDeckVolume(currentPlayer, 0.02, studioState.deckBaseVolume, Math.round(dissolveMs * 0.65));
    if (transitionId !== studioState.deckTransitionId) return;
  }
  studioState.deckDissolving = false;
  decodeLibraryTrack(src);
}

function stepLibraryTrack(delta) {
  const nextRow = nextLibraryRowAfter(studioState.activeLibraryRow, delta);
  if (!nextRow) return;
  playLibraryRow(nextRow, { restart: true });
}

function loadLikedTracks() {
  try {
    const raw = JSON.parse(window.localStorage.getItem("rynell.likedTracks") || "[]");
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

const likedTracks = loadLikedTracks();

function saveLikedTracks() {
  try {
    window.localStorage.setItem("rynell.likedTracks", JSON.stringify([...likedTracks]));
  } catch {
    // Ignore storage restrictions.
  }
}

function trackKeyForRow(row) {
  return row.dataset.file || row.dataset.remoteUrl || row.dataset.src || "";
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeSearchText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightSearchMatch(text, tokens) {
  const safe = String(text || "");
  if (!tokens.length) return escapeHtml(safe);
  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join("|")})`, "ig");
  return escapeHtml(safe).replace(pattern, "<mark>$1</mark>");
}

let activeSearchSuggestionIdx = -1;
let currentSearchMatches = [];

function hideLibrarySearchSuggestions() {
  const box = document.querySelector("#librarySearchSuggestions");
  const input = document.querySelector("#librarySearchInput");
  if (box) box.hidden = true;
  if (input) input.setAttribute("aria-expanded", "false");
  activeSearchSuggestionIdx = -1;
}

function renderLibrarySearchSuggestions(query, tokens, matches) {
  const box = document.querySelector("#librarySearchSuggestions");
  const input = document.querySelector("#librarySearchInput");
  if (!box || !input) return;
  currentSearchMatches = matches;
  activeSearchSuggestionIdx = -1;
  if (!query || document.activeElement !== input) {
    box.hidden = true;
    input.setAttribute("aria-expanded", "false");
    return;
  }
  if (!matches.length) {
    box.innerHTML = `<div class="library-search-empty-row">No tracks match "${escapeHtml(query)}"</div>`;
    box.hidden = false;
    input.setAttribute("aria-expanded", "true");
    return;
  }
  const top = matches.slice(0, 7);
  box.replaceChildren(
    ...top.map((entry, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "library-search-item";
      btn.setAttribute("role", "option");
      btn.dataset.idx = String(idx);
      const thumbSrc = entry.thumb || "/assets/recorder-mark-orange.svg";
      const subParts = [entry.filename, entry.duration && entry.duration !== "—" ? entry.duration : "", entry.kind].filter(Boolean);
      btn.innerHTML = `
        <img src="${escapeHtml(thumbSrc)}" alt="" width="34" height="34" />
        <div class="library-search-item-meta">
          <strong>${highlightSearchMatch(entry.title, tokens)}</strong>
          <span>${highlightSearchMatch(subParts.join(" · "), tokens)}</span>
        </div>
        <span class="library-search-item-badge">Play →</span>
      `;
      btn.addEventListener("mousedown", (event) => {
        event.preventDefault(); // Keep focus from blurring before click fires
      });
      btn.addEventListener("click", () => {
        hideLibrarySearchSuggestions();
        entry.row.scrollIntoView({ behavior: "smooth", block: "center" });
        playLibraryRow(entry.row, { restart: studioState.activeLibraryRow !== entry.row });
      });
      return btn;
    }),
  );
  box.hidden = false;
  input.setAttribute("aria-expanded", "true");
}

function syncLikedFilterBadge() {
  const btn = document.querySelector("#libraryLikedFilter");
  if (!btn) return;
  const rows = [...document.querySelectorAll("#sourceLibrary .track-row[data-src]")];
  const likedCount = rows.filter((row) => likedTracks.has(trackKeyForRow(row))).length;
  const label = btn.querySelector("span");
  if (label) label.textContent = likedCount > 0 ? `Liked (${likedCount})` : "Liked";
}

function applyLibraryFilters() {
  const input = document.querySelector("#librarySearchInput");
  const clearBtn = document.querySelector("#librarySearchClear");
  const rawQuery = (input?.value || "").trim();
  const normQuery = normalizeSearchText(rawQuery);
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  const likedOnly = document.querySelector("#libraryLikedFilter")?.getAttribute("aria-pressed") === "true";
  if (clearBtn) clearBtn.hidden = !rawQuery;

  const rows = [...document.querySelectorAll("#sourceLibrary .track-row[data-src]")];
  const matchedEntries = [];
  let visibleCount = 0;

  rows.forEach((row) => {
    const title = row.querySelector(".track-title strong")?.textContent?.trim() || "";
    const filename = row.querySelector(".track-title > span:not(.track-mobile-meta)")?.textContent?.trim() || row.dataset.file || "";
    const kind = row.querySelector(".track-kind-badge")?.textContent?.trim() || (row.classList.contains("is-saved") ? "saved" : "original");
    const duration = row.querySelector(".track-duration")?.textContent?.trim() || "";
    const thumb = row.querySelector(".track-thumb")?.getAttribute("src") || "";

    const haystack = normalizeSearchText(`${title} ${filename} ${kind} ${duration}`);
    const matchesQuery = !tokens.length || tokens.every((t) => haystack.includes(t));
    const matchesLiked = !likedOnly || likedTracks.has(trackKeyForRow(row));
    const visible = matchesQuery && matchesLiked;
    row.hidden = !visible;
    if (visible) {
      visibleCount += 1;
      const normTitle = normalizeSearchText(title);
      const score = normQuery
        ? (normTitle.startsWith(normQuery) ? 3 : normTitle.includes(normQuery) ? 2 : 1)
        : 0;
      matchedEntries.push({ row, title, filename, kind, duration, thumb, score });
    }
  });

  matchedEntries.sort((a, b) => b.score - a.score);
  renderLibrarySearchSuggestions(rawQuery, tokens, matchedEntries);
  syncLikedFilterBadge();

  const emptyEl = document.querySelector("#libraryFilterEmpty");
  const emptyText = document.querySelector("#libraryFilterEmptyText");
  const hasFilter = Boolean(rawQuery || likedOnly);
  if (emptyEl) {
    emptyEl.hidden = !(hasFilter && visibleCount === 0);
    if (emptyText && hasFilter && visibleCount === 0) {
      emptyText.textContent = likedOnly && !rawQuery
        ? "No liked tracks yet — tap the heart icon on any track to favourite it."
        : `No tracks match "${rawQuery}"${likedOnly ? " in Liked" : ""}.`;
    }
  }
  const statsEl = document.querySelector("#sourceLibraryStats");
  if (statsEl && hasFilter) {
    statsEl.innerHTML = `<strong>${visibleCount} of ${rows.length}</strong> · ${likedOnly ? "Liked" : "Filtered"}`;
  } else if (statsEl && !hasFilter && rows.length) {
    statsEl.innerHTML = `<strong>${rows.length} tracks</strong> · All sources`;
  }
}

function ensureTrackActionIcons(row) {
  if (!row || row.querySelector(".track-icon-actions")) return;
  const key = trackKeyForRow(row);
  const title = row.querySelector(".track-title strong")?.textContent?.trim() || "Audio track";

  const actions = document.createElement("div");
  actions.className = "track-icon-actions";

  const likeBtn = document.createElement("button");
  likeBtn.type = "button";
  likeBtn.className = `track-icon-button track-like-button${likedTracks.has(key) ? " is-liked" : ""}`;
  likeBtn.setAttribute("aria-pressed", String(likedTracks.has(key)));
  likeBtn.setAttribute("aria-label", `Like ${title}`);
  likeBtn.title = "Like track";
  likeBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.9 13.8a4.7 4.7 0 0 1 6.6-6.7L12 7.6l.5-.5a4.7 4.7 0 0 1 6.6 6.7L12 20.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  likeBtn.addEventListener("click", () => {
    if (likedTracks.has(key)) likedTracks.delete(key);
    else likedTracks.add(key);
    const isLiked = likedTracks.has(key);
    likeBtn.classList.toggle("is-liked", isLiked);
    likeBtn.setAttribute("aria-pressed", String(isLiked));
    saveLikedTracks();
    applyLibraryFilters();
  });

  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.className = "track-icon-button track-share-button";
  shareBtn.setAttribute("aria-label", `Share ${title}`);
  shareBtn.title = "Share track";
  shareBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="19" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.3 10.8 15.7 6.2M8.3 13.2l7.4 4.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  shareBtn.addEventListener("click", async () => {
    const currentTitle = row.querySelector(".track-title strong")?.textContent?.trim() || title;
    const shareUrl = new URL(`${window.location.origin}/`);
    if (key) shareUrl.searchParams.set("track", key);
    shareUrl.hash = "library";
    const shareHref = shareUrl.href;

    if (navigator.share) {
      try {
        // Pass only { title, url } (omitting text) so Safari/Messages shares a single clean link card
        await navigator.share({ title: `${currentTitle} — Recorder`, url: shareHref });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareHref);
      studioToast(`Copied Recorder link for "${currentTitle}".`);
    } catch {
      studioToast(`Could not share "${currentTitle}".`);
    }
  });

  actions.append(likeBtn, shareBtn);
  const downloadEl = row.querySelector(".track-download");
  if (downloadEl) downloadEl.before(actions);
  else row.append(actions);
}

function canEditTrackRow(row) {
  const user = studioState.currentUser;
  if (!user || !row) return false;
  if (user.role === "admin") return true;
  if (!row.classList.contains("is-saved")) return false;
  const ownerId = row.dataset.ownerId || "";
  return Boolean(ownerId && ownerId === user.id);
}

function syncLibraryEditPermissions() {
  document.querySelectorAll("#sourceLibrary .track-row").forEach((row) => {
    row.classList.toggle("is-edit-locked", !canEditTrackRow(row));
  });
}

function openMobileTrackSheet(row) {
  const dialog = document.querySelector("#mobileTrackActionsDialog");
  const thumbEl = document.querySelector("#trackSheetThumb");
  const titleEl = document.querySelector("#trackSheetTitle");
  const subEl = document.querySelector("#trackSheetSub");
  const actionsEl = document.querySelector("#trackSheetActions");
  const closeBtn = document.querySelector("#closeTrackSheetButton");
  if (!dialog || !actionsEl) return;

  const title = row.querySelector(".track-title strong")?.textContent?.trim() || "Track";
  const thumb = row.querySelector(".track-thumb")?.getAttribute("src") || "/thumbs/the-fiddles-last-bow.webp";
  const dur = row.querySelector(".track-duration")?.textContent?.trim() || "";
  const stats = [...row.querySelectorAll(".track-stat strong")].map((el) => el.textContent.trim()).filter(Boolean);
  const badge = row.querySelector(".track-kind-badge")?.textContent?.trim() || "";

  if (thumbEl) thumbEl.src = thumb;
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = [...new Set([dur, ...stats, badge].filter(Boolean))].join(" · ");

  const closeSheet = () => { if (dialog.open) dialog.close(); };
  if (dialog.dataset.bound !== "true") {
    dialog.dataset.bound = "true";
    closeBtn?.addEventListener("click", closeSheet);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeSheet();
    });
  }

  const actionNodes = [];
  const addAction = (label, onClick, className = "") => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `track-sheet-btn${className ? ` ${className}` : ""}`;
    btn.textContent = label;
    btn.addEventListener("click", () => {
      closeSheet();
      onClick();
    });
    actionNodes.push(btn);
  };

  const editComposeBtn = row.querySelector(".track-edit-compose");
  if (editComposeBtn) addAction("Edit whole song in Compose (inpaint) →", () => editComposeBtn.click(), "is-primary");

  const analyzeBtn = row.querySelector(".track-analyze");
  if (analyzeBtn) addAction("Study / Analyze →", () => analyzeBtn.click(), editComposeBtn ? "" : "is-primary");

  const shareBtn = row.querySelector(".track-share-button");
  if (shareBtn) addAction("Share link", () => shareBtn.click());

  const dlLink = row.querySelector(".track-download");
  if (dlLink) addAction("Download audio", () => dlLink.click());

  const editable = canEditTrackRow(row);
  const renameTrigger = editable ? row.querySelector(".track-title-editable") : null;
  if (renameTrigger) {
    addAction("Rename track", () => {
      const current = row.querySelector(".track-title strong")?.textContent?.trim() || "";
      const next = window.prompt("Rename track:", current);
      if (next && next.trim() && next.trim() !== current) {
        renameTrigger.click();
        const input = row.querySelector(".track-title-input");
        if (input) {
          input.value = next.trim();
          input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        }
      }
    });
  }

  const deleteBtn = editable ? row.querySelector(".track-delete") : null;
  if (deleteBtn) addAction("Delete from library", () => deleteBtn.click(), "is-danger");

  actionsEl.replaceChildren(...actionNodes);
  if (!dialog.open) dialog.showModal();
}

function syncRowMobileMeta(row) {
  const titleWrap = row.querySelector(".track-title");
  if (!titleWrap) return;
  let mobileMeta = titleWrap.querySelector(".track-mobile-meta");
  if (!mobileMeta) {
    mobileMeta = document.createElement("span");
    mobileMeta.className = "track-mobile-meta";
    titleWrap.append(mobileMeta);
  }
  const dur = row.querySelector(".track-duration")?.textContent?.trim() || "";
  const sizeEl = [...row.querySelectorAll(".track-stat")].find((el) => !el.querySelector(".track-duration"))?.querySelector("strong");
  const size = sizeEl?.textContent?.trim() || "";
  const kind = row.querySelector(".track-kind-badge")?.textContent?.trim() || "";
  mobileMeta.textContent = [dur && dur !== "—" ? dur : "", size, kind ? kind.toUpperCase() : ""].filter(Boolean).join(" · ");
}

function bindTrackRowPlayback(row) {
  if (!row || row.dataset.playbackBound === "true") return;
  row.dataset.playbackBound = "true";
  ensurePlayingBars(row);
  ensureTrackActionIcons(row);
  syncRowMobileMeta(row);

  const iconActions = row.querySelector(".track-icon-actions");
  if (iconActions && !iconActions.querySelector(".track-mobile-more")) {
    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "track-icon-button track-mobile-more";
    moreBtn.setAttribute("aria-label", "More track actions");
    moreBtn.title = "More actions";
    moreBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/></svg>';
    moreBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openMobileTrackSheet(row);
    });
    iconActions.append(moreBtn);
  }

  const playButton = row.querySelector(".track-play-button");
  if (playButton) {
    playButton.addEventListener("click", () => playLibraryRow(row));
  }

  // Mobile: single tap anywhere on the track row plays/toggles it
  row.addEventListener("click", (event) => {
    if (!window.matchMedia("(max-width: 840px)").matches) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest("a, input, textarea, .track-play-button, .track-icon-button, .track-download, .track-analyze, .track-delete, .thumb-refresh, .track-progress")) {
      return;
    }
    playLibraryRow(row);
  });

  // Desktop: double-click anywhere on the track row plays it
  row.addEventListener("dblclick", (event) => {
    if (window.matchMedia("(max-width: 840px)").matches) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest("button, a, input, textarea, .track-progress")) return;
    playLibraryRow(row);
  });
  const progress = row.querySelector(".track-progress");
  if (progress) {
    progress.addEventListener("click", (event) => {
      const bounds = progress.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (event.clientX - bounds.left) / Math.max(1, bounds.width)));
      if (studioState.activeLibraryRow !== row) {
        playLibraryRow(row, { restart: true }).then(() => {
          const { active: player } = getDeckPlayers();
          if (player && Number.isFinite(player.duration) && player.duration > 0) {
            player.currentTime = ratio * player.duration;
          }
        });
      } else {
        const { active: player } = getDeckPlayers();
        if (player && Number.isFinite(player.duration) && player.duration > 0) {
          player.currentTime = ratio * player.duration;
        }
      }
    });
  }
}

function initSharedLibraryDeck() {
  const deckA = studio.libraryMasterPlayer;
  const deckB = studio.libraryCrossfadePlayer;
  if (!deckA) return;
  const decks = [deckA, deckB].filter(Boolean);

  for (const player of decks) {
    player.addEventListener("volumechange", () => {
      if (player !== getDeckPlayers().active) return;
      if (!studioState.deckDissolving && !studioState.deckFadeTimer && player.volume > 0.05) {
        studioState.deckBaseVolume = player.volume;
      }
    });
    player.addEventListener("play", () => {
      if (player === getDeckPlayers().active) {
        syncActiveLibraryVisuals();
        syncPlaybackWakeLock();
      }
    });
    player.addEventListener("pause", () => {
      if (player === getDeckPlayers().active) {
        syncActiveLibraryVisuals();
        syncPlaybackWakeLock();
      }
    });
    player.addEventListener("loadedmetadata", () => {
      if (player === getDeckPlayers().active) syncMobileDeckControls();
    });
    player.addEventListener("timeupdate", () => {
      if (player !== getDeckPlayers().active) return;
      syncMobileDeckControls();
      const row = studioState.activeLibraryRow;
      if (!row || !Number.isFinite(player.duration) || player.duration <= 0) return;
      const pct = Math.min(100, Math.max(0, (player.currentTime / player.duration) * 100));
      const fill = row.querySelector(".track-progress-fill");
      const bar = row.querySelector(".track-progress");
      if (fill) fill.style.width = `${pct.toFixed(1)}%`;
      if (bar) bar.setAttribute("aria-valuenow", String(Math.round(pct)));

      const remaining = player.duration - player.currentTime;
      const mode = studioState.libraryTransition;
      const airplayLocked = isDeckAirPlayActive(player);
      if (studioState.deckDissolving || studioState.sleepTimerFading || player.paused) return;

      // Sleep timer: "End of current track" — gently fade out over the final 10s and pause
      if (studioState.sleepTimerMode === "track" && remaining > 0.15 && remaining <= 10) {
        studioState.sleepTimerFading = true;
        fadeDeckVolume(player, player.volume, 0.01, Math.max(400, remaining * 950)).then(() => {
          player.pause();
          player.volume = studioState.deckBaseVolume;
          studioState.sleepTimerFading = false;
          if (typeof window.clearRecorderSleepTimer === "function") window.clearRecorderSleepTimer();
          syncActiveLibraryVisuals();
          studioToast("Sleep timer finished — playback paused.");
        });
        return;
      }

      const upcoming = nextLibraryRowAfter(row, 1);
      if (!upcoming) return;

      const crossfadeTrigger = Math.max(2.2, studioState.settings.crossfadeSec + 0.5);
      const preloadTrigger = crossfadeTrigger + 10;
      const dissolveTrigger = Math.max(0.5, studioState.settings.dissolveSec);

      // Pre-buffer the next real HTTP track on the standby deck before the Crossfade trigger
      if (mode === "crossfade" && !airplayLocked && player.duration > preloadTrigger + 4 && remaining > crossfadeTrigger && remaining <= preloadTrigger) {
        const { standby } = getDeckPlayers();
        if (upcoming.dataset.src && standby && standby.paused && standby.getAttribute("src") !== upcoming.dataset.src) {
          standby.preload = "auto";
          standby.src = upcoming.dataset.src;
          standby.load();
        }
      }

      if (mode === "crossfade" && !airplayLocked && player.duration > crossfadeTrigger + 3 && remaining > 0.4 && remaining <= crossfadeTrigger) {
        playLibraryRow(upcoming, { restart: true, auto: true });
      } else if (mode === "dissolve" && !airplayLocked && player.duration > dissolveTrigger + 3 && remaining > 0.15 && remaining <= dissolveTrigger) {
        studioState.deckDissolving = true;
        fadeDeckVolume(player, player.volume, 0.02, Math.max(300, remaining * 900)).then(() => {
          if (studioState.activeLibraryRow === row && player === getDeckPlayers().active && !player.paused) {
            playLibraryRow(upcoming, { restart: true, auto: true });
          } else {
            studioState.deckDissolving = false;
            player.volume = studioState.deckBaseVolume;
          }
        });
      }
    });
    player.addEventListener("ended", () => {
      if (player !== getDeckPlayers().active || studioState.deckDissolving) return;
      if (studioState.sleepTimerMode === "track") {
        if (typeof window.clearRecorderSleepTimer === "function") window.clearRecorderSleepTimer();
        player.volume = studioState.deckBaseVolume;
        syncActiveLibraryVisuals();
        studioToast("Sleep timer finished — playback paused.");
        return;
      }
      const nextRow = nextLibraryRowAfter(studioState.activeLibraryRow, 1);
      if (nextRow) {
        playLibraryRow(nextRow, { restart: true, auto: true });
      } else {
        player.volume = studioState.deckBaseVolume;
        syncActiveLibraryVisuals();
      }
    });
    player.addEventListener("error", () => {
      if (player !== getDeckPlayers().active) return;
      cancelDeckFade();
      studioState.deckDissolving = false;
      if (studio.deckThumb) studio.deckThumb.classList.remove("is-dissolving");
      player.volume = studioState.deckBaseVolume;
      const title = studioState.activeLibraryRow?.querySelector(".track-title strong")?.textContent || "This track";
      syncActiveLibraryVisuals();
      studioToast(`"${title}" could not be loaded — the remote audio host may be offline. Try importing audio or scanning another URL.`);
    });
  }

  // Transition segmented toggle: Dissolve (fade out -> fade in) vs Crossfade (overlapping equal-power blend)
  const transitionMeta = {
    dissolve: {
      toast: "Transition set to Dissolve — smooth fade between tracks.",
    },
    crossfade: {
      toast: "Transition set to Crossfade — overlapping blend between tracks.",
    },
  };
  const transitionSwitchers = [...document.querySelectorAll(".transition-switcher")];
  const transitionButtons = [...document.querySelectorAll("[data-transition-choice]")];

  const ensureTransitionThumbs = () => {
    for (const sw of transitionSwitchers) {
      if (!sw.querySelector(".transition-thumb")) {
        const thumb = document.createElement("span");
        thumb.className = "transition-thumb";
        thumb.setAttribute("aria-hidden", "true");
        sw.prepend(thumb);
      }
    }
  };
  ensureTransitionThumbs();

  const positionTransitionThumbs = () => {
    for (const sw of transitionSwitchers) {
      const thumb = sw.querySelector(".transition-thumb");
      const activeBtn = sw.querySelector(".transition-pill.is-active");
      if (!thumb || !activeBtn) continue;
      const x = activeBtn.offsetLeft;
      const w = activeBtn.offsetWidth;
      if (w > 0) {
        thumb.style.width = `${w}px`;
        thumb.style.transform = `translateX(${x}px)`;
      }
    }
  };

  const applyTransitionState = (mode) => {
    const valid = mode === "crossfade" ? "crossfade" : "dissolve";
    studioState.libraryTransition = valid;
    for (const button of transitionButtons) {
      const active = button.dataset.transitionChoice === valid;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    }
    positionTransitionThumbs();
    window.requestAnimationFrame(positionTransitionThumbs);
    try {
      window.localStorage.setItem("rynell.libraryTransition", valid);
    } catch {
      // Ignore storage restrictions.
    }
  };
  try {
    applyTransitionState(window.localStorage.getItem("rynell.libraryTransition") || "dissolve");
  } catch {
    applyTransitionState("dissolve");
  }
  window.requestAnimationFrame(() => {
    positionTransitionThumbs();
    window.requestAnimationFrame(() => {
      transitionSwitchers.forEach((sw) => sw.classList.add("is-animated"));
    });
  });
  window.addEventListener("resize", positionTransitionThumbs);
  window.addEventListener("recorder:viewchange", () => window.requestAnimationFrame(positionTransitionThumbs));
  document.fonts?.ready?.then(positionTransitionThumbs);

  for (const button of transitionButtons) {
    button.addEventListener("click", () => {
      const clicked = button.dataset.transitionChoice;
      // Act like a true toggle: clicking anywhere flips if clicking the already-active half
      const choice = clicked === studioState.libraryTransition
        ? (studioState.libraryTransition === "dissolve" ? "crossfade" : "dissolve")
        : clicked;
      applyTransitionState(choice);
      const { active } = getDeckPlayers();
      if (choice === "crossfade" && isDeckAirPlayActive(active)) {
        studioToast("Safari AirPlay streams one track at a time — use Mac Control Center → Sound → Stugan for overlapping Crossfade.");
      } else {
        studioToast(transitionMeta[choice].toast);
      }
    });
  }

  // Forever loop toggle (synced across gallery toolbar & sticky deck, persisted in localStorage)
  const applyLoopState = (enabled) => {
    studioState.libraryLoop = Boolean(enabled);
    const title = studioState.libraryLoop ? "Loop library: ON (plays continuously)" : "Loop library continuously";
    for (const button of [studio.deckLoopButton, studio.libraryLoopButton]) {
      if (!button) continue;
      button.setAttribute("aria-pressed", String(studioState.libraryLoop));
      button.title = title;
    }
    try {
      window.localStorage.setItem("rynell.libraryLoop", studioState.libraryLoop ? "1" : "0");
    } catch {
      // Ignore storage restrictions.
    }
  };
  try {
    applyLoopState(window.localStorage.getItem("rynell.libraryLoop") === "1");
  } catch {
    applyLoopState(false);
  }
  const toggleLoop = () => {
    applyLoopState(!studioState.libraryLoop);
    syncPlaybackWakeLock();
    studioToast(studioState.libraryLoop ? "Continuous loop enabled — keeping screen awake while playing." : "Continuous loop turned off.");
  };
  studio.deckLoopButton?.addEventListener("click", toggleLoop);
  studio.libraryLoopButton?.addEventListener("click", toggleLoop);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") syncPlaybackWakeLock();
  });

  const restartCurrentTrack = async () => {
    const { active } = getDeckPlayers();
    if (!active) return;
    cancelDeckFade();
    studioState.deckDissolving = false;
    if (active.src) {
      try {
        active.currentTime = 0;
      } catch {
        // Ignore seek errors if metadata is not yet loaded.
      }
      active.volume = studioState.deckBaseVolume;
      const fill = studioState.activeLibraryRow?.querySelector(".track-progress-fill");
      if (fill) fill.style.width = "0%";
      try {
        await active.play();
      } catch {
        // Ignore autoplay block if user gesture didn't qualify.
      }
      syncActiveLibraryVisuals();
      window.syncNowPlayingStageMeta?.();
      return;
    }
    const firstRow = libraryTrackRows()[0];
    if (firstRow) {
      await playLibraryRow(firstRow, { restart: true });
    }
  };
  window.restartCurrentLibraryTrack = restartCurrentTrack;

  studio.deckPrevButton?.addEventListener("click", () => stepLibraryTrack(-1));
  studio.deckRestartButton?.addEventListener("click", () => {
    const { active } = getDeckPlayers();
    if (active?.src && Number.isFinite(active.currentTime) && active.currentTime <= 3) {
      stepLibraryTrack(-1);
      return;
    }
    restartCurrentTrack();
  });
  studio.deckForwardButton?.addEventListener("click", () => stepLibraryTrack(1));
  studio.deckNextButton?.addEventListener("click", () => stepLibraryTrack(1));
  studio.deckMobilePlayButton?.addEventListener("click", async () => {
    const { active } = getDeckPlayers();
    if (!active) return;
    if (active.src) {
      if (active.paused) {
        ensureDeckAudioAudible(active);
        active.volume = studioState.deckBaseVolume;
        try {
          await active.play();
        } catch {
          // Ignore blocked autoplay
        }
      } else {
        active.pause();
      }
      syncActiveLibraryVisuals();
      return;
    }
    const firstRow = libraryTrackRows()[0];
    if (firstRow) await playLibraryRow(firstRow);
  });
  studio.deckMobileSeek?.addEventListener("input", () => {
    const { active } = getDeckPlayers();
    const val = Number(studio.deckMobileSeek.value) || 0;
    const pct = Math.min(100, Math.max(0, val / 10));
    studio.deckMobileSeek.style.setProperty("--seek-pct", `${pct.toFixed(1)}%`);
    if (active && Number.isFinite(active.duration) && active.duration > 0) {
      const targetTime = (pct / 100) * active.duration;
      active.currentTime = targetTime;
      if (studio.deckMobileTimeCurrent) {
        studio.deckMobileTimeCurrent.textContent = formatDeckClock(targetTime);
      }
    }
  });

  // Mirror any other audio playback (Capture take or Compose generated track) into the persistent bottom dock.
  const bindSecondaryAudio = (audioEl, getLabel, getTitle) => {
    if (!audioEl) return;
    audioEl.addEventListener("play", () => {
      cancelDeckFade();
      studioState.deckDissolving = false;
      for (const d of decks) {
        if (!d.paused) d.pause();
      }
      studio.deckCounter.textContent = `Playing · ${getLabel()}`;
      studio.deckTitle.textContent = getTitle();
      if (studio.deckThumb) studio.deckThumb.src = "/assets/recorder-mark-orange.svg";
    });
    audioEl.addEventListener("pause", () => {
      if (decks.every((d) => d.paused)) studio.deckCounter.textContent = `Paused · ${getLabel()}`;
    });
  };
  bindSecondaryAudio(
    document.querySelector("#audioPreview"),
    () => "Latest capture",
    () => window.rynellLatestRecording?.filename || "Recorded tab audio",
  );
  bindSecondaryAudio(
    studio.generatedAudio,
    () => studioState.latestProvider || "Generated composition",
    () => studio.projectTitleInput?.value.trim() || "New composition",
  );

  // Expose native AirPlay (Safari) or selectAudioOutput/setSinkId (Chrome/Edge) picker on the shared player.
  const supportsAirPlay = typeof deckA.webkitShowPlaybackTargetPicker === "function";
  const supportsSelectOutput = Boolean(navigator.mediaDevices?.selectAudioOutput && typeof deckA.setSinkId === "function");
  if (studio.libraryOutputButton && (supportsAirPlay || supportsSelectOutput)) {
    studio.libraryOutputButton.hidden = false;
    studio.libraryOutputButton.textContent = supportsAirPlay ? "AirPlay / Speakers" : "Speakers";
    studio.libraryOutputButton.addEventListener("click", async () => {
      const { active } = getDeckPlayers();
      if (supportsAirPlay) {
        (active || deckA).webkitShowPlaybackTargetPicker();
        return;
      }
      try {
        const device = await navigator.mediaDevices.selectAudioOutput();
        if (device?.deviceId) {
          await Promise.all(decks.map((d) => (typeof d.setSinkId === "function" ? d.setSinkId(device.deviceId).catch(() => {}) : null)));
          studioState.selectedOutputSinkId = device.deviceId;
          studioState.selectedOutputLabel = device.label || "External speakers";
          syncActiveLibraryVisuals();
          studioToast(`Playing library through ${studioState.selectedOutputLabel}.`);
        }
      } catch (error) {
        if (error?.name !== "AbortError") {
          studioToast(`Could not switch speakers: ${error.message}`);
        }
      }
    });
  }

  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("previoustrack", () => stepLibraryTrack(-1));
      navigator.mediaSession.setActionHandler("nexttrack", () => stepLibraryTrack(1));
      navigator.mediaSession.setActionHandler("play", () => getDeckPlayers().active?.play().catch(() => {}));
      navigator.mediaSession.setActionHandler("pause", () => {
        for (const d of decks) d.pause();
      });
    } catch {
      // Ignore unsupported mediaSession actions.
    }
  }
}

async function openLibraryTrackInCompose(track) {
  if (!track?.mediaId) return;
  if (track.projectId) {
    await loadSavedProject(track.projectId);
    // Lock onto THIS exact Library track's audio file for surgical inpainting
    studioState.latestMediaId = track.mediaId;
    if (track.url && studio.generatedAudio) {
      studio.generatedAudio.src = track.url;
      studio.generatedAudio.load();
      studio.generatedTake.hidden = false;
    }
    if (!studioState.renderedBaselineSections.length && studioState.sections.length) {
      studioState.renderedBaselineSections = snapshotRenderedBaseline(studioState.sections);
    }
    window.recorderSwitchMode?.("compose");
    window.scrollTo({ top: 0, behavior: "smooth" });
    studioToast(`Loaded "${track.title}" for surgical editing — untouched blocks stay 100% intact.`);
    return;
  }

  // Whole-song import for a raw/uploaded track without a saved project:
  // Partition full duration into clean editable baseline blocks backed by this exact MP3
  const totalSec = Math.max(15, Math.min(MAX_SONG_SECONDS, Math.round(Number(track.durationSec) || 120)));
  const blockCount = Math.max(2, Math.min(10, Math.round(totalSec / 30)));
  const baseDur = Math.floor(totalSec / blockCount);
  const sections = [];
  let remaining = totalSec;
  for (let i = 0; i < blockCount; i += 1) {
    const dur = i === blockCount - 1 ? Math.max(3, remaining) : Math.max(3, baseDur);
    remaining -= dur;
    const role = i === 0 ? "intro" : i === blockCount - 1 ? "outro" : (i % 2 === 1 ? "verse" : "chorus");
    const name = i === 0 ? "Intro" : i === blockCount - 1 ? "Outro" : `Part ${i + 1}`;
    sections.push(createSection(role, { name, duration: dur }));
  }

  studioState.currentProjectId = null;
  studioState.sections = sections;
  studioState.selectedSectionId = sections[0]?.id || null;
  studioState.latestMediaId = track.mediaId;
  studioState.latestSongId = "";
  studioState.renderedBaselineSections = snapshotRenderedBaseline(sections);
  studioState.latestProvider = "Imported original song";
  studioState.latestSummary = `${formatSongLength(totalSec)} · ${sections.length} editable baseline blocks`;
  if (studio.projectTitleInput) studio.projectTitleInput.value = `${track.title} (Edit)`;
  if (track.url && studio.generatedAudio) {
    studio.generatedAudio.src = track.url;
    studio.generatedAudio.load();
    studio.generatedTake.hidden = false;
  }
  window.setComposeStarterVisible?.(false);
  syncDurationFromArrangement();
  renderArrangementSuite();
  updatePromptPreview();
  window.recorderSwitchMode?.("compose");
  window.scrollTo({ top: 0, behavior: "smooth" });
  studioToast(`Imported whole song "${track.title}" (${formatSongLength(totalSec)}) for surgical inpainting.`);
}

function renderSavedLibrary() {
  const tracks = studioState.savedLibraryTracks;
  studio.savedLibraryEmpty.hidden = tracks.length > 0;

  studio.savedLibraryOptgroup.replaceChildren(...tracks.map((track) => {
    const option = document.createElement("option");
    option.value = `saved:${track.mediaId}`;
    option.textContent = `${track.title} (${track.sourceKind})`;
    return option;
  }));

  studio.savedTrackList.replaceChildren(...tracks.map((track, index) => {
    const item = document.createElement("li");
    item.className = "track-row is-saved";
    item.dataset.src = track.url;
    item.dataset.ownerId = track.userId || "";
    item.dataset.projectId = track.projectId || "";
    item.stageLyrics = track.lyrics || "";
    item.stageLyricLanguage = track.lyricLanguage || "";
    item.stageLyricSections = Array.isArray(track.lyricSections) ? track.lyricSections : [];
    item.classList.toggle("is-edit-locked", !canEditTrackRow(item));
    const num = document.createElement("span");
    num.className = "track-number";
    num.textContent = String(index + 1).padStart(2, "0");

    let thumbNode;
    if (track.thumbUrl) {
      const wrap = document.createElement("div");
      wrap.className = "track-thumb-wrap";
      const img = document.createElement("img");
      img.className = "track-thumb";
      img.src = track.thumbUrl;
      img.alt = `Cover art for ${track.title}`;
      img.width = 64;
      img.height = 64;
      img.loading = "lazy";
      const refreshBtn = document.createElement("button");
      refreshBtn.type = "button";
      refreshBtn.className = "thumb-refresh";
      refreshBtn.title = `Regenerate cover art for "${track.title}"`;
      refreshBtn.setAttribute("aria-label", `Regenerate cover art for ${track.title}`);
      refreshBtn.textContent = "↻";
      refreshBtn.addEventListener("click", async () => {
        refreshBtn.disabled = true;
        refreshBtn.classList.add("is-busy");
        try {
          await openThumbReviewModal({
            title: track.title,
            currentUrl: track.thumbUrl,
            generateCandidate: async () => {
              const res = await fetch(`/api/library/${encodeURIComponent(track.id)}/thumb`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ preview: true }),
              });
              const payload = await res.json().catch(() => ({}));
              if (!res.ok) throw new Error(payload.error || `Thumb returned ${res.status}`);
              return payload;
            },
            acceptCandidate: async (candidateId) => {
              const res = await fetch(`/api/library/${encodeURIComponent(track.id)}/thumb`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ acceptThumbMediaId: candidateId }),
              });
              const payload = await res.json().catch(() => ({}));
              if (!res.ok) throw new Error(payload.error || `Accept returned ${res.status}`);
              await refreshSavedLibrary();
              syncActiveLibraryVisuals();
              studioToast(`Updated cover art for "${track.title}".`);
            },
          });
        } catch (error) {
          studioToast(`Could not refresh cover art: ${error.message}`);
        } finally {
          refreshBtn.disabled = false;
          refreshBtn.classList.remove("is-busy");
        }
      });
      wrap.append(img, refreshBtn);
      thumbNode = wrap;
    } else {
      thumbNode = document.createElement("button");
      thumbNode.type = "button";
      thumbNode.className = "track-thumb-button";
      thumbNode.title = `Generate AI cover art from "${track.filename}"`;
      thumbNode.textContent = "AI cover";
      thumbNode.addEventListener("click", async () => {
        thumbNode.disabled = true;
        thumbNode.textContent = "…";
        try {
          const res = await fetch(`/api/library/${encodeURIComponent(track.id)}/thumb`, { method: "POST" });
          const payload = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(payload.error || `Thumb returned ${res.status}`);
          await refreshSavedLibrary();
          studioToast(`Generated AI cover art for "${track.title}".`);
        } catch (error) {
          thumbNode.disabled = false;
          thumbNode.textContent = "AI cover";
          studioToast(`Could not generate cover art: ${error.message}`);
        }
      });
    }

    const titleWrap = document.createElement("div");
    titleWrap.className = "track-title";
    const titleRow = document.createElement("div");
    titleRow.className = "track-title-row";

    const editableTrigger = document.createElement("button");
    editableTrigger.type = "button";
    editableTrigger.className = "track-title-editable";
    editableTrigger.title = `Click to rename "${track.title}"`;
    editableTrigger.setAttribute("aria-label", `Rename ${track.title}`);

    const title = document.createElement("strong");
    title.textContent = track.title;
    const penIcon = document.createElement("span");
    penIcon.className = "track-rename-pen";
    penIcon.setAttribute("aria-hidden", "true");
    penIcon.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    editableTrigger.append(title, penIcon);

    const startInlineRename = () => {
      if (titleRow.querySelector(".track-title-input")) return;
      const input = document.createElement("input");
      input.type = "text";
      input.className = "track-title-input";
      input.value = track.title;
      input.maxLength = 120;
      input.setAttribute("aria-label", "Track title");

      let finished = false;
      const finish = async (commit) => {
        if (finished) return;
        finished = true;
        const nextTitle = input.value.trim();
        input.remove();
        editableTrigger.hidden = false;
        if (!commit || !nextTitle || nextTitle === track.title) return;
        const prevTitle = track.title;
        track.title = nextTitle;
        title.textContent = nextTitle;
        editableTrigger.title = `Click to rename "${nextTitle}"`;
        editableTrigger.setAttribute("aria-label", `Rename ${nextTitle}`);
        try {
          const res = await fetch(`/api/library/${encodeURIComponent(track.id)}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: nextTitle }),
          });
          const payload = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(payload.error || `Rename returned ${res.status}`);
          const opt = studio.savedLibraryOptgroup.querySelector(`option[value="saved:${track.mediaId}"]`);
          if (opt) opt.textContent = `${nextTitle} (${track.sourceKind})`;
          syncActiveLibraryVisuals();
          studioToast(`Renamed track to "${nextTitle}".`);
        } catch (error) {
          track.title = prevTitle;
          title.textContent = prevTitle;
          studioToast(`Could not rename track: ${error.message}`);
        }
      };

      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          finish(true);
        } else if (event.key === "Escape") {
          event.preventDefault();
          finish(false);
        }
      });
      input.addEventListener("blur", () => finish(true));

      editableTrigger.hidden = true;
      titleRow.prepend(input);
      input.focus();
      input.select();
    };

    editableTrigger.addEventListener("click", startInlineRename);
    titleRow.append(editableTrigger);

    const file = document.createElement("span");
    file.textContent = track.filename;
    const badge = document.createElement("span");
    badge.className = "track-kind-badge";
    badge.textContent = track.sourceKind || "saved";
    titleWrap.append(titleRow, file, badge);

    const playControl = document.createElement("div");
    playControl.className = "track-play-control";
    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "track-play-button";
    playBtn.setAttribute("aria-label", `Play ${track.title}`);
    playBtn.innerHTML = `<span class="play-glyph" aria-hidden="true">${ICON_PLAY_SVG}</span><span class="play-label">Play</span>`;
    const progress = document.createElement("div");
    progress.className = "track-progress";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");
    progress.setAttribute("aria-valuenow", "0");
    progress.innerHTML = '<i class="track-progress-fill"></i>';
    playControl.append(playBtn, progress);

    const lengthStat = document.createElement("div");
    lengthStat.className = "track-stat";
    const lengthLabel = document.createElement("span");
    lengthLabel.textContent = "Length";
    const lengthVal = document.createElement("strong");
    lengthVal.className = "track-duration";
    const knownDuration = Number(track.durationSec);
    if (Number.isFinite(knownDuration) && knownDuration > 0) {
      lengthVal.textContent = formatSongLength(Math.round(knownDuration));
    } else {
      lengthVal.textContent = "—";
      probeSavedTrackDuration(track, lengthVal);
    }
    lengthStat.append(lengthLabel, lengthVal);

    const sizeStat = document.createElement("div");
    sizeStat.className = "track-stat";
    const sizeLabel = document.createElement("span");
    sizeLabel.textContent = "Size";
    const sizeVal = document.createElement("strong");
    sizeVal.textContent = humanFileSize(track.sizeBytes || 0);
    sizeStat.append(sizeLabel, sizeVal);

    const download = document.createElement("a");
    download.className = "track-download";
    download.href = track.downloadUrl;
    download.download = track.filename;
    download.textContent = "Download";

    const analyzeBtn = document.createElement("button");
    analyzeBtn.className = "track-analyze";
    analyzeBtn.type = "button";
    analyzeBtn.innerHTML = 'Analyze <span aria-hidden="true">→</span>';
    analyzeBtn.addEventListener("click", async () => {
      studio.modeButton.click();
      await loadSavedMediaSource(track.mediaId, track.filename);
      studio.librarySelect.value = `saved:${track.mediaId}`;
      studio.panel.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "track-delete";
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", async () => {
      try {
        const res = await fetch(`/api/library/${encodeURIComponent(track.id)}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Delete failed");
        await refreshSavedLibrary();
        studioToast(`Removed "${track.title}" from saved library.`);
      } catch (error) {
        studioToast(`Could not remove track: ${error.message}`);
      }
    });

    const editComposeBtn = document.createElement("button");
    editComposeBtn.className = "track-icon-button track-edit-compose";
    editComposeBtn.type = "button";
    editComposeBtn.title = `Edit whole song "${track.title}" in Compose (surgical inpainting)`;
    editComposeBtn.setAttribute("aria-label", `Edit ${track.title} in Compose`);
    editComposeBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    editComposeBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      openLibraryTrackInCompose(track);
    });

    item.append(num, thumbNode, titleWrap, playControl, lengthStat, sizeStat, download, analyzeBtn, deleteBtn);
    bindTrackRowPlayback(item);
    const iconWrap = item.querySelector(".track-icon-actions");
    if (iconWrap) iconWrap.prepend(editComposeBtn);
    return item;
  }));
  syncHeaderTrackCount();
}

const probedDurationIds = new Set();

function probeSavedTrackDuration(track, outputEl) {
  if (!track?.id || !track?.url || probedDurationIds.has(track.id)) return;
  probedDurationIds.add(track.id);
  const probe = new Audio();
  probe.preload = "metadata";
  const cleanup = () => {
    probe.removeAttribute("src");
    probe.load();
  };
  probe.addEventListener("loadedmetadata", () => {
    const secs = Math.round(probe.duration);
    cleanup();
    if (!Number.isFinite(secs) || secs <= 0) return;
    track.durationSec = secs;
    if (outputEl) {
      outputEl.textContent = formatSongLength(secs);
      const row = outputEl.closest(".track-row");
      if (row) syncRowMobileMeta(row);
    }
    if (studioState.dbAvailable) {
      fetch(`/api/library/${encodeURIComponent(track.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ durationSec: secs }),
      }).catch(() => {});
    }
  }, { once: true });
  probe.addEventListener("error", cleanup, { once: true });
  probe.src = track.url;
}

function readLocalAudioDuration(file) {
  return new Promise((resolve) => {
    if (!file) { resolve(null); return; }
    const url = URL.createObjectURL(file);
    const probe = new Audio();
    probe.preload = "metadata";
    let settled = false;
    const done = (val) => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(url);
      resolve(val);
    };
    const timer = window.setTimeout(() => done(null), 4000);
    probe.addEventListener("loadedmetadata", () => {
      window.clearTimeout(timer);
      const secs = Math.round(probe.duration);
      done(Number.isFinite(secs) && secs > 0 ? secs : null);
    }, { once: true });
    probe.addEventListener("error", () => {
      window.clearTimeout(timer);
      done(null);
    }, { once: true });
    probe.src = url;
  });
}

async function loadSavedMediaSource(mediaId, name) {
  if (!mediaId) return;
  studio.sourceStatus.querySelector("small").textContent = "Loading from Cloudflare D1";
  studio.sourceStatus.querySelector("strong").textContent = name || mediaId;
  try {
    const response = await fetch(`/api/media/${encodeURIComponent(mediaId)}`);
    if (!response.ok) throw new Error(`Media returned ${response.status}`);
    const blob = await response.blob();
    studioState.sourceMediaId = mediaId;
    await loadAudioBlob(blob, name || "saved-audio");
  } catch (error) {
    studioToast(`Could not load saved audio: ${error.message}`);
  }
}

function findDuplicateLibraryTrack(file, customTitle = "") {
  const nameLower = String(file?.name || "").trim().toLowerCase();
  const size = Number(file?.size) || 0;
  const titleLower = String(customTitle || file?.name?.replace(/\.[^.]+$/, "") || "").trim().toLowerCase();
  return studioState.savedLibraryTracks.find((track) => {
    const sameSize = size > 0 && Number(track.sizeBytes) === size;
    const sameFilename = nameLower && String(track.filename || "").trim().toLowerCase() === nameLower;
    const sameTitle = titleLower && String(track.title || "").trim().toLowerCase() === titleLower;
    return (sameFilename && sameSize) || (sameTitle && sameSize);
  }) || null;
}

async function addFileToSavedLibrary(file, sourceKind = "uploaded", { title, onProgress } = {}) {
  if (!studioState.dbAvailable) {
    studioToast("Start with `npm run dev` (Cloudflare Wrangler) to persist files in D1.");
    return null;
  }
  const existing = findDuplicateLibraryTrack(file, title);
  if (existing) {
    return { ...existing, duplicate: true };
  }
  const measuredDuration = await readLocalAudioDuration(file);
  const form = new FormData();
  form.append("file", file, file.name);
  form.append("title", (title || file.name.replace(/\.[^.]+$/, "")).trim());
  form.append("sourceKind", sourceKind);
  if (measuredDuration) form.append("durationSec", String(measuredDuration));
  if (studioState.currentProjectId) form.append("projectId", studioState.currentProjectId);

  const payload = await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/library");
    xhr.upload.onprogress = (event) => {
      if (typeof onProgress === "function" && event.lengthComputable && event.total > 0) {
        onProgress(Math.min(0.88, (event.loaded / event.total) * 0.88), "uploading");
      }
    };
    xhr.upload.onload = () => {
      if (typeof onProgress === "function") onProgress(0.9, "processing");
    };
    xhr.onload = () => {
      let parsed = {};
      try {
        parsed = JSON.parse(xhr.responseText || "{}");
      } catch {
        parsed = {};
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        if (typeof onProgress === "function") onProgress(1, "done");
        resolve(parsed);
      } else {
        reject(new Error(parsed.error || `Library upload returned ${xhr.status}`));
      }
    };
    xhr.onerror = () => reject(new Error("Network error while uploading audio."));
    xhr.send(form);
  });

  if (!payload.duplicate) await refreshSavedLibrary();
  return payload;
}

async function refreshSavedProjects() {
  if (!studioState.dbAvailable) return;
  try {
    const response = await fetch("/api/projects");
    if (!response.ok) return;
    const payload = await response.json();
    studioState.savedProjects = Array.isArray(payload.projects) ? payload.projects : [];
    const current = studioState.currentProjectId || "";
    studio.savedProjectsSelect.replaceChildren(
      Object.assign(document.createElement("option"), { value: "", textContent: "Load a saved project…" }),
      ...studioState.savedProjects.map((project) => {
        const option = document.createElement("option");
        option.value = project.id;
        option.textContent = `${project.title} (${formatSongLength(project.durationSec)} · ${project.sectionCount} blocks)`;
        return option;
      }),
    );
    studio.savedProjectsSelect.value = current;
    studio.deleteProjectButton.disabled = !studioState.currentProjectId;
  } catch {
    // Ignore transient errors.
  }
}

async function saveCurrentProject(silent = false) {
  if (!studioState.dbAvailable) {
    if (!silent) studioToast("Start with `npm run dev` (Wrangler + D1) to save projects.");
    return null;
  }
  const title = studio.projectTitleInput.value.trim()
    || studio.theme.value.trim().slice(0, 60)
    || studioState.sourceName
    || "Untitled project";
  studio.projectTitleInput.value = title;
  studio.dbStatus.textContent = "Saving to D1…";
  const origSaveLabel = studio.saveProjectButton?.textContent || "Save project";
  if (studio.saveProjectButton && !silent) {
    studio.saveProjectButton.disabled = true;
    studio.saveProjectButton.classList.add("is-loading");
    studio.saveProjectButton.textContent = "Saving…";
  }

  try {
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: studioState.currentProjectId,
        title,
        sourceName: studioState.sourceName,
        sourceMediaId: studioState.sourceMediaId,
        selectionStart: studioState.selectionStart,
        selectionEnd: studioState.selectionEnd,
        preserveMode: studio.preserve.value,
        theme: studio.theme.value,
        vocalMode: studio.vocalMode.value,
        vocalistGender: studio.vocalistGender.value,
        lyricLanguage: studio.lyrics.value.trim()
          ? (studioState.lyricsDraftedLanguage || studio.language.value)
          : studio.language.value,
        lyrics: studio.lyrics.value,
        durationSec: totalArrangementSeconds() || Number(studio.duration.value),
        instruments: selectedInstruments(),
        sections: studioState.sections,
        localAnalysis: studioState.localAnalysis,
        compositionPlan: studioState.compositionPlan,
        latestMediaId: studioState.latestMediaId,
        latestSongId: studioState.latestSongId || "",
        renderedSections: studioState.renderedBaselineSections || [],
        latestProvider: studioState.latestProvider,
        latestSummary: studioState.latestSummary,
      }),
    });
    const saved = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(saved.error || `Save returned ${response.status}`);
    studioState.currentProjectId = saved.id;
    studio.dbStatus.textContent = "Saved";
    studio.dbStatus.classList.add("is-connected");
    syncSidebarProjectTitle();
    await refreshSavedProjects();
    if (!silent) studioToast(`Project "${saved.title}" saved.`);
    return saved;
  } catch (error) {
    studio.dbStatus.textContent = "D1 save failed";
    if (!silent) studioToast(`Could not save project: ${error.message}`);
    return null;
  } finally {
    if (studio.saveProjectButton && !silent) {
      studio.saveProjectButton.disabled = false;
      studio.saveProjectButton.classList.remove("is-loading");
      studio.saveProjectButton.textContent = origSaveLabel;
    }
  }
}

async function loadSavedProject(projectId) {
  if (!projectId) return;
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(projectId)}`);
    const project = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(project.error || `Load returned ${response.status}`);

    studioState.currentProjectId = project.id;
    window.stopBlockPreview?.();
    window.setComposeStarterVisible?.(false);
    studio.projectTitleInput.value = project.title || "";
    setSelectedPreserveModes(project.preserveMode || "the atmosphere, pacing, and instrumental character");
    studio.theme.value = project.theme || "";
    studio.vocalMode.value = project.vocalMode || "generated";
    studio.vocalistGender.value = project.vocalistGender || "female";
    setSelectLanguageValue(project.lyricLanguage || "English");
    studio.lyrics.value = project.lyrics || "";
    recordLyricsLanguage("");

    studioState.localAnalysis = project.localAnalysis || null;
    studioState.compositionPlan = project.compositionPlan || null;
    if (studioState.localAnalysis) {
      studioState.studyProfile = buildStudyProfile(studioState.localAnalysis, studioState.compositionPlan, project.sourceName || "");
      studioState.lastAppliedStudyKey = studioState.studyProfile.studyKey;
      renderAnalysis(studioState.localAnalysis, studioState.compositionPlan);
      if (studio.studyCarryBadge) {
        const bpmText = studioState.localAnalysis.tempo ? `${studioState.localAnalysis.tempo} BPM` : "free tempo";
        studio.studyCarryBadge.textContent = `From study · ${studioState.studyProfile.genreLabel} · ${bpmText} · ${studioState.localAnalysis.brightness}`;
        studio.studyCarryBadge.hidden = false;
      }
    } else {
      studioState.studyProfile = null;
      studioState.lastAppliedStudyKey = "";
      studio.sheet.hidden = true;
      if (studio.studyCarryBadge) studio.studyCarryBadge.hidden = true;
    }

    const savedInstruments = Array.isArray(project.instruments) ? project.instruments.filter(Boolean) : [];
    const basePool = studioState.studyProfile?.instruments?.length
      ? studioState.studyProfile.instruments.map((item) => ({ ...item }))
      : DEFAULT_INSTRUMENTS.map((item) => ({ ...item }));
    const knownValues = new Set(basePool.map((item) => item.value));
    savedInstruments.forEach((value) => {
      if (!knownValues.has(value)) {
        basePool.push({ label: titleCaseChip(value), value });
        knownValues.add(value);
      }
    });
    const checkedInstruments = savedInstruments.length
      ? savedInstruments
      : [basePool[0]?.value || "expressive solo fiddle"];
    renderInstrumentGrid(basePool, checkedInstruments);

    if (Array.isArray(project.sections) && project.sections.length) {
      studioState.sections = project.sections.map((section) => createSection(section.role || inferRoleFromName(section.name), section));
      studioState.selectedSectionId = studioState.sections[0].id;
      studioState.defaultVocalDirection = normalizeVocalDirection(
        studioState.sections[0].vocalDirection || { gender: studio.vocalistGender.value },
      );
      syncDurationFromArrangement();
      renderArrangementSuite();
    } else if (studioState.studyProfile) {
      studioState.defaultVocalDirection = normalizeVocalDirection({ gender: studio.vocalistGender.value });
      buildExtendedArrangementFromStudy(studioState.studyProfile, project.durationSec || 60);
    } else {
      studioState.defaultVocalDirection = normalizeVocalDirection({ gender: studio.vocalistGender.value });
      buildDefaultArrangement(project.durationSec || 60);
    }
    window.syncSceneVocalPillsUi?.();

    studioState.sourceMediaId = project.sourceMediaId || null;
    if (project.sourceMediaId) {
      await loadSavedMediaSource(project.sourceMediaId, project.sourceName);
      if (project.selectionEnd > project.selectionStart) {
        setSelection(project.selectionStart, project.selectionEnd);
      }
    } else if (project.sourceName && !project.sourceName.includes("/")) {
      const hasLandsvag = [...studio.librarySelect.options].some((opt) => opt.value === project.sourceName);
      if (hasLandsvag) {
        await loadLibraryTrack(project.sourceName);
        if (project.selectionEnd > project.selectionStart) {
          setSelection(project.selectionStart, project.selectionEnd);
        }
      }
    }

    studioState.latestMediaId = project.latestMediaId || null;
    studioState.latestSongId = project.latestSongId || "";
    studioState.renderedBaselineSections = Array.isArray(project.renderedSections) && project.renderedSections.length
      ? project.renderedSections
      : (project.latestMediaId ? snapshotRenderedBaseline(studioState.sections) : []);
    studioState.latestProvider = project.latestProvider || "";
    studioState.latestSummary = project.latestSummary || "";
    if (project.latestMediaUrl) {
      studio.generatedAudio.src = project.latestMediaUrl;
      studio.generatedDownload.href = `${project.latestMediaUrl}?download=1`;
      studio.generatedDownload.download = `${(project.title || "rynell-track").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.mp3`;
      studio.generatedDownload.textContent = "Download saved track";
      studio.generatedProvider.textContent = project.latestProvider || "Saved render";
      studio.generatedSummary.textContent = project.latestSummary || "";
      studio.generatedTake.hidden = false;
    } else {
      studio.generatedTake.hidden = true;
    }
    // Treat a persisted render as belonging to the project state just loaded.
    // Later lyric or vocal edits will then force a fresh 25s preview instead of
    // reusing this older full-track audio.
    window.markTimelineRealTrackBaseline?.();

    studio.deleteProjectButton.disabled = false;
    studio.dbStatus.textContent = "Saved";
    syncSidebarProjectTitle();
    updatePromptPreview();
    scheduleLyricsLanguageDetection({ force: true });
    studioToast(`Loaded project "${project.title}".`);
  } catch (error) {
    studioToast(`Could not load project: ${error.message}`);
  }
}

function resetNewProject() {
  studioState.currentProjectId = null;
  studioState.latestMediaId = null;
  studioState.latestSongId = "";
  studioState.renderedBaselineSections = [];
  studioState.latestBlob = null;
  studioState.latestProvider = "";
  studioState.latestSummary = "";
  studioState.studyProfile = null;
  studioState.vocalCharacter = "";
  studioState.lastAppliedStudyKey = "";
  studioState.bedLayerEnabled = false;
  studioState.bedInstruments = [];
  window.stopBlockPreview?.();
  window.renderBedLayerUi?.();
  studio.projectTitleInput.value = "";
  studio.projectTitleInput.dataset.autoTitle = "false";
  studio.savedProjectsSelect.value = "";
  studio.deleteProjectButton.disabled = true;
  studio.theme.value = "";
  studio.lyrics.value = "";
  studio.vocalMode.value = "generated";
  studio.vocalistGender.value = "female";
  setSelectLanguageValue("English");
  recordLyricsLanguage("");
  studioState.defaultVocalDirection = { ...DEFAULT_VOCAL_DIRECTION };
  window.syncSceneVocalPillsUi?.();
  studio.generatedTake.hidden = true;
  if (studio.studyCarryBadge) studio.studyCarryBadge.hidden = true;
  if (studio.voiceAnalysisNote) studio.voiceAnalysisNote.hidden = true;
  renderInstrumentGrid([], []);
  buildDefaultArrangement(60);
  updatePromptPreview();
  window.setComposeStarterVisible?.(true);
  studioToast("Started a new blank composition.");
}

async function generateLocalTrack() {
  const duration = totalArrangementSeconds() || Number(studio.duration.value);
  const analysis = studioState.localAnalysis;
  setGenerationState("busy", "Rynell Local is writing the motif, voicing the ensemble, and bouncing a WAV in this browser…");
  studio.generate.textContent = "Rendering locally…";
  await new Promise((resolve) => window.setTimeout(resolve, 50));
  const bedList = studioState.bedLayerEnabled && Array.isArray(studioState.bedInstruments) ? studioState.bedInstruments : [];
  const mergedInstruments = [...new Set([...selectedInstruments(), ...bedList])];
  const mergedSections = studioState.sections.map((s) => ({
    ...s,
    instruments: [...new Set([...(s.instruments || []), ...bedList])],
  }));
  const result = await window.RynellRenderer.render({
    duration,
    tempo: analysis?.tempo || 96,
    dynamics: analysis?.dynamics || "balanced",
    brightness: analysis?.brightness || "balanced",
    instruments: mergedInstruments,
    sections: mergedSections,
    theme: studio.theme.value.trim(),
    sourceName: studioState.sourceName,
  });
  const summary = `${formatSongLength(duration)} · ${studioState.sections.length} sections · ${result.metadata.key} · ${result.metadata.tempo} BPM · instrumental sketch`;
  studioState.latestBlob = result.blob;
  studioState.latestExtension = "wav";
  studioState.latestProvider = "Rynell Local · browser render";
  studioState.latestSummary = summary;
  if (studioState.dbAvailable) {
    try {
      const savedMedia = await uploadMediaBlob(result.blob, `rynell-local-${Date.now()}.wav`);
      studioState.latestMediaId = savedMedia?.id || null;
      await saveCurrentProject(true);
    } catch {
      // Keep local playback working even if WAV exceeds DB upload limit.
    }
  }
  publishGeneratedAudio(result.blob, {
    extension: "wav",
    provider: studioState.latestProvider,
    summary,
  });
  setGenerationState("ready", "The local WAV is ready and persisted to your project.");
}

async function readNdjsonOrJsonResponse(response, onStage = null) {
  const ct = (response.headers.get("content-type") || "").toLowerCase();
  if (!ct.includes("application/x-ndjson") || !response.body) {
    return response.json();
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let finalPayload = null;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl = buffer.indexOf("\n");
    while (nl >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (line) {
        const msg = JSON.parse(line);
        if (msg.type === "keepalive" && msg.stage && onStage) {
          onStage(msg.stage);
        } else if (msg.type === "error") {
          throw new Error(msg.error || "Music generation failed.");
        } else if (msg.type === "result") {
          finalPayload = msg.data;
        }
      }
      nl = buffer.indexOf("\n");
    }
  }
  if (buffer.trim()) {
    const msg = JSON.parse(buffer.trim());
    if (msg.type === "error") throw new Error(msg.error || "Music generation failed.");
    if (msg.type === "result") finalPayload = msg.data;
  }
  if (!finalPayload) throw new Error("Render stream closed before returning audio.");
  return finalPayload;
}

async function generateCloudTrack(provider = "elevenlabs") {
  const meta = RENDERER_META[provider] || RENDERER_META.elevenlabs;
  if (!isProviderReady(provider)) {
    throw new Error(`Add your ${meta.name} API key in Settings → Audio Renderers & Provider Keys first.`);
  }
  const hasSectionLyrics = studioState.sections.some((section) => section.lyrics.trim());
  if (studio.vocalMode.value === "provided" && !studio.lyrics.value.trim() && !hasSectionLyrics) {
    studio.lyrics.focus();
    throw new Error("Add your lyrics in the Lyrics box or section blocks, or switch Voice to instrumental or generated lyrics.");
  }

  const prompt = buildCompositionPrompt();
  const isEleven = provider === "elevenlabs";
  const useDirectTimelinePlan = isEleven && studioState.sections.length > 0 && (
    studio.vocalMode.value === "instrumental"
    || studioState.arrangementFromPlan
    || hasSectionLyrics
  );
  const surgicalInpaint = useDirectTimelinePlan ? buildSurgicalInpaintingPlan() : null;
  const busyStatusText = surgicalInpaint
    ? `${meta.name} is inpainting ${surgicalInpaint.editedCount} edited block${surgicalInpaint.editedCount === 1 ? "" : "s"} while keeping ${surgicalInpaint.keptCount} original blocks intact…`
    : `${meta.name} is arranging your composition and rendering audio…`;
  setGenerationState("busy", busyStatusText);
  studio.generate.textContent = meta.busy;
  const previewCompositionPlan = isEleven && !useDirectTimelinePlan
    ? window.getTimelinePreviewCompositionPlan?.()
    : null;
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-Stream-Keepalive": isEleven ? "1" : "0",
  };
  const customKey = getProviderKey(provider);
  if (customKey) headers["X-Provider-Key"] = customKey;

  const response = await fetch("/api/generate", {
    method: "POST",
    headers,
    body: JSON.stringify({
      provider,
      providerEndpoint: getProviderEndpoint(provider) || undefined,
      title: studio.projectTitleInput?.value.trim() || undefined,
      prompt,
      lyrics: studio.lyrics.value.trim(),
      lyricLanguage: studioState.lyricsDraftedLanguage || studio.language.value || "English",
      durationMs: (totalArrangementSeconds() || Number(studio.duration.value)) * 1000,
      forceInstrumental: studio.vocalMode.value === "instrumental",
      compositionPlan: surgicalInpaint
        ? surgicalInpaint.inpaintPlan
        : (useDirectTimelinePlan ? buildTimelineCompositionPlan() : null),
      fallbackCompositionPlan: surgicalInpaint ? surgicalInpaint.fallbackPlan : null,
      inpaintSourceMediaId: surgicalInpaint && studioState.latestMediaId ? studioState.latestMediaId : undefined,
      sourceCompositionPlan: isEleven ? (previewCompositionPlan || studioState.compositionPlan) : null,
      referenceSongId: isEleven && !surgicalInpaint && studioState.referenceSongId ? studioState.referenceSongId : undefined,
      referenceMatchStrength: isEleven && !surgicalInpaint ? (studioState.referenceMatchStrength || "high") : "off",
      referenceStartMs: 0,
      referenceEndMs: Math.max(3000, Math.min(30000, Math.round(((studioState.selectionEnd || 30) - (studioState.selectionStart || 0)) * 1000))),
    }),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || `Generation returned ${response.status}`);
  }
  const contentType = response.headers.get("content-type") || "";
  let audio;
  let mediaId = null;
  let ext = "mp3";
  if (contentType.includes("application/json") || contentType.includes("application/x-ndjson")) {
    const payload = await readNdjsonOrJsonResponse(response, (stage) => {
      setGenerationState("busy", stage);
    });
    if (payload.audioBase64) {
      audio = base64ToBlob(payload.audioBase64, payload.mimeType);
    } else if (payload.mediaUrl) {
      const mediaRes = await fetch(payload.mediaUrl);
      if (!mediaRes.ok) throw new Error(`Saved audio fetch returned ${mediaRes.status}`);
      audio = await mediaRes.blob();
    } else {
      throw new Error("Server returned no playable audio.");
    }
    if ((payload.mimeType || "").includes("wav")) ext = "wav";
    mediaId = payload.mediaId || null;
    if (isEleven) {
      if (payload.songId) studioState.latestSongId = payload.songId;
      studioState.renderedBaselineSections = snapshotRenderedBaseline(studioState.sections);
      window.refreshRenderCredits?.();
    }
    if (payload.inpainted && surgicalInpaint) {
      studioToast(`Inpainted ${surgicalInpaint.editedCount} edited block${surgicalInpaint.editedCount === 1 ? "" : "s"} — kept ${surgicalInpaint.keptCount} original blocks untouched.`);
    } else if (payload.inpaintFallbackNote) {
      studioToast(payload.inpaintFallbackNote);
    } else if (payload.referenceFallbackNote) {
      studioToast(payload.referenceFallbackNote);
    } else if (payload.audioReferenceUsed) {
      studioToast("Rendered with live Audio Reference conditioning + Deep FX Fingerprint.");
    }
    if (isEleven && payload.compositionPlan && !useDirectTimelinePlan) {
      importPlanToArrangement(payload.compositionPlan);
    }
    const returnedLyrics = (payload.lyrics || extractLyricsFromPlan(payload.compositionPlan) || "").trim();
    if (returnedLyrics && studio.vocalMode.value !== "instrumental") {
      studio.lyrics.value = returnedLyrics;
      studio.lyricsField.hidden = false;
      recordLyricsLanguage("");
      await detectLyricsLanguage();
    }
  } else {
    audio = await response.blob();
  }
  const singerSummary = studio.vocalMode.value !== "instrumental" && studio.vocalistGender.value !== "any"
    ? ` · ${studio.vocalistGender.options[studio.vocalistGender.selectedIndex].text}`
    : "";
  const summary = `${formatSongLength(totalArrangementSeconds() || Number(studio.duration.value))} · ${studioState.sections.length} sections · ${selectedInstruments().join(", ") || studioState.studyProfile?.genreLabel || "full ensemble"} · ${studio.vocalMode.options[studio.vocalMode.selectedIndex].text}${singerSummary}`;
  studioState.latestBlob = audio;
  studioState.latestExtension = ext;
  studioState.latestMediaId = mediaId;
  studioState.latestProvider = meta.name;
  studioState.latestSummary = summary;
  if (studioState.dbAvailable) {
    await saveCurrentProject(true);
  }
  publishGeneratedAudio(audio, {
    extension: ext,
    provider: studioState.latestProvider,
    summary,
  });
  setGenerationState("ready", `The ${meta.name} track is ready and saved to your project.`);
}

async function generateTrack(event) {
  event.preventDefault();
  if (studioState.authEnabled && !canCurrentUserRenderMusic()) {
    if (!studioState.currentUser) {
      window.openRecorderAuthModal?.("login");
      studioToast("Sign in with your admin account to render music.");
    } else {
      studioToast("Only the admin account can render music.");
    }
    return;
  }
  if (!studioState.localAnalysis) {
    studioToast("Analyze a marked fragment before creating the new track.");
    return;
  }
  const renderer = selectedRenderer();
  let failedMessage = "";
  try {
    if (renderer === "local") await generateLocalTrack();
    else await generateCloudTrack(renderer);
  } catch (error) {
    failedMessage = error.message || "Unknown render error";
    console.warn("[Recorder generate]", renderer, failedMessage);
    studioToast(`Render failed (${renderer}): ${failedMessage}`);
  } finally {
    updateRendererInterface();
    if (failedMessage) {
      setGenerationState("idle", `Generation stopped: ${failedMessage}`);
    }
  }
}

async function refreshOriginalThumbs() {
  if (!studioState.dbAvailable) return;
  try {
    const response = await fetch("/api/thumbs/originals");
    if (!response.ok) return;
    const { thumbs } = await response.json();
    if (!thumbs || typeof thumbs !== "object") return;
    Object.entries(thumbs).forEach(([file, url]) => {
      const img = document.querySelector(`.track-row[data-file="${file}"] .track-thumb`);
      if (img && url) img.src = url;
    });
  } catch {
    // Keep default static covers if offline.
  }
}

async function checkStudioApi() {
  try {
    const response = await fetch("/api/status");
    const status = await response.json();
    studioState.aiAvailable = Boolean(status.elevenlabs);
    studioState.workersAiAvailable = Boolean(status.workersAi);
    studioState.serverProviders = status.providers || { elevenlabs: Boolean(status.elevenlabs) };
    studioState.dbAvailable = Boolean(status.database);
    studioState.authEnabled = Boolean(status.authEnabled);
    studioState.currentUser = status.user || null;
    if (typeof window.syncRecorderAuthUi === "function") window.syncRecorderAuthUi();
  } catch {
    studioState.aiAvailable = false;
    studioState.dbAvailable = false;
  }

  if (studioState.aiAvailable) {
    studio.aiStatus.textContent = "ElevenLabs · connected · credits";
    studio.aiStatus.classList.add("is-connected");
  } else {
    studio.aiStatus.textContent = "Local analysis only";
    studio.aiStatus.classList.remove("is-connected");
  }

  if (studioState.dbAvailable) {
    studio.dbStatus.textContent = "Saved storage ready";
    studio.dbStatus.classList.add("is-connected");
    const topStatus = document.querySelector("#topbarStatus");
    if (topStatus) topStatus.textContent = studioState.aiAvailable ? "Local & cloud ready" : "Local workspace ready";
    await Promise.all([refreshSavedProjects(), refreshSavedLibrary(), refreshOriginalThumbs()]);
  } else {
    studio.dbStatus.textContent = "Session only";
    studio.dbStatus.classList.remove("is-connected");
  }
  updateRendererInterface();
}

// Sidebar project link, Study -> Compose handoff, Capture pickup, and live Library search
const sidebarProjectLink = document.querySelector("#sidebarProjectLink");
const sidebarProjectTitle = document.querySelector("#sidebarProjectTitle");
const useInCompositionButton = document.querySelector("#useInCompositionButton");
const pickUpStudyButton = document.querySelector("#pickUpStudyButton");
const librarySearchInput = document.querySelector("#librarySearchInput");
const headerSearchButton = document.querySelector("#headerSearchButton");
const headerBagButton = document.querySelector("#headerBagButton");
const headerBagCount = document.querySelector("#headerBagCount");
const headerPrimaryCta = document.querySelector("#headerPrimaryCta");
const themePills = [...document.querySelectorAll("[data-theme-choice]")];
const merchGrid = document.querySelector("#merchGrid");
const merchBagDialog = document.querySelector("#merchBagDialog");
const merchBagItems = document.querySelector("#merchBagItems");
const merchBagTotal = document.querySelector("#merchBagTotal");
const merchBagButtonCount = document.querySelector("#merchBagButtonCount");
const openBagDrawerButton = document.querySelector("#openBagDrawerButton");
const closeBagDialogButton = document.querySelector("#closeBagDialogButton");
const clearBagButton = document.querySelector("#clearBagButton");
const checkoutBagButton = document.querySelector("#checkoutBagButton");

function syncHeaderTrackCount() {
  // Bag count is handled by renderMerchBag().
}

// --- Picker-style Theme Switcher (Studio / Daylight / Automatic) ---
const systemDarkQuery = typeof window.matchMedia === "function"
  ? window.matchMedia("(prefers-color-scheme: dark)")
  : null;

function resolveThemeChoice(choice) {
  if (choice === "studio" || choice === "daylight") return choice;
  return systemDarkQuery?.matches ? "studio" : "daylight";
}

const themeSwitcherEl = document.querySelector("#themeSwitcher");
if (themeSwitcherEl && !themeSwitcherEl.querySelector(".theme-thumb")) {
  const thumb = document.createElement("span");
  thumb.className = "theme-thumb";
  thumb.setAttribute("aria-hidden", "true");
  themeSwitcherEl.prepend(thumb);
}

function positionThemeThumb() {
  if (!themeSwitcherEl) return;
  const thumb = themeSwitcherEl.querySelector(".theme-thumb");
  const activeBtn = themeSwitcherEl.querySelector(".theme-pill.is-active");
  if (!thumb || !activeBtn) return;
  const x = activeBtn.offsetLeft;
  const w = activeBtn.offsetWidth;
  if (w > 0) {
    thumb.style.width = `${w}px`;
    thumb.style.transform = `translateX(${x}px)`;
  }
}

function applyTheme(choice, { savePref = true } = {}) {
  const pref = choice === "studio" || choice === "daylight" || choice === "auto" ? choice : "daylight";
  studioState.themePreference = pref;
  const theme = resolveThemeChoice(pref);
  document.documentElement.dataset.theme = theme;
  themePills.forEach((pill) => {
    const active = pill.dataset.themeChoice === theme;
    pill.classList.toggle("is-active", active);
    pill.setAttribute("aria-pressed", String(active));
  });
  positionThemeThumb();
  window.requestAnimationFrame(positionThemeThumb);
  if (savePref) {
    try {
      window.localStorage.setItem("rynell.theme", pref);
    } catch {
      // Ignore storage restrictions.
    }
  }
}

systemDarkQuery?.addEventListener("change", () => {
  if (studioState.themePreference === "auto") {
    applyTheme("auto", { savePref: false });
  }
});

themePills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme === "studio" ? "studio" : "daylight";
    const clicked = pill.dataset.themeChoice;
    // Act like a true toggle: clicking anywhere flips between Studio & Daylight
    const next = clicked === current ? (current === "studio" ? "daylight" : "studio") : clicked;
    applyTheme(next);
  });
});
try {
  applyTheme(window.localStorage.getItem("rynell.theme") || "auto", { savePref: false });
} catch {
  applyTheme("daylight", { savePref: false });
}
window.requestAnimationFrame(() => {
  positionThemeThumb();
  window.requestAnimationFrame(() => {
    themeSwitcherEl?.classList.add("is-animated");
  });
});
window.addEventListener("resize", positionThemeThumb);
document.fonts?.ready?.then(positionThemeThumb);

// --- Recorder Merch Store (14 unique products, 55 colorway WebP photos), Zoom/Pan Lightbox & Checkout Bag ---
const MERCH_CATALOG = [
  {
    id: "waveform-heavy-tee",
    category: "apparel",
    name: "Waveform Graphic Heavyweight Tee",
    edition: "240 GSM · Organic Cotton",
    price: 42,
    desc: "Relaxed-fit heavyweight cotton tee featuring the signature R/play mark, “Keep the passing sound.” editorial script, and an orange-highlighted audio waveform print.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Espresso", hex: "#281B16", image: "/merch/t-shirt-espresso.webp" },
      { name: "Cream", hex: "#F5F0E8", image: "/merch/t-shirt-cream.webp" },
      { name: "Muted Teal", hex: "#7EA8A0", image: "/merch/t-shirt-teal.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/t-shirt-orange.webp" },
    ],
  },
  {
    id: "classic-logo-tee",
    category: "apparel",
    name: "Classic Chest-Logo Tee",
    edition: "220 GSM · Combed Cotton",
    price: 38,
    desc: "Clean everyday studio tee with the crisp orange R/play Recorder lockup printed across the chest and a woven neck label.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Pitch Black", hex: "#1A1817", image: "/merch/t-shirt-black-classic.webp" },
      { name: "Studio White", hex: "#FAF8F5", image: "/merch/t-shirt-white-classic.webp" },
    ],
  },
  {
    id: "waveform-crewneck",
    category: "apparel",
    name: "Waveform Graphic Crewneck",
    edition: "400 GSM · Brushed Fleece",
    price: 68,
    desc: "Structured French terry crewneck sweatshirt with full-front R/play waveform graphic and an embroidered R cuff detail.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Espresso", hex: "#281B16", image: "/merch/sweatshirt-espresso.webp" },
      { name: "Cream", hex: "#F5F0E8", image: "/merch/sweatshirt-cream.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/sweatshirt-orange.webp" },
      { name: "Muted Teal", hex: "#7EA8A0", image: "/merch/sweatshirt-teal.webp" },
    ],
  },
  {
    id: "classic-crewneck",
    category: "apparel",
    name: "Classic Logo Crewneck",
    edition: "380 GSM · Loopback Cotton",
    price: 64,
    desc: "Minimal studio pullover sweatshirt with a clean orange R/play chest lockup, rib-knit cuffs, and soft brushed interior.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Pitch Black", hex: "#1A1817", image: "/merch/sweatshirt-black-classic.webp" },
      { name: "Studio White", hex: "#FAF8F5", image: "/merch/sweatshirt-white-classic.webp" },
    ],
  },
  {
    id: "studio-hoodie",
    category: "apparel",
    name: "Back-Graphic Studio Hoodie",
    edition: "440 GSM · Heavy Fleece",
    price: 82,
    desc: "Oversized late-night mixing hoodie with double-lined hood, kangaroo pocket, and bold Recorder waveform/logo artwork.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Espresso", hex: "#281B16", image: "/merch/hoodie-espresso.webp" },
      { name: "Cream", hex: "#F5F0E8", image: "/merch/hoodie-cream.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/hoodie-orange.webp" },
      { name: "Muted Teal", hex: "#7EA8A0", image: "/merch/hoodie-teal.webp" },
      { name: "Pitch Black", hex: "#1A1817", image: "/merch/hoodie-black-classic.webp" },
      { name: "Studio White", hex: "#FAF8F5", image: "/merch/hoodie-white-front.webp" },
    ],
  },
  {
    id: "pique-polo",
    category: "apparel",
    name: "Embroidered Piqué Polo",
    edition: "240 GSM · Cotton Piqué",
    price: 58,
    desc: "Breathable textured cotton piqué polo finished with a two-button placket and high-density embroidered R/play chest emblem.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Espresso", hex: "#281B16", image: "/merch/polo-espresso.webp" },
      { name: "Cream", hex: "#F5F0E8", image: "/merch/polo-cream.webp" },
      { name: "Muted Teal", hex: "#7EA8A0", image: "/merch/polo-teal.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/polo-orange.webp" },
    ],
  },
  {
    id: "twill-cap",
    category: "headwear",
    name: "Twill Studio Cap",
    edition: "Brushed Cotton Twill",
    price: 34,
    desc: "Unstructured six-panel dad cap with curved brim, contrast woven side tag, and raised R/play front embroidery.",
    sizes: ["One Size (Adjustable)"],
    colors: [
      { name: "Espresso", hex: "#281B16", image: "/merch/cap-espresso.webp" },
      { name: "Espresso Minimal", hex: "#3B2820", image: "/merch/cap-espresso-minimal.webp" },
      { name: "Cream", hex: "#F5F0E8", image: "/merch/cap-cream.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/cap-orange.webp" },
      { name: "Muted Teal", hex: "#7EA8A0", image: "/merch/cap-teal.webp" },
      { name: "Pitch Black", hex: "#1A1817", image: "/merch/cap-black-classic.webp" },
    ],
  },
  {
    id: "rib-knit-beanie",
    category: "headwear",
    name: "Rib-Knit Studio Beanie",
    edition: "Merino-Cotton Blend",
    price: 32,
    desc: "Warm fisherman-cuff rib-knit beanie built for cold-morning field recording, topped with an embroidered Recorder emblem.",
    sizes: ["One Size"],
    colors: [
      { name: "Pitch Black", hex: "#1A1817", image: "/merch/beanie-black.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/beanie-orange.webp" },
      { name: "Studio White", hex: "#FAF8F5", image: "/merch/beanie-white.webp" },
    ],
  },
  {
    id: "canvas-tote",
    category: "objects",
    name: "Heavy Canvas Waveform Tote",
    edition: "16 oz Duck Canvas · 15L",
    price: 28,
    desc: "Gusseted heavyweight canvas record bag sized for 12-inch vinyl, headphones, and field gear with screen-printed Recorder graphics.",
    sizes: ["One Size (15L)"],
    colors: [
      { name: "Cream Waveform", hex: "#F5F0E8", image: "/merch/tote-cream.webp" },
      { name: "Cream Horizontal", hex: "#EFE7DB", image: "/merch/tote-cream-horizontal.webp" },
      { name: "Espresso", hex: "#281B16", image: "/merch/tote-espresso.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/tote-orange.webp" },
      { name: "Muted Teal", hex: "#7EA8A0", image: "/merch/tote-teal.webp" },
      { name: "Pitch Black", hex: "#1A1817", image: "/merch/tote-black-classic.webp" },
      { name: "Studio White", hex: "#FAF8F5", image: "/merch/tote-white-classic.webp" },
    ],
  },
  {
    id: "enamel-mug",
    category: "objects",
    name: "Speckled Enamel Camp Mug",
    edition: "350 ml · Kiln-Fired Steel",
    price: 24,
    desc: "Speckled enamel studio mug with cream interior, rolled espresso rim, and bold R/play Recorder emblem.",
    sizes: ["350 ml"],
    colors: [
      { name: "Cream", hex: "#F5F0E8", image: "/merch/mug-cream.webp" },
      { name: "Cream Minimal", hex: "#EFE7DB", image: "/merch/mug-cream-minimal.webp" },
      { name: "Espresso", hex: "#281B16", image: "/merch/mug-espresso.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/mug-orange.webp" },
      { name: "Muted Teal", hex: "#7EA8A0", image: "/merch/mug-teal.webp" },
    ],
  },
  {
    id: "felt-slipmats",
    category: "objects",
    name: "Felt Turntable Slipmat Pair",
    edition: "12\" · Anti-Static Wool Blend",
    price: 28,
    desc: "Matched pair of dense 12-inch anti-static felt turntable slipmats screen-printed with the Recorder R/play mark and concentric border.",
    sizes: ["12\" Pair"],
    colors: [
      { name: "Espresso", hex: "#281B16", image: "/merch/slipmats-espresso.webp" },
      { name: "Espresso Minimal", hex: "#3B2820", image: "/merch/slipmats-espresso-minimal.webp" },
      { name: "Cream", hex: "#F5F0E8", image: "/merch/slipmats-cream.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/slipmats-orange.webp" },
      { name: "Muted Teal", hex: "#7EA8A0", image: "/merch/slipmats-teal.webp" },
    ],
  },
  {
    id: "framed-art-print",
    category: "objects",
    name: "Framed Soundwave Art Print",
    edition: "Archival Giclée · Solid Oak",
    price: 65,
    desc: "Museum-grade archival giclée art print on 310 gsm matte cotton rag, framed under anti-reflective glass in natural studio oak.",
    sizes: ["30×40 cm", "50×70 cm", "70×100 cm"],
    colors: [
      { name: "Espresso Waveform", hex: "#281B16", image: "/merch/framed-art-espresso.webp" },
      { name: "Cream Waveform", hex: "#F5F0E8", image: "/merch/framed-art-cream.webp" },
      { name: "Studio Orange", hex: "#FF742E", image: "/merch/framed-art-orange.webp" },
      { name: "Muted Teal", hex: "#7EA8A0", image: "/merch/framed-art-teal.webp" },
      { name: "Classic Studio", hex: "#EFE7DB", image: "/merch/framed-art-classic.webp" },
    ],
  },
  {
    id: "iphone-17-case",
    category: "objects",
    name: "Matte Black iPhone 17 Case",
    edition: "MagSafe · Soft-Touch",
    price: 36,
    desc: "Shock-absorbing matte black protective case with microfiber lining, MagSafe ring, and debossed orange R/play Recorder logo.",
    sizes: ["iPhone 17", "iPhone 17 Pro", "iPhone 17 Pro Max"],
    colors: [
      { name: "Matte Black", hex: "#1A1817", image: "/merch/iphone-case.webp" },
    ],
  },
  {
    id: "vinyl-sticker",
    category: "objects",
    name: "Satin Vinyl Logo Sticker",
    edition: "Weatherproof · Die-Cut",
    price: 6,
    desc: "Thick UV-resistant satin vinyl die-cut sticker for laptops, flight cases, synth racks, and field recorders.",
    sizes: ["8 cm Single", "3-Pack"],
    colors: [
      { name: "Espresso & Orange", hex: "#281B16", image: "/merch/sticker.webp" },
    ],
  },
];

let merchCategory = "all";
const merchSelections = new Map(); // productId -> { colorIndex, size }
let merchBag = [];
try {
  const savedBag = JSON.parse(window.localStorage.getItem("rynell.merchBag") || "[]");
  if (Array.isArray(savedBag)) merchBag = savedBag;
} catch {
  merchBag = [];
}

function getMerchSelection(product) {
  let state = merchSelections.get(product.id);
  if (!state) {
    state = { colorIndex: 0, size: product.sizes[0] };
    merchSelections.set(product.id, state);
  }
  return state;
}

function saveMerchBag() {
  try {
    window.localStorage.setItem("rynell.merchBag", JSON.stringify(merchBag));
  } catch {
    // Ignore storage errors.
  }
}

function addProductToBag(product, colorIndex, size) {
  const color = product.colors[colorIndex] || product.colors[0];
  const existing = merchBag.find((entry) => entry.id === product.id && entry.color === color.name && entry.size === size);
  if (existing) existing.qty += 1;
  else {
    merchBag.push({
      id: product.id,
      name: product.name,
      color: color.name,
      image: color.image,
      size,
      price: product.price,
      qty: 1,
    });
  }
  saveMerchBag();
  renderMerchBag();
  studioToast(`Added ${product.name} (${color.name}, ${size}) to your bag.`);
}

function renderMerchBag() {
  const totalItems = merchBag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = merchBag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 8;
  const total = subtotal + shipping;

  if (headerBagCount) headerBagCount.textContent = String(totalItems);
  if (merchBagButtonCount) merchBagButtonCount.textContent = `(${totalItems})`;
  const subtotalEl = document.querySelector("#merchBagSubtotal");
  const shippingEl = document.querySelector("#merchBagShipping");
  if (subtotalEl) subtotalEl.textContent = `€${subtotal}`;
  if (shippingEl) shippingEl.textContent = subtotal === 0 ? "Free over €75" : (shipping === 0 ? "Free" : `€${shipping}`);
  if (merchBagTotal) merchBagTotal.textContent = `€${total}`;

  if (!merchBagItems) return;
  if (!merchBag.length) {
    merchBagItems.innerHTML = '<p class="bag-empty">Your shopping bag is empty. Pick a color and size on any item to add it here.</p>';
    return;
  }

  merchBagItems.replaceChildren(...merchBag.map((entry, index) => {
    const row = document.createElement("div");
    row.className = "bag-row";

    const thumb = document.createElement("img");
    thumb.className = "bag-item-thumb";
    thumb.src = entry.image || "/assets/recorder-mark-orange.svg";
    thumb.alt = entry.name;

    const info = document.createElement("div");
    const titleEl = document.createElement("strong");
    titleEl.textContent = entry.name;
    const metaEl = document.createElement("small");
    metaEl.textContent = `${entry.color || "Standard"} · ${entry.size} · €${entry.price}`;
    info.append(titleEl, metaEl);

    const right = document.createElement("div");
    right.className = "bag-row-right";
    const lineTotal = document.createElement("strong");
    lineTotal.textContent = `€${entry.price * entry.qty}`;

    const qtyWrap = document.createElement("div");
    qtyWrap.className = "bag-qty";
    const dec = document.createElement("button");
    dec.type = "button";
    dec.setAttribute("aria-label", `Decrease quantity of ${entry.name}`);
    dec.textContent = "−";
    dec.addEventListener("click", () => {
      entry.qty -= 1;
      if (entry.qty <= 0) merchBag.splice(index, 1);
      saveMerchBag();
      renderMerchBag();
    });
    const count = document.createElement("span");
    count.textContent = String(entry.qty);
    const inc = document.createElement("button");
    inc.type = "button";
    inc.setAttribute("aria-label", `Increase quantity of ${entry.name}`);
    inc.textContent = "+";
    inc.addEventListener("click", () => {
      entry.qty += 1;
      saveMerchBag();
      renderMerchBag();
    });
    qtyWrap.append(dec, count, inc);
    right.append(lineTotal, qtyWrap);

    row.append(thumb, info, right);
    return row;
  }));
}

// --- Interactive Product Zoom & Pan Lightbox ---
const lightbox = {
  dialog: document.querySelector("#merchLightboxDialog"),
  canvas: document.querySelector("#lightboxCanvas"),
  img: document.querySelector("#lightboxImage"),
  hint: document.querySelector("#lightboxPanHint"),
  thumbs: document.querySelector("#lightboxThumbs"),
  indexLabel: document.querySelector("#lightboxIndex"),
  edition: document.querySelector("#lightboxEdition"),
  title: document.querySelector("#lightboxTitle"),
  price: document.querySelector("#lightboxPrice"),
  desc: document.querySelector("#lightboxDesc"),
  colorName: document.querySelector("#lightboxColorName"),
  swatches: document.querySelector("#lightboxSwatches"),
  sizes: document.querySelector("#lightboxSizes"),
  prevBtn: document.querySelector("#lightboxPrevProduct"),
  nextBtn: document.querySelector("#lightboxNextProduct"),
  zoomOut: document.querySelector("#lightboxZoomOut"),
  zoomIn: document.querySelector("#lightboxZoomIn"),
  zoomReset: document.querySelector("#lightboxZoomReset"),
  zoomRange: document.querySelector("#lightboxZoomRange"),
  closeBtn: document.querySelector("#closeLightboxButton"),
  addBtn: document.querySelector("#lightboxAddToBag"),
  viewBagBtn: document.querySelector("#lightboxViewBag"),
  productIndex: 0,
  scale: 1,
  panX: 0,
  panY: 0,
  dragging: false,
  dragStartX: 0,
  dragStartY: 0,
  panStartX: 0,
  panStartY: 0,
};

function applyLightboxTransform() {
  if (!lightbox.img || !lightbox.canvas) return;
  if (lightbox.scale <= 1.01) {
    lightbox.scale = 1;
    lightbox.panX = 0;
    lightbox.panY = 0;
  } else {
    const maxPanX = (lightbox.canvas.clientWidth * (lightbox.scale - 1)) * 0.55;
    const maxPanY = (lightbox.canvas.clientHeight * (lightbox.scale - 1)) * 0.55;
    lightbox.panX = Math.max(-maxPanX, Math.min(maxPanX, lightbox.panX));
    lightbox.panY = Math.max(-maxPanY, Math.min(maxPanY, lightbox.panY));
  }
  lightbox.img.style.transform = `translate(${lightbox.panX}px, ${lightbox.panY}px) scale(${lightbox.scale})`;
  lightbox.canvas.dataset.zoomed = String(lightbox.scale > 1.01);
  if (lightbox.zoomRange) lightbox.zoomRange.value = String(lightbox.scale);
  if (lightbox.zoomReset) lightbox.zoomReset.textContent = `${lightbox.scale.toFixed(1).replace(/\.0$/, "")}×`;
  if (lightbox.hint) {
    lightbox.hint.textContent = lightbox.scale > 1.01
      ? "Drag image to inspect details · double-tap or 1× to reset"
      : "Double-tap, scroll, or use + to zoom · drag to pan";
  }
}

function setLightboxZoom(nextScale) {
  lightbox.scale = Math.max(1, Math.min(3.5, Math.round(nextScale * 10) / 10));
  applyLightboxTransform();
}

function renderLightboxProduct() {
  const product = MERCH_CATALOG[lightbox.productIndex];
  if (!product) return;
  const sel = getMerchSelection(product);
  const color = product.colors[sel.colorIndex] || product.colors[0];

  lightbox.indexLabel.textContent = `${lightbox.productIndex + 1} / ${MERCH_CATALOG.length}`;
  lightbox.edition.textContent = product.edition;
  lightbox.title.textContent = product.name;
  lightbox.price.textContent = `€${product.price}`;
  lightbox.desc.textContent = product.desc;
  lightbox.colorName.textContent = color.name;
  lightbox.img.src = color.image;
  lightbox.img.alt = `${product.name} — ${color.name}`;
  setLightboxZoom(1);

  lightbox.thumbs.replaceChildren(...product.colors.map((variant, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `lightbox-thumb${idx === sel.colorIndex ? " is-active" : ""}`;
    btn.title = variant.name;
    btn.setAttribute("aria-label", `View ${variant.name}`);
    const thumbImg = document.createElement("img");
    thumbImg.src = variant.image;
    thumbImg.alt = variant.name;
    btn.append(thumbImg);
    btn.addEventListener("click", () => {
      sel.colorIndex = idx;
      renderLightboxProduct();
      renderMerchStore();
    });
    return btn;
  }));

  lightbox.swatches.replaceChildren(...product.colors.map((variant, idx) => {
    const sw = document.createElement("button");
    sw.type = "button";
    sw.className = `merch-swatch${idx === sel.colorIndex ? " is-active" : ""}`;
    sw.style.setProperty("--swatch", variant.hex);
    sw.title = variant.name;
    sw.setAttribute("aria-label", `Select color ${variant.name}`);
    sw.addEventListener("click", () => {
      sel.colorIndex = idx;
      renderLightboxProduct();
      renderMerchStore();
    });
    return sw;
  }));

  lightbox.sizes.replaceChildren(...product.sizes.map((size) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `merch-size-chip${size === sel.size ? " is-active" : ""}`;
    btn.textContent = size;
    btn.addEventListener("click", () => {
      sel.size = size;
      renderLightboxProduct();
      renderMerchStore();
    });
    return btn;
  }));
}

function openMerchLightbox(productId) {
  const idx = MERCH_CATALOG.findIndex((item) => item.id === productId);
  lightbox.productIndex = idx >= 0 ? idx : 0;
  renderLightboxProduct();
  lightbox.dialog?.showModal();
}

lightbox.prevBtn?.addEventListener("click", () => {
  lightbox.productIndex = (lightbox.productIndex - 1 + MERCH_CATALOG.length) % MERCH_CATALOG.length;
  renderLightboxProduct();
});
lightbox.nextBtn?.addEventListener("click", () => {
  lightbox.productIndex = (lightbox.productIndex + 1) % MERCH_CATALOG.length;
  renderLightboxProduct();
});
lightbox.zoomIn?.addEventListener("click", () => setLightboxZoom(lightbox.scale + 0.5));
lightbox.zoomOut?.addEventListener("click", () => setLightboxZoom(lightbox.scale - 0.5));
lightbox.zoomReset?.addEventListener("click", () => setLightboxZoom(1));
lightbox.zoomRange?.addEventListener("input", () => setLightboxZoom(Number(lightbox.zoomRange.value)));
lightbox.closeBtn?.addEventListener("click", () => lightbox.dialog?.close());
lightbox.addBtn?.addEventListener("click", () => {
  const product = MERCH_CATALOG[lightbox.productIndex];
  if (!product) return;
  const sel = getMerchSelection(product);
  addProductToBag(product, sel.colorIndex, sel.size);
});
lightbox.viewBagBtn?.addEventListener("click", () => {
  lightbox.dialog?.close();
  merchBagDialog?.showModal();
});

lightbox.canvas?.addEventListener("dblclick", () => {
  setLightboxZoom(lightbox.scale > 1.1 ? 1 : 2.2);
});
lightbox.canvas?.addEventListener("wheel", (event) => {
  event.preventDefault();
  setLightboxZoom(lightbox.scale + (event.deltaY < 0 ? 0.25 : -0.25));
}, { passive: false });
lightbox.canvas?.addEventListener("pointerdown", (event) => {
  if (lightbox.scale <= 1.01) return;
  lightbox.dragging = true;
  lightbox.dragStartX = event.clientX;
  lightbox.dragStartY = event.clientY;
  lightbox.panStartX = lightbox.panX;
  lightbox.panStartY = lightbox.panY;
  lightbox.canvas.setPointerCapture(event.pointerId);
});
lightbox.canvas?.addEventListener("pointermove", (event) => {
  if (!lightbox.dragging) return;
  lightbox.panX = lightbox.panStartX + (event.clientX - lightbox.dragStartX);
  lightbox.panY = lightbox.panStartY + (event.clientY - lightbox.dragStartY);
  applyLightboxTransform();
});
const stopLightboxDrag = () => { lightbox.dragging = false; };
lightbox.canvas?.addEventListener("pointerup", stopLightboxDrag);
lightbox.canvas?.addEventListener("pointercancel", stopLightboxDrag);

lightbox.dialog?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    lightbox.prevBtn?.click();
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    lightbox.nextBtn?.click();
  }
});

function renderMerchStore() {
  if (!merchGrid) return;
  const visible = merchCategory === "all"
    ? MERCH_CATALOG
    : MERCH_CATALOG.filter((item) => item.category === merchCategory);

  merchGrid.replaceChildren(...visible.map((item) => {
    const sel = getMerchSelection(item);
    const activeColor = item.colors[sel.colorIndex] || item.colors[0];

    const card = document.createElement("article");
    card.className = "merch-card";

    const stage = document.createElement("button");
    stage.type = "button";
    stage.className = "merch-stage";
    stage.setAttribute("aria-label", `Zoom in on ${item.name}`);
    const badge = document.createElement("span");
    badge.className = "merch-edition";
    badge.dataset.cmsKey = `merch.${item.id}.edition`;
    badge.textContent = item.edition;
    const img = document.createElement("img");
    img.src = activeColor.image;
    img.alt = `${item.name} — ${activeColor.name}`;
    img.loading = "lazy";
    const zoomBadge = document.createElement("span");
    zoomBadge.className = "merch-zoom-badge";
    zoomBadge.textContent = "Zoom ⊕";
    stage.append(img, badge, zoomBadge);
    stage.addEventListener("click", (event) => {
      if (document.body.classList.contains("cms-editing")) {
        event.preventDefault();
        return;
      }
      openMerchLightbox(item.id);
    });

    const body = document.createElement("div");
    body.className = "merch-body";

    const titleRow = document.createElement("div");
    titleRow.className = "merch-title-row";
    const titleEl = document.createElement("h3");
    titleEl.dataset.cmsKey = `merch.${item.id}.name`;
    titleEl.textContent = item.name;
    const priceEl = document.createElement("span");
    priceEl.className = "merch-price";
    priceEl.dataset.cmsKey = `merch.${item.id}.price`;
    priceEl.textContent = `€${item.price}`;
    titleRow.append(titleEl, priceEl);

    const desc = document.createElement("p");
    desc.className = "merch-desc";
    desc.dataset.cmsKey = `merch.${item.id}.desc`;
    desc.textContent = item.desc;

    const colorRow = document.createElement("div");
    colorRow.className = "merch-color-row";
    const colorLabel = document.createElement("span");
    colorLabel.className = "merch-color-label";
    colorLabel.textContent = `${activeColor.name}${item.colors.length > 1 ? ` · ${item.colors.length} colors` : ""}`;
    const swatchGroup = document.createElement("div");
    swatchGroup.className = "merch-swatches";
    item.colors.forEach((variant, idx) => {
      const sw = document.createElement("button");
      sw.type = "button";
      sw.className = `merch-swatch${idx === sel.colorIndex ? " is-active" : ""}`;
      sw.style.setProperty("--swatch", variant.hex);
      sw.title = variant.name;
      sw.setAttribute("aria-label", `${item.name} in ${variant.name}`);
      sw.addEventListener("click", () => {
        sel.colorIndex = idx;
        img.src = variant.image;
        img.alt = `${item.name} — ${variant.name}`;
        colorLabel.textContent = `${variant.name}${item.colors.length > 1 ? ` · ${item.colors.length} colors` : ""}`;
        swatchGroup.querySelectorAll(".merch-swatch").forEach((el, elIdx) => el.classList.toggle("is-active", elIdx === idx));
      });
      swatchGroup.append(sw);
    });
    colorRow.append(colorLabel, swatchGroup);

    const sizeGroup = document.createElement("div");
    sizeGroup.className = "merch-sizes";
    item.sizes.forEach((size) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `merch-size-chip${size === sel.size ? " is-active" : ""}`;
      btn.textContent = size;
      btn.addEventListener("click", () => {
        sel.size = size;
        sizeGroup.querySelectorAll(".merch-size-chip").forEach((el) => el.classList.toggle("is-active", el === btn));
      });
      sizeGroup.append(btn);
    });

    const actions = document.createElement("div");
    actions.className = "merch-card-actions";
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary";
    addBtn.textContent = "Add to bag";
    addBtn.addEventListener("click", () => addProductToBag(item, sel.colorIndex, sel.size));

    const inspectBtn = document.createElement("button");
    inspectBtn.type = "button";
    inspectBtn.className = "secondary-action";
    inspectBtn.textContent = "Zoom";
    inspectBtn.addEventListener("click", () => openMerchLightbox(item.id));

    actions.append(addBtn, inspectBtn);
    body.append(titleRow, desc, colorRow, sizeGroup, actions);
    card.append(stage, body);
    return card;
  }));
}

document.querySelectorAll("[data-merch-category]").forEach((btn) => {
  btn.addEventListener("click", () => {
    merchCategory = btn.dataset.merchCategory || "all";
    document.querySelectorAll("[data-merch-category]").forEach((el) => {
      const active = el === btn;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", String(active));
    });
    renderMerchStore();
    window.refreshRecorderCmsNodes?.();
  });
});

headerSearchButton?.addEventListener("click", () => {
  window.recorderSwitchMode?.("library");
  window.requestAnimationFrame(() => librarySearchInput?.focus());
});
headerBagButton?.addEventListener("click", () => {
  if (merchBag.length && merchBagDialog) {
    merchBagDialog.showModal();
  } else {
    window.recorderSwitchMode?.("merch");
  }
});
openBagDrawerButton?.addEventListener("click", () => merchBagDialog?.showModal());
closeBagDialogButton?.addEventListener("click", () => merchBagDialog?.close());
clearBagButton?.addEventListener("click", () => {
  merchBag = [];
  saveMerchBag();
  renderMerchBag();
  studioToast("Cleared your shopping bag.");
});
checkoutBagButton?.addEventListener("click", async () => {
  if (!merchBag.length) {
    studioToast("Your shopping bag is empty.");
    return;
  }
  const customerName = document.querySelector("#bagCustomerName")?.value.trim();
  const customerEmail = document.querySelector("#bagCustomerEmail")?.value.trim();
  const subtotal = merchBag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 75 ? 0 : 8;
  const lines = [
    "Recorder Merch Checkout Order",
    ...(customerName ? [`Customer: ${customerName}`] : []),
    ...(customerEmail ? [`Email: ${customerEmail}`] : []),
    "",
    ...merchBag.map((entry) => `- ${entry.qty}x ${entry.name} (${entry.color || "Standard"}, ${entry.size}) — €${entry.price * entry.qty}`),
    "",
    `Subtotal: €${subtotal}`,
    `Shipping: ${shipping === 0 ? "Free" : `€${shipping}`}`,
    `Total: €${subtotal + shipping}`,
  ];
  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    studioToast("Checkout order summary copied to clipboard.");
  } catch {
    studioToast("Could not copy order summary.");
  }
});
headerPrimaryCta?.addEventListener("click", () => {
  window.recorderSwitchMode?.("capture");
  studio.startCaptureButton?.click();
});
renderMerchStore();
renderMerchBag();

function syncSidebarProjectTitle() {
  if (!sidebarProjectTitle) return;
  sidebarProjectTitle.textContent = studio.projectTitleInput?.value.trim() || "Create your next track";
}

studio.projectTitleInput?.addEventListener("input", () => {
  studio.projectTitleInput.dataset.autoTitle = "false";
  syncSidebarProjectTitle();
});
sidebarProjectLink?.addEventListener("click", () => {
  if (typeof window.recorderSwitchMode === "function") {
    window.recorderSwitchMode("compose");
  } else {
    document.querySelector("#composeModeButton")?.click();
  }
  if (!studio.projectTitleInput?.value.trim() && !studioState.localAnalysis && !studioState.currentProjectId) {
    window.setComposeStarterVisible?.(true);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
});
useInCompositionButton?.addEventListener("click", () => {
  if (studioState.localAnalysis) {
    const applied = applyStudyToCompose({ force: false, silent: false });
    if (!applied && studioState.studyProfile) {
      studioToast(`Composition ready from ${studioState.studyProfile.genreLabel} study.`);
    }
  }
  window.recorderSwitchMode?.("compose");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
studio.addCustomInstrumentButton?.addEventListener("click", () => {
  if (!studio.customInstrumentInput) return;
  const val = studio.customInstrumentInput.value.trim();
  if (!val) return;
  addCustomInstrument(val);
  studio.customInstrumentInput.value = "";
});
studio.customInstrumentInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    studio.addCustomInstrumentButton?.click();
  }
});
studio.suggestScene?.addEventListener("click", cycleSuggestedScene);
pickUpStudyButton?.addEventListener("click", async () => {
  window.recorderSwitchMode?.("study");
  await loadLibraryTrack(pickUpStudyButton.dataset.sourceFile || "hargalaten.m4a");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
librarySearchInput?.addEventListener("input", applyLibraryFilters);
librarySearchInput?.addEventListener("focus", applyLibraryFilters);
librarySearchInput?.addEventListener("blur", () => {
  window.setTimeout(hideLibrarySearchSuggestions, 120);
});
librarySearchInput?.addEventListener("keydown", (event) => {
  const box = document.querySelector("#librarySearchSuggestions");
  const items = box && !box.hidden ? [...box.querySelectorAll(".library-search-item")] : [];
  if (event.key === "Escape") {
    hideLibrarySearchSuggestions();
    return;
  }
  if (!items.length) return;
  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeSearchSuggestionIdx = (activeSearchSuggestionIdx + 1) % items.length;
    items.forEach((el, i) => el.classList.toggle("is-active", i === activeSearchSuggestionIdx));
    items[activeSearchSuggestionIdx]?.scrollIntoView({ block: "nearest" });
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    activeSearchSuggestionIdx = (activeSearchSuggestionIdx - 1 + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle("is-active", i === activeSearchSuggestionIdx));
    items[activeSearchSuggestionIdx]?.scrollIntoView({ block: "nearest" });
  } else if (event.key === "Enter" && activeSearchSuggestionIdx >= 0) {
    event.preventDefault();
    items[activeSearchSuggestionIdx]?.click();
  }
});
document.querySelector("#librarySearchClear")?.addEventListener("click", () => {
  if (librarySearchInput) librarySearchInput.value = "";
  applyLibraryFilters();
  librarySearchInput?.focus();
});
document.querySelector("#libraryClearFiltersButton")?.addEventListener("click", () => {
  if (librarySearchInput) librarySearchInput.value = "";
  const likedBtn = document.querySelector("#libraryLikedFilter");
  if (likedBtn) likedBtn.setAttribute("aria-pressed", "false");
  applyLibraryFilters();
});
const libraryLikedFilter = document.querySelector("#libraryLikedFilter");
libraryLikedFilter?.addEventListener("click", () => {
  const next = libraryLikedFilter.getAttribute("aria-pressed") !== "true";
  libraryLikedFilter.setAttribute("aria-pressed", String(next));
  applyLibraryFilters();
});
window.addEventListener("recorder:viewchange", (event) => {
  if (event.detail?.mode === "study") {
    window.requestAnimationFrame(resizeStudioCanvas);
  }
});
syncSidebarProjectTitle();

document.querySelectorAll("[data-refresh-original]").forEach((button) => {
  button.addEventListener("click", async () => {
    const file = button.dataset.refreshOriginal;
    const row = button.closest(".track-row");
    const title = row?.querySelector(".track-title strong")?.textContent || file;
    const img = row?.querySelector(".track-thumb");
    if (!studioState.dbAvailable) {
      studioToast("Run with Cloudflare Wrangler (`npm run dev` or deployed site) to regenerate covers with Workers AI.");
      return;
    }
    button.disabled = true;
    button.classList.add("is-busy");
    try {
      await openThumbReviewModal({
        title,
        currentUrl: img?.getAttribute("src") || "",
        generateCandidate: async () => {
          const res = await fetch("/api/thumbs/original", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ file, title, preview: true }),
          });
          const payload = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(payload.error || `Thumb returned ${res.status}`);
          return payload;
        },
        acceptCandidate: async (candidateId) => {
          const res = await fetch("/api/thumbs/original", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ file, acceptThumbMediaId: candidateId }),
          });
          const payload = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(payload.error || `Accept returned ${res.status}`);
          if (img && payload.thumbUrl) img.src = payload.thumbUrl;
          syncActiveLibraryVisuals();
          studioToast(`Updated cover art for "${title}".`);
        },
      });
    } catch (error) {
      studioToast(`Could not refresh cover art: ${error.message}`);
    } finally {
      button.disabled = false;
      button.classList.remove("is-busy");
    }
  });
});

async function openThumbReviewModal({ title, currentUrl, generateCandidate, acceptCandidate }) {
  const dialog = document.querySelector("#thumbReviewDialog");
  const titleEl = document.querySelector("#thumbReviewTitle");
  const oldImg = document.querySelector("#thumbReviewOldImg");
  const newImg = document.querySelector("#thumbReviewNewImg");
  const loadingEl = document.querySelector("#thumbReviewLoading");
  const acceptBtn = document.querySelector("#thumbReviewAcceptBtn");
  const rejectBtn = document.querySelector("#thumbReviewRejectBtn");
  const retryBtn = document.querySelector("#thumbReviewRetryBtn");
  const closeBtn = document.querySelector("#closeThumbReviewButton");
  if (!dialog) return;

  let candidateId = null;
  let busy = false;
  if (titleEl) titleEl.textContent = `Happy with the new cover for “${title}”?`;
  if (oldImg) oldImg.src = currentUrl || "/assets/recorder-mark-orange.svg";
  if (newImg) newImg.src = currentUrl || "/assets/recorder-mark-orange.svg";

  const discardCandidate = async (id) => {
    if (!id) return;
    await fetch(`/api/media/${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
  };

  const setBusy = (state) => {
    busy = state;
    if (loadingEl) loadingEl.hidden = !state;
    if (acceptBtn) acceptBtn.disabled = state || !candidateId;
    if (retryBtn) retryBtn.disabled = state;
  };

  const runGenerate = async () => {
    const prevId = candidateId;
    candidateId = null;
    setBusy(true);
    if (prevId) discardCandidate(prevId);
    try {
      const payload = await generateCandidate();
      candidateId = payload.thumbMediaId;
      if (newImg && payload.thumbUrl) newImg.src = payload.thumbUrl;
    } finally {
      setBusy(false);
    }
  };

  if (!dialog.open) dialog.showModal();

  await new Promise((resolve, reject) => {
    const cleanup = () => {
      acceptBtn?.removeEventListener("click", onAccept);
      rejectBtn?.removeEventListener("click", onReject);
      retryBtn?.removeEventListener("click", onRetry);
      closeBtn?.removeEventListener("click", onReject);
      dialog.removeEventListener("cancel", onCancel);
    };
    const onCancel = (event) => {
      event.preventDefault();
      onReject();
    };
    const onAccept = async () => {
      if (busy || !candidateId) return;
      const acceptedId = candidateId;
      candidateId = null;
      setBusy(true);
      try {
        await acceptCandidate(acceptedId);
        cleanup();
        if (dialog.open) dialog.close();
        resolve();
      } catch (err) {
        cleanup();
        if (dialog.open) dialog.close();
        reject(err);
      }
    };
    const onReject = () => {
      const toDelete = candidateId;
      candidateId = null;
      cleanup();
      if (dialog.open) dialog.close();
      if (toDelete) discardCandidate(toDelete);
      studioToast(`Kept previous cover for "${title}".`);
      resolve();
    };
    const onRetry = () => {
      if (busy) return;
      runGenerate().catch((err) => studioToast(`Could not generate another cover: ${err.message}`));
    };

    acceptBtn?.addEventListener("click", onAccept);
    rejectBtn?.addEventListener("click", onReject);
    retryBtn?.addEventListener("click", onRetry);
    closeBtn?.addEventListener("click", onReject);
    dialog.addEventListener("cancel", onCancel);

    runGenerate().catch((err) => {
      cleanup();
      if (dialog.open) dialog.close();
      reject(err);
    });
  });
}

studio.librarySelect.addEventListener("change", () => {
  const value = studio.librarySelect.value;
  if (!value) return;
  if (value.startsWith("saved:")) {
    const mediaId = value.slice("saved:".length);
    const track = studioState.savedLibraryTracks.find((item) => item.mediaId === mediaId);
    loadSavedMediaSource(mediaId, track?.filename || "saved-track");
  } else {
    studioState.sourceMediaId = null;
    loadLibraryTrack(value);
  }
});
studio.upload.addEventListener("change", async () => {
  const file = studio.upload.files?.[0];
  if (!file) return;
  studio.librarySelect.value = "";
  studioState.sourceMediaId = null;
  await loadAudioBlob(file, file.name);
  if (studioState.dbAvailable) {
    try {
      const saved = await addFileToSavedLibrary(file, "uploaded");
      if (saved) {
        studioState.sourceMediaId = saved.mediaId;
        studio.librarySelect.value = `saved:${saved.mediaId}`;
        studioToast(saved.duplicate
          ? `"${saved.title}" is already in your library — linked to the existing track.`
          : `Saved "${saved.title}" to your Cloudflare D1 library.`);
      }
    } catch (error) {
      studioToast(`Loaded locally, but could not persist to D1: ${error.message}`);
    }
  }
});

studio.libraryUploadInput.addEventListener("change", async () => {
  const files = Array.from(studio.libraryUploadInput.files || []);
  if (!files.length) return;

  const progressCard = document.querySelector("#libraryImportProgress");
  const progressLabel = document.querySelector("#libraryImportLabel");
  const progressDetail = document.querySelector("#libraryImportDetail");
  const progressPct = document.querySelector("#libraryImportPct");
  const progressTrack = document.querySelector("#libraryImportTrack");
  const progressFill = document.querySelector("#libraryImportFill");
  const uploadBtn = document.querySelector("#libraryUploadButton");
  const uploadBtnLabel = document.querySelector("#libraryUploadButtonLabel");
  const topbarStatus = document.querySelector("#topbarStatus");
  const prevTopbarText = topbarStatus?.textContent || "";

  const setImportProgress = (pct, label, detail, processing = false) => {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    if (progressCard) {
      progressCard.hidden = false;
      progressCard.classList.toggle("is-processing", processing);
    }
    if (progressLabel) progressLabel.textContent = label;
    if (progressDetail) progressDetail.textContent = detail;
    if (progressPct) progressPct.textContent = `${clamped}%`;
    if (progressFill) progressFill.style.width = `${clamped}%`;
    if (progressTrack) progressTrack.setAttribute("aria-valuenow", String(clamped));
    if (topbarStatus) topbarStatus.textContent = `${label} (${clamped}%)`;
  };

  if (uploadBtn) uploadBtn.classList.add("is-busy");
  if (uploadBtnLabel) uploadBtnLabel.textContent = "Importing…";

  let added = 0;
  let skipped = 0;
  let lastTitle = "";
  let lastSkippedTitle = "";
  const failed = [];

  try {
    for (let idx = 0; idx < files.length; idx += 1) {
      const file = files[idx];
      const prefix = files.length > 1 ? `Importing ${idx + 1} of ${files.length}` : "Importing audio";
      setImportProgress(
        (idx / files.length) * 100,
        `${prefix} · ${file.name}`,
        "Checking library & uploading…",
        false,
      );
      try {
        const saved = await addFileToSavedLibrary(file, "uploaded", {
          onProgress: (fraction, stage) => {
            const overall = ((idx + fraction) / files.length) * 100;
            setImportProgress(
              overall,
              `${prefix} · ${file.name}`,
              stage === "processing" ? "Saving to Cloudflare D1 & generating AI cover art…" : `Uploading (${humanFileSize(file.size)})…`,
              stage === "processing",
            );
          },
        });
        if (saved?.duplicate) {
          skipped += 1;
          lastSkippedTitle = saved.title;
        } else if (saved) {
          added += 1;
          lastTitle = saved.title;
        }
      } catch (error) {
        failed.push(`${file.name} (${error.message})`);
      }
    }
    setImportProgress(100, "Import complete", `${added} added${skipped ? ` · ${skipped} already in library` : ""}`, false);
    if (added === 1 && !skipped && !failed.length) {
      studioToast(`Added "${lastTitle}" to your persistent library.`);
    } else if (added > 1 && !skipped && !failed.length) {
      studioToast(`Added ${added} audio files to your persistent library.`);
    } else if (!added && skipped === 1 && !failed.length) {
      studioToast(`"${lastSkippedTitle}" is already in your library.`);
    } else if (!added && skipped > 1 && !failed.length) {
      studioToast(`All ${skipped} selected files are already in your library.`);
    } else if (added > 0 && skipped > 0) {
      studioToast(`Added ${added} file(s) · skipped ${skipped} already in your library.`);
    } else if (failed.length) {
      studioToast(`Could not import: ${failed[0]}`);
    }
  } finally {
    studio.libraryUploadInput.value = "";
    if (uploadBtn) uploadBtn.classList.remove("is-busy");
    if (uploadBtnLabel) uploadBtnLabel.textContent = "Import audio";
    window.setTimeout(() => {
      if (progressCard) {
        progressCard.hidden = true;
        progressCard.classList.remove("is-processing");
      }
      if (topbarStatus && prevTopbarText) topbarStatus.textContent = prevTopbarText;
    }, 900);
  }
});

studio.saveProjectButton.addEventListener("click", () => saveCurrentProject(false));
studio.newProjectButton.addEventListener("click", resetNewProject);
studio.savedProjectsSelect.addEventListener("change", () => {
  if (studio.savedProjectsSelect.value) loadSavedProject(studio.savedProjectsSelect.value);
});
studio.deleteProjectButton.addEventListener("click", async () => {
  if (!studioState.currentProjectId || !studioState.dbAvailable) return;
  try {
    const res = await fetch(`/api/projects/${encodeURIComponent(studioState.currentProjectId)}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Delete failed");
    resetNewProject();
    await refreshSavedProjects();
    studioToast("Deleted project from Cloudflare D1.");
  } catch (error) {
    studioToast(`Could not delete project: ${error.message}`);
  }
});
studio.saveGeneratedToLibrary.addEventListener("click", async () => {
  if (!studioState.dbAvailable) {
    studioToast("Start with `npm run dev` (Cloudflare Wrangler) to save to the D1 library.");
    return;
  }
  const origLabel = studio.saveGeneratedToLibrary.textContent;
  const existingLocal = studioState.latestMediaId
    ? studioState.savedLibraryTracks.find((t) => t.mediaId === studioState.latestMediaId)
    : null;
  if (existingLocal) {
    studioToast(`"${existingLocal.title}" is already saved in your library.`);
    return;
  }
  studio.saveGeneratedToLibrary.disabled = true;
  studio.saveGeneratedToLibrary.classList.add("is-loading");
  studio.saveGeneratedToLibrary.textContent = "Saving…";
  try {
    let mediaId = studioState.latestMediaId;
    const title = studio.projectTitleInput.value.trim() || studio.theme.value.trim().slice(0, 60) || "Generated composition";
    if (!mediaId && studioState.latestBlob) {
      const stored = await uploadMediaBlob(studioState.latestBlob, `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.${studioState.latestExtension}`);
      mediaId = stored?.id || null;
      studioState.latestMediaId = mediaId;
    }
    if (!mediaId) {
      studioToast("Generate a track first before saving to the library.");
      return;
    }
    const res = await fetch("/api/library", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mediaId,
        title,
        sourceKind: "generated",
        durationSec: totalArrangementSeconds() || Number(studio.duration.value),
        projectId: studioState.currentProjectId,
      }),
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(payload.error || `Save returned ${res.status}`);
    await refreshSavedLibrary();
    studioToast(
      payload.duplicate
        ? `"${payload.title}" is already saved in your library.`
        : `Saved "${payload.title}" to your persistent library.`,
    );
  } catch (error) {
    studioToast(`Could not save track to library: ${error.message}`);
  } finally {
    studio.saveGeneratedToLibrary.disabled = false;
    studio.saveGeneratedToLibrary.classList.remove("is-loading");
    studio.saveGeneratedToLibrary.textContent = origLabel;
  }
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
    const nextSeconds = Number(button.dataset.duration);
    studio.duration.value = String(nextSeconds);
    scaleArrangementToDuration(nextSeconds);
    updatePromptPreview();
  });
});
studio.duration.addEventListener("input", () => {
  scaleArrangementToDuration(Number(studio.duration.value));
  updatePromptPreview();
});
studio.buildArrangementButton.addEventListener("click", () => {
  document.querySelectorAll(".track-row").forEach(bindTrackRowPlayback);
  if (studioState.studyProfile) {
    buildExtendedArrangementFromStudy(studioState.studyProfile, Number(studio.duration.value) || 60);
  } else {
    buildDefaultArrangement(Number(studio.duration.value) || 60);
  }
  updatePromptPreview();
});
studio.draftPlanButton?.addEventListener("click", draftPlanWithEleven);
document.querySelector("#applyLyricsToBlocksButton")?.addEventListener("click", () => {
  const raw = (studio.lyrics?.value || "").trim();
  if (!raw) {
    studioToast("Write or paste lyrics in the box first.");
    return;
  }
  if (studio.vocalMode && studio.vocalMode.value === "instrumental") {
    studio.vocalMode.value = "provided";
    syncLyricsField();
  }
  const count = syncArrangementLyricsFromBox({ distributeUnmatched: true });
  renderArrangementSuite();
  window.syncLyricsTeleprompter?.();
  updatePromptPreview();
  studioToast(`Applied lyrics to ${count} vocal block${count === 1 ? "" : "s"} on the timeline.`);
});
let activeLyricsRedraft;
async function redraftLyricsInLanguage() {
  const targetLang = studio.language?.value || "English";
  activeLyricsRedraft?.abort();
  const request = new AbortController();
  activeLyricsRedraft = request;
  const projectId = studioState.currentProjectId;
  const lyrics = studio.lyrics.value.trim();
  const theme = studio.theme.value.trim();
  const sections = studioState.sections.map(({ id, name, role }) => ({ id, name, role }));
  const btn = studio.redraftLyricsLanguageButton;
  if (btn) {
    btn.disabled = true;
    btn.classList.add("is-loading");
    btn.textContent = `Drafting in ${targetLang}…`;
  }
  try {
    const res = await fetch("/api/compose/redraft-lyrics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: targetLang, theme, existingLyrics: lyrics, sections }),
      signal: request.signal,
    });
    const payload = await res.json().catch(() => ({}));
    if (request.signal.aborted
      || studioState.currentProjectId !== projectId
      || studio.vocalMode.value !== "generated"
      || studio.language.value !== targetLang
      || studio.lyrics.value.trim() !== lyrics
      || studio.theme.value.trim() !== theme
      || studioState.sections.length !== sections.length
      || sections.some(({ id, name, role }, index) => {
        const current = studioState.sections[index];
        return current.id !== id || current.name !== name || current.role !== role;
      })) return;

    if (!res.ok || !payload.lyrics) {
      throw new Error(payload.error || `Could not draft ${targetLang} lyrics (${res.status})`);
    }
    if (payload.detectedLanguage?.toLowerCase() !== targetLang.toLowerCase()) {
      throw new Error("The new draft language could not be verified. Your lyrics are unchanged.");
    }
    studio.lyrics.value = payload.lyrics;
    studio.lyricsField.hidden = false;
    recordLyricsLanguage(payload.lyrics.trim(), payload.detectedLanguage);
    if (payload.sectionLyrics && typeof payload.sectionLyrics === "object") {
      studioState.sections.forEach((sec) => {
        if (payload.sectionLyrics[sec.id]) {
          sec.lyrics = payload.sectionLyrics[sec.id];
        } else {
          sec.lyrics = "";
        }
      });
      renderArrangementSuite();
    }
    // The existing rendered audio belongs to the previous lyric/vocal state.
    // Clear the cached 25s slice so the next Preview click renders this draft.
    window.stopBlockPreview?.({ preserveRealTrackBaseline: true });
    studioToast(`Drafted lyrics in ${targetLang}.`);
  } catch (error) {
    if (!request.signal.aborted) studioToast(error.message || `Could not draft ${targetLang} lyrics.`);
  } finally {
    if (activeLyricsRedraft === request) {
      activeLyricsRedraft = null;
      if (btn) {
        btn.disabled = false;
        btn.classList.remove("is-loading");
      }
      updatePromptPreview();
    }
  }
}

studio.redraftLyricsLanguageButton?.addEventListener("click", redraftLyricsInLanguage);
studio.language?.addEventListener("change", () => {
  if (studio.vocalMode.value === "generated" && studio.lyrics.value.trim()) {
    redraftLyricsInLanguage();
  } else {
    activeLyricsRedraft?.abort();
  }
});
studio.lyrics?.addEventListener("input", () => {
  syncArrangementLyricsFromBox();
  scheduleLyricsLanguageDetection();
  window.stopBlockPreview?.({ preserveRealTrackBaseline: true });
  updatePromptPreview();
});
studio.addBlockButtons.forEach((button) => {
  button.draggable = true;
  button.addEventListener("click", () => appendSectionBlock(button.dataset.addRole));
  button.addEventListener("dragstart", (event) => {
    const role = button.dataset.addRole || "verse";
    studioState.dragAddRole = role;
    studioState.dragSectionId = null;
    button.classList.add("is-dragging-chip");
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "copy";
      event.dataTransfer.setData("text/plain", `add:${role}`);
    }
  });
  button.addEventListener("dragend", () => {
    studioState.dragAddRole = null;
    button.classList.remove("is-dragging-chip");
    document.querySelectorAll(".timeline-block.is-insert-before, .timeline-block.is-insert-after, .timeline-append-button.is-drop-target").forEach((el) => {
      el.classList.remove("is-insert-before", "is-insert-after", "is-drop-target");
    });
  });
});

const timelineZoomSlider = document.querySelector("#timelineZoomSlider");
const timelineZoomOutput = document.querySelector("#timelineZoomOutput");
const timelineZoomIn = document.querySelector("#timelineZoomIn");
const timelineZoomOut = document.querySelector("#timelineZoomOut");
const timelineZoomFit = document.querySelector("#timelineZoomFit");
const timelineViewport = document.querySelector(".timeline-viewport");

function setTimelineZoom(pxPerSec) {
  const clamped = Math.max(1.5, Math.min(14, Math.round(pxPerSec * 2) / 2));
  studioState.timelinePxPerSec = clamped;
  if (timelineZoomSlider) timelineZoomSlider.value = String(clamped);
  if (timelineZoomOutput) timelineZoomOutput.textContent = `${Math.round((clamped / PX_PER_SECOND) * 100)}%`;
  renderArrangementSuite();
}

timelineZoomSlider?.addEventListener("input", () => setTimelineZoom(Number(timelineZoomSlider.value)));
timelineZoomOut?.addEventListener("click", () => setTimelineZoom(studioState.timelinePxPerSec - 1));
timelineZoomIn?.addEventListener("click", () => setTimelineZoom(studioState.timelinePxPerSec + 1));
timelineZoomFit?.addEventListener("click", () => {
  const totalSec = Math.max(15, totalArrangementSeconds());
  const availableWidth = Math.max(320, (timelineViewport?.clientWidth || 900) - 120 - studioState.sections.length * 10);
  setTimelineZoom(availableWidth / totalSec);
});
studio.moveSectionLeft.addEventListener("click", () => moveSectionBy(studioState.selectedSectionId, -1));
studio.moveSectionRight.addEventListener("click", () => moveSectionBy(studioState.selectedSectionId, 1));
studio.duplicateSectionButton.addEventListener("click", () => {
  const section = getSelectedSection();
  if (!section) return;
  if (studioState.sections.length >= MAX_SECTIONS || totalArrangementSeconds() + section.duration > MAX_SONG_SECONDS) {
    studioToast("Cannot duplicate: would exceed 30 sections or 10:00 max length.");
    return;
  }
  const index = studioState.sections.findIndex((item) => item.id === section.id);
  const copy = createSection(section.role, {
    name: `${section.name} (copy)`,
    duration: section.duration,
    carryForward: section.carryForward,
    instruments: section.instruments,
    positiveStyles: section.positiveStyles,
    negativeStyles: section.negativeStyles,
    lyrics: section.lyrics,
    vocalDirection: section.vocalDirection,
  });
  studioState.sections.splice(index + 1, 0, copy);
  studioState.selectedSectionId = copy.id;
  syncDurationFromArrangement();
  renderArrangementSuite();
  updatePromptPreview();
});
function removeSectionById(sectionId) {
  if (studioState.sections.length <= 1) return false;
  const index = studioState.sections.findIndex((item) => item.id === sectionId);
  if (index < 0) return false;
  const [removed] = studioState.sections.splice(index, 1);
  if (studioState.selectedSectionId === sectionId) {
    studioState.selectedSectionId = studioState.sections[Math.max(0, index - 1)]?.id || null;
  }
  syncDurationFromArrangement();
  syncLyricsBoxFromArrangement();
  renderArrangementSuite();
  updatePromptPreview();
  if (removed?.name) {
    studioToast(`Removed "${removed.name}" from timeline.`);
  }
  return true;
}

studio.removeSectionButton.addEventListener("click", () => {
  removeSectionById(studioState.selectedSectionId);
});

(() => {
  const trashBadge = document.createElement("div");
  trashBadge.className = "timeline-drag-trash-badge";
  trashBadge.hidden = true;
  trashBadge.innerHTML =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M3.5 5.5h13M7.5 5.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5M5.5 5.5l.8 10.5a1 1 0 0 0 1 .9h5.4a1 1 0 0 0 1-.9l.8-10.5M8.5 9v4.5M11.5 9v4.5"/>'
    + '</svg><span class="timeline-drag-trash-text">Drop to remove</span>';
  document.body.append(trashBadge);
  const trashTextEl = trashBadge.querySelector(".timeline-drag-trash-text");

  const clearDragTrashUi = () => {
    document.body.classList.remove("is-drag-deleting");
    trashBadge.hidden = true;
    document.querySelectorAll(".timeline-block.is-drag-delete-armed").forEach((el) => {
      el.classList.remove("is-drag-delete-armed");
    });
  };
  window.clearTimelineDragTrashUi = clearDragTrashUi;

  document.addEventListener("dragover", (event) => {
    const draggedId = studioState.dragSectionId;
    if (!draggedId || !studio.timelineTrack) return;
    const trackRect = studio.timelineTrack.getBoundingClientRect();
    const pad = 22;
    const isOutside =
      event.clientY < trackRect.top - pad
      || event.clientY > trackRect.bottom + pad
      || event.clientX < trackRect.left - pad
      || event.clientX > trackRect.right + pad;

    const canDelete = isOutside && studioState.sections.length > 1;
    studioState.dragOutsideTimeline = canDelete;
    if (canDelete) {
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
      document.body.classList.add("is-drag-deleting");
      const draggedBlock = studio.timelineTrack.querySelector(`[data-section-id="${draggedId}"]`);
      draggedBlock?.classList.add("is-drag-delete-armed");
      if (trashTextEl) {
        trashTextEl.textContent = `Drop to remove "${studioState.dragSectionName || "block"}"`;
      }
      trashBadge.hidden = false;
      trashBadge.style.transform = `translate3d(${Math.round(event.clientX + 16)}px, ${Math.round(event.clientY - 14)}px, 0)`;
    } else {
      clearDragTrashUi();
    }
  });

  document.addEventListener("drop", (event) => {
    const draggedId = studioState.dragSectionId;
    if (!draggedId) return;
    if (studioState.dragOutsideTimeline && !studioState.dragDroppedOnTimeline && studioState.sections.length > 1) {
      event.preventDefault();
      studioState.dragSectionId = null;
      studioState.dragOutsideTimeline = false;
      clearDragTrashUi();
      removeSectionById(draggedId);
    }
  });
})();
studio.sectionNameInput.addEventListener("input", () => {
  const section = getSelectedSection();
  if (!section) return;
  section.name = studio.sectionNameInput.value.trim() || "Section";
  studio.inspectorTitle.textContent = section.name;
  const blockTitle = studio.timelineTrack.querySelector(`[data-section-id="${section.id}"] .block-title`);
  if (blockTitle) blockTitle.textContent = section.name;
  syncLyricsBoxFromArrangement();
  updatePromptPreview();
});
studio.sectionRoleSelect.addEventListener("change", () => {
  const section = getSelectedSection();
  if (!section) return;
  section.role = studio.sectionRoleSelect.value;
  renderArrangementSuite();
  updatePromptPreview();
});
studio.sectionCarrySelect.addEventListener("change", () => {
  const section = getSelectedSection();
  if (!section) return;
  section.carryForward = studio.sectionCarrySelect.value;
  renderArrangementSuite();
  updatePromptPreview();
});
studio.sectionDurationInput.addEventListener("input", () => {
  const section = getSelectedSection();
  if (!section) return;
  const otherSeconds = totalArrangementSeconds() - section.duration;
  const maxAllowed = Math.min(120, Math.max(3, MAX_SONG_SECONDS - otherSeconds));
  section.duration = Math.max(3, Math.min(maxAllowed, Number(studio.sectionDurationInput.value) || 15));
  studio.sectionDurationInput.value = String(section.duration);
  studio.sectionDurationOutput.textContent = `${section.duration}s`;
  syncDurationFromArrangement();
  renderArrangementSuite();
  updatePromptPreview();
});
function addInspectorTag(isNegative) {
  const section = getSelectedSection();
  const input = isNegative ? studio.addNegativeTagInput : studio.addPositiveTagInput;
  const value = input.value.trim();
  if (!section || !value) return;
  const target = isNegative ? section.negativeStyles : section.positiveStyles;
  if (!target.includes(value)) target.push(value);
  input.value = "";
  renderArrangementSuite();
  updatePromptPreview();
}
studio.addPositiveTagButton.addEventListener("click", () => addInspectorTag(false));
studio.addNegativeTagButton.addEventListener("click", () => addInspectorTag(true));
studio.addPositiveTagInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") { event.preventDefault(); addInspectorTag(false); }
});
studio.addNegativeTagInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") { event.preventDefault(); addInspectorTag(true); }
});
studio.sectionLyricsInput.addEventListener("input", () => {
  const section = getSelectedSection();
  if (!section) return;
  section.lyrics = studio.sectionLyricsInput.value;
  syncLyricsBoxFromArrangement();
  renderArrangementSuite();
  updatePromptPreview();
});
studio.form.addEventListener("input", updatePromptPreview);
studio.form.addEventListener("change", updatePromptPreview);
studio.form.addEventListener("submit", generateTrack);
window.addEventListener("resize", resizeStudioCanvas);
window.addEventListener("beforeunload", () => {
  stopSelectionPreview();
  if (studioState.generatedUrl) URL.revokeObjectURL(studioState.generatedUrl);
});

function loadRecentSourceUrls() {
  try {
    const raw = window.localStorage.getItem("rynell.recentSources");
    const list = JSON.parse(raw || "[]");
    return Array.isArray(list) ? list.slice(0, 6) : [];
  } catch {
    return [];
  }
}

function saveRecentSourceUrl(url, label) {
  const existing = loadRecentSourceUrls().filter((item) => item.url !== url);
  existing.unshift({ url, label: label || url });
  try {
    window.localStorage.setItem("rynell.recentSources", JSON.stringify(existing.slice(0, 6)));
  } catch {
    // Ignore storage quota errors.
  }
  renderRecentSourcePresets();
}

function renderRecentSourcePresets() {
  if (!studio.sourcePresets) return;
  const recent = loadRecentSourceUrls();
  const baseChips = [
    { label: "Any open tab", url: "", kind: "tab" },
  ];
  const merged = [...baseChips];
  recent.forEach((item) => {
    if (!merged.some((existing) => existing.url === item.url)) merged.push({ label: item.label, url: item.url, kind: "recent" });
  });
  studio.sourcePresets.replaceChildren(...merged.map((preset) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "source-preset-chip";
    button.textContent = preset.label;
    button.addEventListener("click", () => {
      studio.sourceUrlInput.value = preset.url;
      if (!preset.url) {
        studio.activeSourceTitle.textContent = "Any open browser tab · click Record open tab";
        studio.recordModeButton?.click();
      } else if (preset.kind === "landsvag") {
        restoreDefaultLandsvagLibrary();
        studio.activeSourceTitle.textContent = "Landsväg · LAND–ONUDY2 (preset)";
        studio.sourceModeButton?.click();
      } else {
        scanDynamicSourceUrl(preset.url);
      }
    });
    return button;
  }));
}

function restoreDefaultLandsvagLibrary() {
  if (!studio.sourceTrackList || !studioState.defaultTrackListHtml) return;
  studioState.discoveredSource = null;
  studio.sourceTrackList.innerHTML = studioState.defaultTrackListHtml;
  studio.sourceLibraryKicker.textContent = "Direct source · Landsväg preset";
  studio.sourceLibraryTitle.textContent = "Source soundtrack files";
  studio.sourceLibrarySubtitle.textContent = "Paste any URL in the source picker above to scan for audio files, or preview the Landsväg preset and your saved D1 library below.";
  studio.sourceLibraryStats.innerHTML = "<strong>6 tracks</strong> · Landsväg preset";
  studio.downloadAllButton.href = "/download/all";
  studio.downloadAllButton.download = "landsvag-original-soundtrack.zip";
  studio.downloadAllButton.hidden = false;
  studio.sourceTrackList.querySelectorAll(".track-row").forEach((row) => {
    bindTrackRowPlayback(row);
    row.querySelector(".track-analyze")?.addEventListener("click", async () => {
      studio.modeButton.click();
      await loadLibraryTrack(row.dataset.file);
      studio.panel.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  refreshOriginalThumbs();
}

function renderDiscoveredSourceTracks(discovery) {
  studioState.discoveredSource = discovery;
  studio.activeSourceTitle.textContent = `${discovery.sourceTitle} · ${discovery.tracks.length} audio file${discovery.tracks.length === 1 ? "" : "s"}`;
  studio.sourceLibraryKicker.textContent = `Discovered from ${discovery.sourceHost}`;
  studio.sourceLibraryTitle.textContent = discovery.sourceTitle;
  studio.sourceLibrarySubtitle.textContent = discovery.tracks.length
    ? `Found ${discovery.tracks.length} direct audio file${discovery.tracks.length === 1 ? "" : "s"} at ${discovery.sourceUrl}. Play continuously through your shared speaker output, save to D1, or analyze.`
    : `No direct audio files were exposed in the page markup for ${discovery.sourceHost} (common on streaming apps). Click “Open tab” and “Record open tab” above to capture its live tab audio instead.`;
  studio.sourceLibraryStats.innerHTML = `<strong>${discovery.tracks.length} track${discovery.tracks.length === 1 ? "" : "s"}</strong> · ${discovery.sourceHost}`;
  studio.downloadAllButton.hidden = discovery.tracks.length === 0;

  if (!discovery.tracks.length) {
    studio.sourceTrackList.replaceChildren();
    return;
  }

  studio.sourceTrackList.replaceChildren(...discovery.tracks.map((track, index) => {
    const row = document.createElement("li");
    row.className = "track-row";
    row.dataset.src = track.proxyUrl;
    row.dataset.remoteUrl = track.url;

    const num = document.createElement("span");
    num.className = "track-number";
    num.textContent = String(index + 1).padStart(2, "0");

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "track-thumb-wrap";
    if (track.artworkUrl) {
      const img = document.createElement("img");
      img.className = "track-thumb";
      img.src = track.artworkUrl;
      img.alt = `Cover art for ${track.title}`;
      img.width = 52;
      img.height = 52;
      img.loading = "lazy";
      thumbWrap.append(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "track-thumb-button";
      placeholder.textContent = (track.downloadFilename || track.filename).split(".").pop()?.toUpperCase().slice(0, 4) || "AUD";
      thumbWrap.append(placeholder);
    }

    const titleWrap = document.createElement("div");
    titleWrap.className = "track-title";
    const title = document.createElement("strong");
    title.textContent = track.title;
    const filename = document.createElement("span");
    filename.textContent = track.filename;
    titleWrap.append(title, filename);

    const playControl = document.createElement("div");
    playControl.className = "track-play-control";
    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "track-play-button";
    playBtn.setAttribute("aria-label", `Play ${track.title}`);
    playBtn.innerHTML = `<span class="play-glyph" aria-hidden="true">${ICON_PLAY_SVG}</span><span class="play-label">Play</span>`;
    const progress = document.createElement("div");
    progress.className = "track-progress";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");
    progress.setAttribute("aria-valuenow", "0");
    progress.innerHTML = '<i class="track-progress-fill"></i>';
    playControl.append(playBtn, progress);

    const durStat = document.createElement("div");
    durStat.className = "track-stat";
    const durText = Number.isFinite(track.durationSec)
      ? `${Math.floor(track.durationSec / 60)}:${String(Math.floor(track.durationSec % 60)).padStart(2, "0")}`
      : "—";
    durStat.innerHTML = `<span>Length</span><strong class="track-duration">${durText}</strong>`;

    const sizeStat = document.createElement("div");
    sizeStat.className = "track-stat";
    sizeStat.innerHTML = `<span>Source</span><strong>${track.sizeBytes ? humanFileSize(track.sizeBytes) : (track.sourceLabel || "URL")}</strong>`;

    const download = document.createElement("a");
    download.className = "track-download";
    download.href = track.downloadUrl;
    download.download = track.downloadFilename || track.filename;
    download.textContent = studioState.dbAvailable ? "Save" : "Download";
    if (studioState.dbAvailable) {
      download.addEventListener("click", async (event) => {
        event.preventDefault();
        download.textContent = "Saving…";
        try {
          const res = await fetch(track.proxyUrl);
          if (!res.ok) throw new Error(`Audio returned ${res.status}`);
          const blob = await res.blob();
          const fileObj = new File([blob], track.downloadFilename || track.filename, { type: blob.type || track.mimeType || "audio/mp4" });
          const saved = await addFileToSavedLibrary(fileObj, "imported", { title: track.artist ? `${track.title} — ${track.artist}` : track.title });
          if (saved) {
            download.textContent = "Saved ✓";
            studioToast(`Saved "${saved.title}" to your Cloudflare D1 library.`);
          }
        } catch (error) {
          download.textContent = "Save";
          studioToast(`Could not save track: ${error.message}`);
        }
      });
    }

    const analyzeBtn = document.createElement("button");
    analyzeBtn.className = "track-analyze";
    analyzeBtn.type = "button";
    analyzeBtn.innerHTML = 'Analyze <span aria-hidden="true">→</span>';
    analyzeBtn.addEventListener("click", async () => {
      studio.modeButton.click();
      try {
        const res = await fetch(track.proxyUrl);
        if (!res.ok) throw new Error(`Audio returned ${res.status}`);
        const blob = await res.blob();
        studioState.sourceMediaId = null;
        await loadAudioBlob(blob, track.filename);
        studio.panel.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (error) {
        studioToast(`Could not load audio for analysis: ${error.message}`);
      }
    });

    row.append(num, thumbWrap, titleWrap, playControl, durStat, sizeStat, download, analyzeBtn);
    bindTrackRowPlayback(row);
    return row;
  }));
}

async function scanDynamicSourceUrl(rawUrl) {
  const trimmed = String(rawUrl || "").trim();
  if (!trimmed) {
    studioToast("Paste a music page URL or direct audio link to scan.");
    studio.sourceUrlInput?.focus();
    return;
  }
  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  studio.sourceUrlInput.value = normalized;
  const originalLabel = studio.scanSourceUrlButton.innerHTML;
  studio.scanSourceUrlButton.disabled = true;
  studio.scanSourceUrlButton.classList.add("is-loading");
  studio.scanSourceUrlButton.textContent = "Scanning…";
  try {
    const response = await fetch(`/api/discover?url=${encodeURIComponent(normalized)}`);
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `Discovery returned ${response.status}`);
    saveRecentSourceUrl(payload.sourceUrl || normalized, payload.sourceTitle || payload.sourceHost);
    renderDiscoveredSourceTracks(payload);
    studio.sourceModeButton?.click();
    if (payload.tracks.length) {
      studioToast(`Found ${payload.tracks.length} audio file${payload.tracks.length === 1 ? "" : "s"} from ${payload.sourceHost}.`);
    } else {
      studioToast(`No direct audio files found on ${payload.sourceHost}. Use “Open tab” + “Record open tab” to capture live audio.`);
    }
  } catch (error) {
    studioToast(`Could not scan URL: ${error.message}`);
  } finally {
    studio.scanSourceUrlButton.disabled = false;
    studio.scanSourceUrlButton.classList.remove("is-loading");
    studio.scanSourceUrlButton.innerHTML = originalLabel;
  }
}

function looksLikeWebUrl(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  return /^https?:\/\//i.test(trimmed) || /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$)/i.test(trimmed);
}

let captureSearchResultsState = [];
let captureSearchSourceFilter = "all";

const SEARCH_SOURCE_ICONS = {
  spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.18"/><path d="M7.5 10.2c2.9-.8 6.4-.6 9.1.8M8.3 13.1c2.3-.6 5-.4 7.2.7M9.1 15.8c1.8-.4 3.8-.3 5.4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17.5a2.5 2.5 0 1 1-2-2.45V7.5l10-2v9.5a2.5 2.5 0 1 1-2-2.45V9.1l-6 1.2v7.2Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  deezer: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17h3M4 14h3M9 17h3M9 14h3M9 11h3M14 17h3M14 14h3M14 11h3M14 8h3M19 17h2M19 14h2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  archive: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
};

function renderCaptureSearchResults() {
  const panel = document.querySelector("#captureSearchResults");
  const list = document.querySelector("#captureSearchList");
  const summary = document.querySelector("#captureSearchSummary");
  if (!panel || !list) return;

  const filtered = captureSearchSourceFilter === "all"
    ? captureSearchResultsState
    : captureSearchResultsState.filter((item) => item.source === captureSearchSourceFilter);

  if (summary) {
    summary.textContent = `${filtered.length} result${filtered.length === 1 ? "" : "s"}${captureSearchSourceFilter === "all" ? "" : ` · ${captureSearchSourceFilter}`}`;
  }

  if (!filtered.length) {
    list.innerHTML = '<li class="search-result-row"><div class="search-result-meta" style="grid-column: 1 / -1"><span>No results in this source filter — try All or another query.</span></div></li>';
    return;
  }

  list.replaceChildren(...filtered.map((item) => {
    const li = document.createElement("li");
    li.className = "search-result-row";

    const img = document.createElement("img");
    img.className = "search-result-thumb";
    img.src = item.artworkUrl || "/assets/recorder-mark-orange.svg";
    img.alt = "";
    img.width = 48;
    img.height = 48;
    img.loading = "lazy";
    img.addEventListener("error", () => { img.src = "/assets/recorder-mark-orange.svg"; }, { once: true });

    const meta = document.createElement("div");
    meta.className = "search-result-meta";
    const strong = document.createElement("strong");
    strong.textContent = item.title;
    const subRow = document.createElement("div");
    subRow.className = "search-result-sub";
    const badge = document.createElement("span");
    badge.className = `search-source-badge is-${item.source || "archive"}`;
    badge.innerHTML = `${SEARCH_SOURCE_ICONS[item.source] || SEARCH_SOURCE_ICONS.archive}<span>${item.sourceLabel || "Web"}</span>`;
    const sub = document.createElement("span");
    sub.className = "search-result-artist";
    sub.textContent = `${item.artist || "Unknown artist"}${item.previewUrl ? " · 30s preview" : ""}`;
    subRow.append(badge, sub);
    meta.append(strong, subRow);

    const actions = document.createElement("div");
    actions.className = "search-result-actions";

    if (item.proxyUrl) {
      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "field-action-button is-accent";
      playBtn.innerHTML = `${ICON_PLAY_SVG} Play`;
      playBtn.addEventListener("click", async () => {
        const { active } = getDeckPlayers();
        if (!active) return;
        cancelDeckFade();
        studioState.deckDissolving = false;
        studioState.activeLibraryRow = null;
        active.src = item.proxyUrl;
        active.currentTime = 0;
        active.volume = studioState.deckBaseVolume;
        await active.play().catch(() => {});
        if (studio.deckTitle) studio.deckTitle.textContent = item.artist ? `${item.title} — ${item.artist}` : item.title;
        if (studio.deckCounter) studio.deckCounter.textContent = `Preview · ${item.sourceLabel}`;
        if (studio.deckThumb && item.artworkUrl) studio.deckThumb.src = item.artworkUrl;
        if (typeof window.syncNowPlayingStageMeta === "function") window.syncNowPlayingStageMeta();
        decodeLibraryTrack(item.proxyUrl);
      });
      actions.append(playBtn);

      if (studioState.dbAvailable) {
        const saveBtn = document.createElement("button");
        saveBtn.type = "button";
        saveBtn.className = "field-action-button";
        saveBtn.textContent = "+ Library";
        saveBtn.addEventListener("click", async () => {
          saveBtn.disabled = true;
          saveBtn.textContent = "Saving…";
          try {
            const res = await fetch(item.proxyUrl);
            if (!res.ok) throw new Error(`Audio returned ${res.status}`);
            const blob = await res.blob();
            const fileObj = new File([blob], item.downloadFilename || "preview.m4a", { type: blob.type || item.mimeType || "audio/mp4" });
            const saved = await addFileToSavedLibrary(fileObj, "imported", {
              title: item.artist ? `${item.title} — ${item.artist}` : item.title,
            });
            if (saved?.duplicate) {
              saveBtn.textContent = "In library";
              studioToast(`"${saved.title}" is already in your library.`);
            } else if (saved) {
              saveBtn.textContent = "Saved ✓";
              studioToast(`Saved "${saved.title}" to your Cloudflare D1 library.`);
            }
          } catch (error) {
            saveBtn.disabled = false;
            saveBtn.textContent = "+ Library";
            studioToast(`Could not save preview: ${error.message}`);
          }
        });
        actions.append(saveBtn);
      }

      const studyBtn = document.createElement("button");
      studyBtn.type = "button";
      studyBtn.className = "field-action-button";
      studyBtn.textContent = "Study →";
      studyBtn.addEventListener("click", async () => {
        studyBtn.disabled = true;
        try {
          const res = await fetch(item.proxyUrl);
          if (!res.ok) throw new Error(`Audio returned ${res.status}`);
          const blob = await res.blob();
          studioState.sourceMediaId = null;
          studio.modeButton?.click();
          await loadAudioBlob(blob, item.downloadFilename || "preview.m4a");
          studio.panel?.scrollIntoView({ behavior: "smooth", block: "start" });
        } catch (error) {
          studioToast(`Could not load audio into Study: ${error.message}`);
        } finally {
          studyBtn.disabled = false;
        }
      });
      actions.append(studyBtn);
    }

    if (item.spotifyUrl) {
      const spLink = document.createElement("a");
      spLink.className = "field-action-button search-ext-link is-spotify";
      spLink.href = item.spotifyUrl;
      spLink.target = "_blank";
      spLink.rel = "noopener noreferrer";
      spLink.innerHTML = `${SEARCH_SOURCE_ICONS.spotify}<span>Spotify</span>`;
      actions.append(spLink);
    }
    if (item.appleUrl) {
      const apLink = document.createElement("a");
      apLink.className = "field-action-button search-ext-link is-apple";
      apLink.href = item.appleUrl;
      apLink.target = "_blank";
      apLink.rel = "noopener noreferrer";
      apLink.innerHTML = `${SEARCH_SOURCE_ICONS.apple}<span>Apple</span>`;
      actions.append(apLink);
    } else if (item.source === "deezer" && item.externalUrl) {
      const dzLink = document.createElement("a");
      dzLink.className = "field-action-button search-ext-link is-deezer";
      dzLink.href = item.externalUrl;
      dzLink.target = "_blank";
      dzLink.rel = "noopener noreferrer";
      dzLink.innerHTML = `${SEARCH_SOURCE_ICONS.deezer}<span>Deezer</span>`;
      actions.append(dzLink);
    } else if (item.externalUrl && !item.spotifyUrl) {
      const webLink = document.createElement("a");
      webLink.className = "field-action-button search-ext-link is-archive";
      webLink.href = item.externalUrl;
      webLink.target = "_blank";
      webLink.rel = "noopener noreferrer";
      webLink.innerHTML = `${SEARCH_SOURCE_ICONS.archive}<span>Web</span>`;
      actions.append(webLink);
    }

    li.append(img, meta, actions);
    return li;
  }));
}

async function searchAppleMusicDirect(query) {
  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=10`);
    if (!res.ok) return [];
    const data = JSON.parse(await res.text());
    return (data.results || []).filter((s) => s.trackName).map((s) => {
      const title = s.trackName;
      const artist = s.artistName || "";
      const safeFile = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "preview"}.m4a`;
      return {
        id: `apple:${s.trackId}`,
        source: "apple",
        sourceLabel: "Apple Music",
        title,
        artist,
        album: s.collectionName || "",
        artworkUrl: s.artworkUrl100 ? s.artworkUrl100.replace(/100x100bb/i, "1000x1000bb") : null,
        previewUrl: s.previewUrl || null,
        proxyUrl: s.previewUrl ? `/api/proxy-audio?url=${encodeURIComponent(s.previewUrl)}` : null,
        downloadFilename: safeFile,
        durationSec: s.previewUrl ? 30 : Math.round((s.trackTimeMillis || 0) / 1000) || null,
        appleUrl: s.trackViewUrl || null,
        spotifyUrl: `https://open.spotify.com/search/${encodeURIComponent(`${title} ${artist}`.trim())}`,
        externalUrl: s.trackViewUrl || null,
        mimeType: "audio/mp4",
      };
    });
  } catch {
    return [];
  }
}

async function searchMusicCatalog(query) {
  const q = String(query || "").trim();
  if (!q) return;
  const panel = document.querySelector("#captureSearchResults");
  const originalLabel = studio.scanSourceUrlButton.innerHTML;
  studio.scanSourceUrlButton.disabled = true;
  studio.scanSourceUrlButton.classList.add("is-loading");
  studio.scanSourceUrlButton.textContent = "Searching…";
  try {
    const [serverRes, directApple] = await Promise.all([
      fetch(`/api/search?q=${encodeURIComponent(q)}`),
      searchAppleMusicDirect(q),
    ]);
    const payload = await serverRes.json().catch(() => ({}));
    if (!serverRes.ok && !directApple.length) throw new Error(payload.error || `Search returned ${serverRes.status}`);
    const serverResults = Array.isArray(payload.results) ? payload.results : [];
    const hasServerApple = serverResults.some((item) => item.source === "apple");
    const rawCombined = hasServerApple ? serverResults : [...directApple, ...serverResults];
    const merged = [];
    const seen = new Map();
    for (const item of rawCombined) {
      const key = `${String(item.title || "").toLowerCase().replace(/[^a-z0-9]/g, "")}|${String(item.artist || "").toLowerCase().replace(/[^a-z0-9]/g, "")}`;
      if (seen.has(key)) {
        const existing = seen.get(key);
        if (!existing.previewUrl && item.previewUrl) {
          existing.previewUrl = item.previewUrl;
          existing.proxyUrl = item.proxyUrl;
        }
        if (!existing.appleUrl && item.appleUrl) existing.appleUrl = item.appleUrl;
        if (!existing.spotifyUrl && item.spotifyUrl) existing.spotifyUrl = item.spotifyUrl;
        continue;
      }
      seen.set(key, item);
      merged.push(item);
    }
    captureSearchResultsState = merged.slice(0, 28);
    captureSearchSourceFilter = "all";
    document.querySelectorAll("[data-search-source]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.searchSource === "all");
    });
    if (panel) panel.hidden = false;
    renderCaptureSearchResults();
    studio.activeSourceTitle.textContent = `Search: “${q}” · ${captureSearchResultsState.length} match${captureSearchResultsState.length === 1 ? "" : "es"}`;
    if (!captureSearchResultsState.length) {
      studioToast(`No music results found for "${q}".`);
    }
  } catch (error) {
    studioToast(`Could not search: ${error.message}`);
  } finally {
    studio.scanSourceUrlButton.disabled = false;
    studio.scanSourceUrlButton.classList.remove("is-loading");
    studio.scanSourceUrlButton.innerHTML = originalLabel;
  }
}

document.querySelectorAll("[data-search-source]").forEach((btn) => {
  btn.addEventListener("click", () => {
    captureSearchSourceFilter = btn.dataset.searchSource || "all";
    document.querySelectorAll("[data-search-source]").forEach((el) => {
      el.classList.toggle("is-active", el === btn);
    });
    renderCaptureSearchResults();
  });
});

document.querySelector("#clearCaptureSearchButton")?.addEventListener("click", () => {
  captureSearchResultsState = [];
  const panel = document.querySelector("#captureSearchResults");
  if (panel) panel.hidden = true;
  studio.activeSourceTitle.textContent = "Search any song or artist · or paste a music URL";
});

studio.sourcePickerForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = studio.sourceUrlInput.value.trim();
  if (!value) {
    studioToast("Type a song or artist to search, or paste a music URL.");
    studio.sourceUrlInput.focus();
    return;
  }
  if (looksLikeWebUrl(value)) {
    scanDynamicSourceUrl(value);
  } else {
    searchMusicCatalog(value);
  }
});

studio.openSourceTabButton?.addEventListener("click", () => {
  const raw = studio.sourceUrlInput.value.trim();
  if (!raw) {
    studioToast("Enter a URL first, or click “Record open tab” to capture any tab you already have open.");
    studio.sourceUrlInput.focus();
    return;
  }
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  studio.sourceUrlInput.value = normalized;
  studio.activeSourceTitle.textContent = `${new URL(normalized).hostname} · opened in tab`;
  window.open(normalized, "_blank", "noopener");
});

studio.quickCaptureTabButton?.addEventListener("click", () => {
  studio.recordModeButton?.click();
  studio.startCaptureButton?.click();
});

studio.downloadAllButton?.addEventListener("click", async (event) => {
  if (!studioState.discoveredSource?.tracks?.length) return;
  event.preventDefault();
  studioToast("Packaging discovered tracks into a ZIP…");
  try {
    const res = await fetch("/api/zip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: studioState.discoveredSource.sourceTitle,
        tracks: studioState.discoveredSource.tracks.map((item) => ({ filename: item.filename, url: item.url })),
      }),
    });
    if (!res.ok) throw new Error(`ZIP returned ${res.status}`);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${(studioState.discoveredSource.sourceTitle || "source-tracks").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 48)}.zip`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    studioToast(`Could not package ZIP: ${error.message}`);
  }
});

studio.saveTakeToLibraryButton?.addEventListener("click", async () => {
  const latest = window.rynellLatestRecording;
  if (!latest?.blob) {
    studioToast("Record a take first before saving to the library.");
    return;
  }
  const origLabel = studio.saveTakeToLibraryButton.textContent;
  studio.saveTakeToLibraryButton.disabled = true;
  studio.saveTakeToLibraryButton.classList.add("is-loading");
  studio.saveTakeToLibraryButton.textContent = "Saving…";
  try {
    const file = new File([latest.blob], latest.filename || `rynell-recording-${Date.now()}.webm`, { type: latest.blob.type || "audio/webm" });
    const saved = await addFileToSavedLibrary(file, "recorded");
    if (saved) studioToast(`Saved recording "${saved.title}" to your Cloudflare D1 library.`);
  } catch (error) {
    studioToast(`Could not save recording to library: ${error.message}`);
  } finally {
    studio.saveTakeToLibraryButton.disabled = false;
    studio.saveTakeToLibraryButton.classList.remove("is-loading");
    studio.saveTakeToLibraryButton.textContent = origLabel;
  }
});

function initDevHotReload() {
  const host = window.location.hostname;
  if (host !== "localhost" && host !== "127.0.0.1") return;
  if (typeof window.EventSource !== "function") return;

  const endpoints = window.location.port === "8787"
    ? ["http://127.0.0.1:4179/__hot-reload", "/__hot-reload"]
    : ["/__hot-reload", "http://127.0.0.1:4179/__hot-reload"];
  let index = 0;
  let lastBootId = null;
  let source = null;

  const swapStylesheets = (changedFile) => {
    const stamp = Date.now();
    let swapped = false;
    document.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
      const href = link.getAttribute("href");
      if (!href) return;
      const url = new URL(href, window.location.href);
      if (!changedFile || url.pathname === changedFile) {
        url.searchParams.set("hot", String(stamp));
        link.href = url.href;
        swapped = true;
      }
    });
    if (!swapped) window.location.reload();
  };

  const connect = () => {
    const endpoint = endpoints[index];
    if (!endpoint) return;
    source = new EventSource(endpoint);
    source.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "connected") {
          if (lastBootId && data.bootId && data.bootId !== lastBootId) {
            window.location.reload();
          }
          if (data.bootId) lastBootId = data.bootId;
          return;
        }
        if (data.type === "css") {
          swapStylesheets(data.file);
        } else if (data.type === "reload") {
          window.location.reload();
        }
      } catch {
        // Ignore malformed SSE payloads.
      }
    };
    source.onerror = () => {
      if (source.readyState === EventSource.CLOSED && index + 1 < endpoints.length) {
        source.close();
        index += 1;
        connect();
      }
    };
  };

  connect();
}

function initNowPlayingStage() {
  const dialog = document.querySelector("#nowPlayingStage");
  const openBtn = document.querySelector("#openStageButton");
  const closeBtn = document.querySelector("#closeStageButton");
  const fullscreenBtn = document.querySelector("#stageFullscreenButton");
  const lyricsBtn = document.querySelector("#stageLyricsButton");
  const lyricsPanel = document.querySelector("#stageLyricsPanel");
  const lyricsCopy = document.querySelector("#stageLyricsCopy");
  const lyricsLanguage = document.querySelector("#stageLyricsLanguage");
  const lyricsCueEl = document.querySelector("#stageLyricsCue");
  const lyricsSyncWrap = document.querySelector("#stageLyricsSync");
  const lyricsSlowerBtn = document.querySelector("#stageLyricsSlower");
  const lyricsOffsetBtn = document.querySelector("#stageLyricsOffset");
  const lyricsFasterBtn = document.querySelector("#stageLyricsFaster");
  const shell = document.querySelector("#stageShell");
  const backdrop = document.querySelector("#stageBackdrop");
  const artworkImg = document.querySelector("#stageArtworkImg");
  const counterEl = document.querySelector("#stageTrackCounter");
  const titleEl = document.querySelector("#stageTrackTitle");
  const waveCanvas = document.querySelector("#stageWaveformCanvas");
  const haloCanvas = document.querySelector("#stageHaloCanvas");
  const weatherCanvas = document.querySelector("#stageWeatherCanvas");
  const timeCurrentEl = document.querySelector("#stageTimeCurrent");
  const timeTotalEl = document.querySelector("#stageTimeTotal");
  const progressTrack = document.querySelector("#stageProgressTrack");
  const progressFill = document.querySelector("#stageProgressFill");
  const prevBtn = document.querySelector("#stagePrevButton");
  const restartBtn = document.querySelector("#stageRestartButton");
  const playBtn = document.querySelector("#stagePlayButton");
  const nextBtn = document.querySelector("#stageNextButton");
  const modeButtons = [...document.querySelectorAll("[data-stage-mode-choice]")];
  const weatherButtons = [...document.querySelectorAll("[data-stage-weather-choice]")];
  if (!dialog || !openBtn || !waveCanvas || !haloCanvas) return;

  const waveCtx = waveCanvas.getContext("2d");
  const haloCtx = haloCanvas.getContext("2d");
  const weatherCtx = weatherCanvas ? weatherCanvas.getContext("2d") : null;
  let rafId = null;
  let hudTimer = null;
  let smoothBeat = 0;
  let rollingBass = 0.08;
  let lastBeatTime = 0;
  let lyricsVisible = false;
  let renderedLyricsKey = "";
  let renderedLyricsTrackId = "";
  let lyricsSourceCopy = "";
  let lyricsSourceSections = [];
  let lyricsSyncOffset = 0;
  let lyricsCueModel = null;
  let lastActiveLyricsLine = -1;
  let lastActiveLyricsWord = -1;
  const LYRICS_OFFSET_STORAGE_KEY = "rynell.lyricsSyncOffsets";
  const readStoredLyricsOffset = (trackId) => {
    if (!trackId) return 0;
    try {
      const map = JSON.parse(window.localStorage.getItem(LYRICS_OFFSET_STORAGE_KEY) || "{}");
      const val = Number(map?.[trackId]);
      return Number.isFinite(val) ? Math.max(-30, Math.min(30, val)) : 0;
    } catch {
      return 0;
    }
  };
  const saveStoredLyricsOffset = (trackId, val) => {
    if (!trackId) return;
    try {
      const map = JSON.parse(window.localStorage.getItem(LYRICS_OFFSET_STORAGE_KEY) || "{}");
      map[trackId] = Number(val.toFixed(1));
      window.localStorage.setItem(LYRICS_OFFSET_STORAGE_KEY, JSON.stringify(map));
    } catch {}
  };
  const updateLyricsOffsetUi = () => {
    if (!lyricsOffsetBtn) return;
    const rounded = Math.round(lyricsSyncOffset * 10) / 10;
    const sign = rounded > 0 ? "+" : "";
    lyricsOffsetBtn.textContent = `${sign}${rounded.toFixed(1)}s`;
    lyricsOffsetBtn.classList.toggle("is-shifted", Math.abs(rounded) >= 0.05);
  };
  const nudgeLyricsOffset = (delta) => {
    lyricsSyncOffset = Math.max(-30, Math.min(30, Math.round((lyricsSyncOffset + delta) * 10) / 10));
    saveStoredLyricsOffset(renderedLyricsTrackId, lyricsSyncOffset);
    updateLyricsOffsetUi();
    lastActiveLyricsLine = -1;
    const { active: player } = getDeckPlayers();
    if (player) syncLyricsToPlayback(player);
  };
  lyricsSlowerBtn?.addEventListener("click", () => nudgeLyricsOffset(-0.5));
  lyricsFasterBtn?.addEventListener("click", () => nudgeLyricsOffset(0.5));
  lyricsOffsetBtn?.addEventListener("click", () => {
    lyricsSyncOffset = 0;
    saveStoredLyricsOffset(renderedLyricsTrackId, 0);
    updateLyricsOffsetUi();
    lastActiveLyricsLine = -1;
    const { active: player } = getDeckPlayers();
    if (player) syncLyricsToPlayback(player);
  });
  const rings = [];
  const splashes = [];

  // Organic weather particle pools (initialized lazily)
  const snowFlakes = Array.from({ length: 95 }, () => {
    const depth = Math.random(); // 0 = far/tiny, 1 = near/bokeh
    return {
      x: Math.random(),
      y: Math.random(),
      depth,
      radius: 0.9 + depth * depth * 5.2,
      speedY: 0.00045 + depth * 0.00145,
      swayAmp: 0.00025 + Math.random() * 0.00065,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.22 + depth * 0.52,
    };
  });
  const rainDrops = Array.from({ length: 115 }, () => {
    const depth = Math.random();
    return {
      x: Math.random(),
      y: Math.random(),
      depth,
      len: 14 + depth * 24,
      speedY: 0.011 + depth * 0.016,
      alpha: 0.09 + depth * 0.2,
    };
  });
  const rainRipples = [];

  const setWeather = (weather) => {
    const valid = ["none", "aurora", "snow", "rain"].includes(weather) ? weather : "none";
    dialog.dataset.stageWeather = valid;
    for (const btn of weatherButtons) {
      const active = btn.dataset.stageWeatherChoice === valid;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    }
    const selectEl = document.querySelector("#stageWeatherSelect");
    if (selectEl) selectEl.value = valid;
    try {
      window.localStorage.setItem("rynell.stageWeather", valid);
    } catch {
      // Ignore storage restrictions.
    }
  };
  window.setRecorderStageWeather = setWeather;
  try {
    setWeather(window.localStorage.getItem("rynell.stageWeather") || "none");
  } catch {
    setWeather("none");
  }
  for (const btn of weatherButtons) {
    btn.addEventListener("click", () => setWeather(btn.dataset.stageWeatherChoice));
  }

  const drawWeatherOverlay = (now, beat, energy, dpr) => {
    if (!weatherCanvas || !weatherCtx) return;
    const weather = dialog.dataset.stageWeather || "none";
    const ww = Math.max(1, Math.floor(weatherCanvas.clientWidth * dpr));
    const wh = Math.max(1, Math.floor(weatherCanvas.clientHeight * dpr));
    if (weatherCanvas.width !== ww || weatherCanvas.height !== wh) {
      weatherCanvas.width = ww;
      weatherCanvas.height = wh;
    }
    weatherCtx.clearRect(0, 0, ww, wh);
    if (weather === "none") return;

    const t = now * 0.001;
    if (weather === "aurora") {
      // Seamless silk-ribbon Aurora Borealis strictly in the upper sky (0% -> 48% height), zero vertical slice lines
      weatherCtx.save();
      weatherCtx.globalCompositeOperation = "screen";
      const curtains = [
        { baseY: 0.14, height: 0.28, freq: 2.1, speed: 0.22, phase: 0.0, core: "rgba(76, 224, 179, 0.34)", tip: "rgba(125, 91, 166, 0.18)" },
        { baseY: 0.20, height: 0.25, freq: 2.9, speed: -0.17, phase: 2.1, core: "rgba(145, 189, 181, 0.30)", tip: "rgba(88, 130, 193, 0.15)" },
        { baseY: 0.10, height: 0.23, freq: 1.6, speed: 0.14, phase: 4.3, core: "rgba(47, 198, 152, 0.26)", tip: "rgba(154, 106, 176, 0.14)" },
      ];
      const steps = 48;
      const glowBoost = 0.78 + energy * 0.38 + beat * 0.24;

      for (const c of curtains) {
        const topPts = [];
        const botPts = [];
        let minTop = wh;
        let maxBot = 0;

        for (let i = 0; i <= steps; i += 1) {
          const u = i / steps;
          const x = u * ww;
          const edgeFade = Math.sin(u * Math.PI);
          const waveY = (c.baseY + Math.sin(u * Math.PI * c.freq + t * c.speed + c.phase) * 0.06 + Math.cos(u * 4.5 - t * 0.18) * 0.025) * wh;
          const bandH = c.height * wh * (0.45 + 0.55 * edgeFade) * (0.85 + 0.2 * Math.sin(u * 8 + t * c.speed * 3 + c.phase)) * (0.92 + beat * 0.15);
          const topY = Math.max(0, waveY - bandH * 0.35);
          const botY = Math.min(wh * 0.52, topY + bandH);
          if (topY < minTop) minTop = topY;
          if (botY > maxBot) maxBot = botY;
          topPts.push([x, topY]);
          botPts.push([x, botY]);
        }

        const grad = weatherCtx.createLinearGradient(0, minTop, 0, Math.max(minTop + 1, maxBot));
        grad.addColorStop(0, "rgba(0, 0, 0, 0)");
        grad.addColorStop(0.26, c.tip);
        grad.addColorStop(0.62, c.core);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        weatherCtx.beginPath();
        weatherCtx.moveTo(topPts[0][0], topPts[0][1]);
        for (let i = 1; i < topPts.length; i += 1) {
          weatherCtx.lineTo(topPts[i][0], topPts[i][1]);
        }
        for (let i = botPts.length - 1; i >= 0; i -= 1) {
          weatherCtx.lineTo(botPts[i][0], botPts[i][1]);
        }
        weatherCtx.closePath();
        weatherCtx.globalAlpha = Math.min(1, glowBoost);
        weatherCtx.fillStyle = grad;
        weatherCtx.fill();
      }
      weatherCtx.restore();
      return;
    }

    if (weather === "snow") {
      // Soft 3-plane camera-lens bokeh snow with gentle sinusoidal wind sway
      const gust = Math.sin(t * 0.35) * 0.00045 + beat * 0.0003;
      for (const f of snowFlakes) {
        f.y += f.speedY * (0.92 + energy * 0.25);
        f.x += Math.sin(t * 0.8 + f.swayPhase) * f.swayAmp + gust * (0.4 + f.depth);
        if (f.y > 1.03) { f.y = -0.03; f.x = Math.random(); }
        if (f.x > 1.03) f.x = -0.03;
        if (f.x < -0.03) f.x = 1.03;

        const px = f.x * ww;
        const py = f.y * wh;
        const r = f.radius * dpr;
        const grad = weatherCtx.createRadialGradient(px, py, 0, px, py, r * 1.9);
        grad.addColorStop(0, `rgba(255, 248, 238, ${f.alpha})`);
        grad.addColorStop(0.55, `rgba(245, 235, 220, ${(f.alpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, "rgba(245, 235, 220, 0)");
        weatherCtx.fillStyle = grad;
        weatherCtx.beginPath();
        weatherCtx.arc(px, py, r * 1.9, 0, Math.PI * 2);
        weatherCtx.fill();
      }
      return;
    }

    if (weather === "rain") {
      // Fine slanted Nordic night rain streaks + subtle lower-edge mist ripples
      weatherCtx.lineCap = "round";
      const slantX = -0.17;
      for (const d of rainDrops) {
        d.y += d.speedY * (0.95 + energy * 0.18);
        d.x += d.speedY * slantX * 0.65;
        if (d.y > 1.04) {
          if (Math.random() < 0.18 && rainRipples.length < 18) {
            rainRipples.push({ x: d.x, y: 0.84 + Math.random() * 0.13, r: 2, alpha: 0.26 });
          }
          d.y = -0.05 - Math.random() * 0.08;
          d.x = Math.random() * 1.15;
        }
        const x1 = d.x * ww;
        const y1 = d.y * wh;
        const len = d.len * dpr;
        weatherCtx.strokeStyle = `rgba(235, 238, 242, ${d.alpha})`;
        weatherCtx.lineWidth = (0.7 + d.depth * 0.7) * dpr;
        weatherCtx.beginPath();
        weatherCtx.moveTo(x1, y1);
        weatherCtx.lineTo(x1 + len * slantX, y1 + len);
        weatherCtx.stroke();
      }
      for (let i = rainRipples.length - 1; i >= 0; i -= 1) {
        const rp = rainRipples[i];
        rp.r += 0.45 * dpr;
        rp.alpha *= 0.94;
        if (rp.alpha < 0.015) {
          rainRipples.splice(i, 1);
          continue;
        }
        weatherCtx.strokeStyle = `rgba(245, 235, 220, ${rp.alpha.toFixed(3)})`;
        weatherCtx.lineWidth = 1 * dpr;
        weatherCtx.beginPath();
        weatherCtx.ellipse(rp.x * ww, rp.y * wh, rp.r * 2.2, rp.r * 0.55, 0, 0, Math.PI * 2);
        weatherCtx.stroke();
      }
    }
  };

  const spawnBeatSplashes = (intensity, waveOriginY = 0.74) => {
    const scale = Math.max(0, Number(studioState.settings.splashIntensity) || 0) / 100;
    if (scale <= 0) return;
    const count = Math.max(2, Math.round((10 + intensity * 18) * scale));
    const palette = ["#FF742E", "#FF8F57", "#F5EBDC", "#91BDB5"];
    for (let i = 0; i < count; i += 1) {
      const spreadX = 0.32 + Math.random() * 0.36;
      const angle = -Math.PI * (0.12 + Math.random() * 0.76);
      const speed = (0.0028 + Math.random() * 0.0075) * (0.75 + intensity * 0.85);
      splashes.push({
        x: spreadX,
        y: waveOriginY + (Math.random() - 0.5) * 0.05,
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1.15 : 0.85),
        vy: Math.sin(angle) * speed * 1.35,
        radius: (2.2 + Math.random() * (4.5 + intensity * 4.5)) * Math.min(1.35, 0.7 + scale * 0.45),
        alpha: 0.78 + Math.random() * 0.22,
        color: palette[Math.floor(Math.random() * palette.length)],
        drag: 0.968 + Math.random() * 0.015,
      });
    }
    if (splashes.length > 160) splashes.splice(0, splashes.length - 160);
  };

  const formatSec = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const total = Math.floor(sec);
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  };

  const setMode = (mode) => {
    const valid = ["cinema", "waveform", "halo"].includes(mode) ? mode : "cinema";
    dialog.dataset.stageMode = valid;
    for (const btn of modeButtons) {
      const active = btn.dataset.stageModeChoice === valid;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    }
    try {
      window.localStorage.setItem("rynell.stageMode", valid);
    } catch {
      // Ignore storage restrictions.
    }
  };
  try {
    setMode(window.localStorage.getItem("rynell.stageMode") || "cinema");
  } catch {
    setMode("cinema");
  }
  for (const btn of modeButtons) {
    btn.addEventListener("click", () => setMode(btn.dataset.stageModeChoice));
  }

  const lyricsForRow = (row) => {
    const sameOpenProject = Boolean(
      row?.dataset.projectId
      && studioState.currentProjectId
      && row.dataset.projectId === studioState.currentProjectId
    );
    const liveLyrics = sameOpenProject ? (studio.lyrics?.value || "").trim() : "";
    const liveSections = sameOpenProject && Array.isArray(studioState.sections) && studioState.sections.length
      ? studioState.sections.map((sec) => ({
        name: String(sec?.name || "").trim(),
        role: String(sec?.role || "").trim(),
        duration: Math.max(1, Number(sec?.duration) || 12),
        lyrics: String(sec?.lyrics || ""),
      }))
      : [];
    const savedSections = Array.isArray(row?.stageLyricSections) ? row.stageLyricSections : [];
    return {
      copy: liveLyrics || String(row?.stageLyrics || "").trim(),
      language: sameOpenProject
        ? (studioState.lyricsDraftedLanguage || studio.language?.value || "")
        : String(row?.stageLyricLanguage || "").trim(),
      sections: liveSections.length ? liveSections : savedSections,
    };
  };

  const isBracketHeading = (line) => /^\[[^\]]+\]$/.test(String(line || "").trim());

  const buildLyricsCueModel = (copy, duration, sections = []) => {
    const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 60;
    const cues = [];
    const renderItems = []; // { kind: "heading", text } | { kind: "line", cue }

    const hasTimedSections = Array.isArray(sections)
      && sections.length > 0
      && sections.some((sec) => String(sec?.lyrics || "").split(/\r?\n/).some((l) => l.trim() && !isBracketHeading(l)));

    if (hasTimedSections) {
      const totalPlanned = Math.max(
        1,
        sections.reduce((sum, sec) => sum + Math.max(1, Number(sec?.duration) || 12), 0),
      );
      const scale = safeDuration / totalPlanned;
      let cursor = 0;

      for (const sec of sections) {
        const secDur = Math.max(1, Number(sec?.duration) || 12) * scale;
        const secStart = cursor;
        const secEnd = secStart + secDur;
        cursor = secEnd;

        const sungLines = String(sec?.lyrics || "")
          .split(/\r?\n/)
          .map((t) => t.replace(/\*\*([^*\n]+)\*\*/g, "$1").trim())
          .filter((t) => t && !isBracketHeading(t));

        if (!sungLines.length) continue;

        if (sec?.name) {
          renderItems.push({ kind: "heading", text: `[${sec.name}]`, start: secStart });
        }

        // Natural vocal entrance after section boundary & breath before next block
        const leadIn = Math.min(2.2, Math.max(0.6, secDur * 0.08));
        const tailOut = Math.min(1.5, Math.max(0.4, secDur * 0.06));
        const vocalStart = secStart + leadIn;
        const vocalSpan = Math.max(1, secDur - leadIn - tailOut);

        const lineInfos = sungLines.map((text) => {
          const words = text.match(/\S+/g) || [text];
          const weight = Math.max(4, text.replace(/\s+/g, "").length + words.length * 2);
          return { text, words, weight };
        });
        const totalWeight = Math.max(1, lineInfos.reduce((sum, l) => sum + l.weight, 0));
        let lineCursor = vocalStart;

        for (const line of lineInfos) {
          const lineDuration = vocalSpan * (line.weight / totalWeight);
          const sungDuration = lineDuration * 0.94;
          const wordWeights = line.words.map((w) => Math.max(2, w.length + 1));
          const wordWeightSum = Math.max(1, wordWeights.reduce((a, b) => a + b, 0));
          let wordCursor = lineCursor;
          const words = line.words.map((word, wordIndex) => {
            const wDur = sungDuration * (wordWeights[wordIndex] / wordWeightSum);
            const wStart = wordCursor;
            wordCursor += wDur;
            return { text: word, start: wStart, end: wordCursor };
          });
          const cue = {
            text: line.text,
            start: lineCursor,
            end: lineCursor + lineDuration,
            words,
            lineIndex: cues.length,
          };
          cues.push(cue);
          renderItems.push({ kind: "line", cue });
          lineCursor += lineDuration;
        }
      }
    } else {
      const rawLines = String(copy || "")
        .split(/\r?\n/)
        .map((text) => text.trim())
        .filter(Boolean);
      const introPad = Math.min(14, safeDuration * 0.08);
      const outroPad = Math.min(14, safeDuration * 0.08);
      const usableSpan = Math.max(4, safeDuration - introPad - outroPad);
      const sungRaw = rawLines.filter((l) => !isBracketHeading(l));
      const totalWeight = Math.max(
        1,
        sungRaw.reduce((sum, text) => {
          const words = text.match(/\S+/g) || [text];
          return sum + Math.max(4, text.replace(/\s+/g, "").length + words.length * 2);
        }, 0),
      );
      let cursor = introPad;
      for (const text of rawLines) {
        if (isBracketHeading(text)) {
          renderItems.push({ kind: "heading", text, start: cursor });
          continue;
        }
        const wordsArr = text.match(/\S+/g) || [text];
        const weight = Math.max(4, text.replace(/\s+/g, "").length + wordsArr.length * 2);
        const lineDuration = usableSpan * (weight / totalWeight);
        const sungDuration = lineDuration * 0.94;
        const wordWeights = wordsArr.map((w) => Math.max(2, w.length + 1));
        const wordWeightSum = Math.max(1, wordWeights.reduce((a, b) => a + b, 0));
        let wordCursor = cursor;
        const words = wordsArr.map((word, wordIndex) => {
          const wDur = sungDuration * (wordWeights[wordIndex] / wordWeightSum);
          const wStart = wordCursor;
          wordCursor += wDur;
          return { text: word, start: wStart, end: wordCursor };
        });
        const cue = {
          text,
          start: cursor,
          end: cursor + lineDuration,
          words,
          lineIndex: cues.length,
        };
        cues.push(cue);
        renderItems.push({ kind: "line", cue });
        cursor += lineDuration;
      }
    }

    lyricsCopy.replaceChildren();
    const lineNodes = [];
    const wordNodes = [];
    for (const item of renderItems) {
      if (item.kind === "heading") {
        const headingNode = document.createElement("div");
        headingNode.className = "stage-lyrics-section-label";
        headingNode.textContent = item.text;
        headingNode.addEventListener("click", () => {
          const { active: activePlayer } = getDeckPlayers();
          if (activePlayer && Number.isFinite(activePlayer.duration) && activePlayer.duration > 0) {
            activePlayer.currentTime = Math.max(0, Math.min(activePlayer.duration - 0.1, item.start));
            syncLyricsToPlayback(activePlayer);
          }
        });
        lyricsCopy.append(headingNode);
        continue;
      }
      const cue = item.cue;
      const lineNode = document.createElement("div");
      lineNode.className = "stage-lyrics-line";
      lineNode.dataset.lineIdx = String(cue.lineIndex);
      for (const [wordIndex, word] of cue.words.entries()) {
        const wordNode = document.createElement("span");
        wordNode.className = "stage-lyrics-word";
        wordNode.dataset.wordIdx = String(wordIndex);
        wordNode.textContent = word.text;
        lineNode.append(wordNode);
        if (wordIndex < cue.words.length - 1) lineNode.append(document.createTextNode(" "));
        wordNodes.push(wordNode);
      }
      lyricsCopy.append(lineNode);
      lineNode.addEventListener("click", () => {
        const { active: activePlayer } = getDeckPlayers();
        if (activePlayer && Number.isFinite(activePlayer.duration) && activePlayer.duration > 0) {
          activePlayer.currentTime = Math.max(0, Math.min(activePlayer.duration - 0.1, cue.start - lyricsSyncOffset));
          syncLyricsToPlayback(activePlayer);
        }
      });
      lineNodes.push(lineNode);
    }
    const ball = document.createElement("span");
    ball.className = "stage-lyrics-ball";
    ball.setAttribute("aria-hidden", "true");
    lyricsCopy.append(ball);
    return { copy, duration: safeDuration, cues, lineNodes, wordNodes, ball };
  };

  const syncLyricsToPlayback = (player) => {
    if (!lyricsVisible || !lyricsSourceCopy || !player) return;
    const duration = Number.isFinite(player.duration) && player.duration > 0 ? player.duration : 60;
    if (!lyricsCueModel || Math.abs(lyricsCueModel.duration - duration) > 0.25) {
      lyricsCueModel = buildLyricsCueModel(lyricsSourceCopy, duration, lyricsSourceSections);
      lastActiveLyricsLine = -1;
      lastActiveLyricsWord = -1;
    }
    const rawTime = Math.max(0, Math.min(duration, Number(player.currentTime) || 0));
    const time = rawTime + lyricsSyncOffset;
    const cues = lyricsCueModel.cues;
    const activeCue = cues.find((cue) => time >= cue.start && time < cue.end) || null;
    const activeLine = activeCue?.lineIndex ?? -1;
    const activeWord = activeCue
      ? activeCue.words.findIndex((word, index) => time >= word.start && (time < word.end || index === activeCue.words.length - 1))
      : -1;

    // Show helpful countdown during instrumental intro or mid-track breaks
    if (lyricsCueEl) {
      if (activeCue) {
        lyricsCueEl.hidden = true;
      } else {
        const nextCue = cues.find((cue) => cue.start > time);
        if (nextCue) {
          const waitSec = Math.max(1, Math.ceil(nextCue.start - time));
          lyricsCueEl.textContent = `· Instrumental · vocals in ${formatSec(waitSec)}`;
          lyricsCueEl.hidden = false;
        } else if (cues.length && time >= cues[cues.length - 1].end) {
          lyricsCueEl.textContent = "· Instrumental outro";
          lyricsCueEl.hidden = false;
        } else {
          lyricsCueEl.hidden = true;
        }
      }
    }

    lyricsCueModel.lineNodes.forEach((node, index) => {
      const cue = cues[index];
      const isActive = index === activeLine;
      const isPast = Boolean(cue && time >= cue.end);
      node.classList.toggle("is-active", isActive);
      node.classList.toggle("is-past", !isActive && isPast);
      node.toggleAttribute("aria-current", isActive);
    });
    lyricsCueModel.wordNodes.forEach((node) => node.classList.remove("is-active"));
    const activeWordNode = activeCue && activeWord >= 0
      ? lyricsCueModel.lineNodes[activeLine]?.querySelectorAll(".stage-lyrics-word")[activeWord]
      : null;
    activeWordNode?.classList.add("is-active");

    if (activeLine >= 0 && activeLine !== lastActiveLyricsLine) {
      const lineNode = lyricsCueModel.lineNodes[activeLine];
      if (lineNode && lyricsPanel) {
        const panelRect = lyricsPanel.getBoundingClientRect();
        const lineRect = lineNode.getBoundingClientRect();
        const targetTop = Math.max(
          0,
          lyricsPanel.scrollTop + (lineRect.top - panelRect.top) - (lyricsPanel.clientHeight / 2) + (lineRect.height / 2),
        );
        lyricsPanel.scrollTo({
          top: targetTop,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
      }
      lastActiveLyricsLine = activeLine;
    }
    if (lyricsCueModel.ball && activeWordNode) {
      const copyRect = lyricsCopy.getBoundingClientRect();
      const wordRect = activeWordNode.getBoundingClientRect();
      lyricsCueModel.ball.style.opacity = "1";
      lyricsCueModel.ball.style.transform = `translate(${(wordRect.left - copyRect.left + wordRect.width / 2 - 7).toFixed(1)}px, ${(wordRect.top - copyRect.top - 10).toFixed(1)}px)`;
    } else if (lyricsCueModel.ball) {
      lyricsCueModel.ball.style.opacity = "0";
    }
    lastActiveLyricsWord = activeWord;
  };

  const syncLyrics = (row) => {
    if (!lyricsCopy || !lyricsPanel || !lyricsBtn) return;
    const { copy, language, sections } = lyricsForRow(row);
    const trackId = trackKeyForRow(row);
    const sectionsSig = sections.map((s) => `${s.name}:${s.duration}:${(s.lyrics || "").length}`).join("|");
    const trackKey = `${trackId}\n${copy}\n${language}\n${sectionsSig}`;
    if (renderedLyricsKey !== trackKey) {
      renderedLyricsKey = trackKey;
      renderedLyricsTrackId = trackId;
      lyricsSourceCopy = copy;
      lyricsSourceSections = sections;
      lyricsSyncOffset = readStoredLyricsOffset(trackId);
      updateLyricsOffsetUi();
      if (lyricsSyncWrap) lyricsSyncWrap.hidden = !copy;
      if (lyricsCueEl) lyricsCueEl.hidden = true;
      lyricsCueModel = null;
      lastActiveLyricsLine = -1;
      lastActiveLyricsWord = -1;
      lyricsCopy.textContent = copy || "No lyrics are available for this track.";
      if (lyricsLanguage) {
        lyricsLanguage.textContent = copy && language ? `· ${language}` : "";
      }
      lyricsPanel.scrollTop = 0;
    }
  };

  const setLyricsVisible = (visible) => {
    lyricsVisible = Boolean(visible);
    shell?.classList.toggle("is-lyrics-visible", lyricsVisible);
    if (lyricsPanel) lyricsPanel.hidden = !lyricsVisible;
    if (lyricsBtn) {
      lyricsBtn.setAttribute("aria-pressed", String(lyricsVisible));
      lyricsBtn.setAttribute("aria-label", lyricsVisible ? "Hide lyrics" : "Show lyrics");
      lyricsBtn.title = `${lyricsVisible ? "Hide" : "Show"} lyrics (L)`;
    }
    if (lyricsVisible) syncLyrics(studioState.activeLibraryRow || libraryTrackRows()[0]);
    revealHud();
  };

  const syncMeta = () => {
    const { active: player } = getDeckPlayers();
    const row = studioState.activeLibraryRow || libraryTrackRows()[0];
    const rows = libraryTrackRows();
    const index = row ? rows.indexOf(row) : 0;
    const title = row?.querySelector(".track-title strong")?.textContent || studio.deckTitle?.textContent || "Recorder Stage";
    const thumb = row?.querySelector(".track-thumb")?.getAttribute("src")
      || studio.deckThumb?.getAttribute("src")
      || "/thumbs/the-fiddles-last-bow.webp";
    const isPlaying = Boolean(player && !player.paused && !player.ended);

    if (artworkImg && artworkImg.getAttribute("src") !== thumb) artworkImg.src = thumb;
    if (backdrop) backdrop.style.backgroundImage = `url("${thumb}")`;
    if (titleEl) titleEl.textContent = title;
    if (counterEl) {
      const num = String(Math.max(1, index + 1)).padStart(2, "0");
      const total = String(Math.max(1, rows.length)).padStart(2, "0");
      counterEl.textContent = `${isPlaying ? "NOW PLAYING" : "PAUSED"} · ${num} / ${total}`;
    }
    if (playBtn) playBtn.innerHTML = isPlaying ? `${ICON_PAUSE_SVG} Pause` : `${ICON_PLAY_SVG} Play`;
    shell?.classList.toggle("is-paused", !isPlaying);
    syncLyrics(row);

    if (!dialog.hidden && row?.dataset.src && !decodedTrackCache.has(row.dataset.src)) {
      decodeLibraryTrack(row.dataset.src);
    }
  };
  window.syncNowPlayingStageMeta = syncMeta;

  const revealHud = () => {
    if (!shell) return;
    shell.classList.remove("is-hud-hidden");
    window.clearTimeout(hudTimer);
    const delay = Number(studioState.settings.hudHideDelay);
    const { active: player } = getDeckPlayers();
    if (delay > 0 && !dialog.hidden && player && !player.paused) {
      hudTimer = window.setTimeout(() => {
        const { active: livePlayer } = getDeckPlayers();
        if (!dialog.hidden && livePlayer && !livePlayer.paused) {
          shell.classList.add("is-hud-hidden");
        }
      }, delay);
    }
  };

  // Sample real-time PCM directly from decodedTrackCache (100% AirPlay-safe, no createMediaElementSource)
  const analyzeAudioAtTime = (now) => {
    const { active: player } = getDeckPlayers();
    const row = studioState.activeLibraryRow;
    const isPlaying = Boolean(player && !player.paused && !player.ended);
    const barCount = 84;
    const bars = new Float32Array(barCount);

    const decoded = row?.dataset.src ? decodedTrackCache.get(row.dataset.src) : null;
    if (decoded && isPlaying && Number.isFinite(player.currentTime)) {
      const channel = decoded.getChannelData(0);
      const sr = decoded.sampleRate;
      const centerSample = Math.floor(player.currentTime * sr);

      // 1-pole low-pass energy (~180 Hz) over a 42ms window for crisp kick/bass beat detection
      const winLen = Math.floor(sr * 0.042);
      const winStart = Math.max(0, Math.min(channel.length - winLen - 1, centerSample));
      let lp = 0;
      let bassSum = 0;
      let rmsSum = 0;
      const alpha = 0.06;
      for (let i = 0; i < winLen; i += 2) {
        const s = channel[winStart + i] || 0;
        lp += alpha * (s - lp);
        bassSum += lp * lp;
        rmsSum += s * s;
      }
      const bass = Math.sqrt(bassSum / Math.max(1, winLen / 2));
      const energy = Math.min(1, Math.sqrt(rmsSum / Math.max(1, winLen / 2)) * 2.8);
      rollingBass = rollingBass * 0.94 + bass * 0.06;

      if (bass > Math.max(0.055, rollingBass * 1.26) && now - lastBeatTime > 210) {
        smoothBeat = Math.min(1, Math.max(smoothBeat, Math.min(1, (bass / Math.max(0.04, rollingBass)) * 0.62)));
        lastBeatTime = now;
        rings.push({
          radius: 0.14,
          alpha: 0.68,
          color: rings.length % 3 === 0 ? "#91BDB5" : "#FF742E",
        });
        if (rings.length > 8) rings.shift();
        spawnBeatSplashes(smoothBeat);
      } else {
        smoothBeat *= 0.88;
      }

      // Live scrolling waveform window: 3.4 seconds centered on currentTime
      const spanSamples = Math.floor(sr * 3.4);
      const halfSpan = Math.floor(spanSamples / 2);
      const samplesPerBar = Math.max(1, Math.floor(spanSamples / barCount));
      const stride = Math.max(1, Math.floor(samplesPerBar / 24));
      for (let b = 0; b < barCount; b += 1) {
        const segStart = centerSample - halfSpan + b * samplesPerBar;
        let peak = 0;
        for (let k = 0; k < samplesPerBar; k += stride) {
          const idx = segStart + k;
          if (idx >= 0 && idx < channel.length) {
            const v = Math.abs(channel[idx]);
            if (v > peak) peak = v;
          }
        }
        // Subtle live punch inside the center marked fragment
        const distFromCenter = Math.abs(b / (barCount - 1) - 0.5);
        const boost = distFromCenter < 0.17 ? (1 + smoothBeat * 0.35) : 1;
        bars[b] = Math.min(1, Math.max(0.06, peak * 1.15 * boost));
      }
      return { bars, beat: smoothBeat, energy };
    }

    // Smooth breathing idle/loading fallback waveform
    const t = now * 0.0022;
    smoothBeat *= 0.9;
    const activeAmp = isPlaying ? 0.55 : 0.24;
    for (let b = 0; b < barCount; b += 1) {
      const norm = b / (barCount - 1);
      const env = Math.sin(norm * Math.PI);
      const wave = 0.5 + 0.5 * Math.sin(norm * 18 - t * (isPlaying ? 2.4 : 0.8)) * Math.cos(norm * 7 + t * 0.7);
      bars[b] = Math.max(0.07, env * (0.15 + wave * activeAmp));
    }
    return { bars, beat: isPlaying ? 0.12 + 0.08 * Math.sin(t * 2.6) : 0, energy: isPlaying ? 0.35 : 0.1 };
  };

  const drawFrame = (now) => {
    if (dialog.hidden) {
      rafId = null;
      return;
    }

    const { active: player } = getDeckPlayers();
    if (player && Number.isFinite(player.duration) && player.duration > 0) {
      const pct = Math.min(100, Math.max(0, (player.currentTime / player.duration) * 100));
      if (progressFill) progressFill.style.width = `${pct.toFixed(2)}%`;
      if (progressTrack) progressTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (timeCurrentEl) timeCurrentEl.textContent = formatSec(player.currentTime);
      if (timeTotalEl) timeTotalEl.textContent = formatSec(player.duration);
    }
    syncLyricsToPlayback(player);

    const { bars, beat, energy } = analyzeAudioAtTime(now);
    shell?.style.setProperty("--beat", beat.toFixed(3));
    shell?.style.setProperty("--energy", energy.toFixed(3));

    // 1. Draw atmospheric weather overlay (Aurora / Snow / Rain) & beat-synced Halo rings
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    drawWeatherOverlay(now, beat, energy, dpr);
    const hw = Math.max(1, Math.floor(haloCanvas.clientWidth * dpr));
    const hh = Math.max(1, Math.floor(haloCanvas.clientHeight * dpr));
    if (haloCanvas.width !== hw || haloCanvas.height !== hh) {
      haloCanvas.width = hw;
      haloCanvas.height = hh;
    }
    haloCtx.clearRect(0, 0, hw, hh);
    const mode = dialog.dataset.stageMode;
    const cx = hw / 2;
    const cy = hh * 0.41;
    const maxR = Math.min(hw, hh) * 0.52;
    for (let i = rings.length - 1; i >= 0; i -= 1) {
      const ring = rings[i];
      ring.radius += mode === "halo" ? 0.0085 : 0.0055;
      ring.alpha *= 0.965;
      if (ring.alpha < 0.015 || ring.radius > 1.05) {
        rings.splice(i, 1);
        continue;
      }
      const mult = mode === "halo" ? 1 : mode === "waveform" ? 0.35 : 0.22;
      haloCtx.beginPath();
      haloCtx.arc(cx, cy, ring.radius * maxR, 0, Math.PI * 2);
      haloCtx.strokeStyle = ring.color;
      haloCtx.globalAlpha = ring.alpha * mult;
      haloCtx.lineWidth = (mode === "halo" ? 3 : 2) * dpr;
      haloCtx.stroke();
    }

    // Draw beat-synced luminous splash droplets bursting upward from the waveform
    for (let i = splashes.length - 1; i >= 0; i -= 1) {
      const p = splashes[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + 0.00009;
      p.alpha *= 0.962;
      if (p.alpha < 0.02 || p.y > 1.05 || p.x < -0.05 || p.x > 1.05) {
        splashes.splice(i, 1);
        continue;
      }
      const px = p.x * hw;
      const py = p.y * hh;
      const pr = p.radius * dpr;
      const grad = haloCtx.createRadialGradient(px, py, 0, px, py, pr * 2.6);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, "rgba(255, 116, 46, 0)");
      haloCtx.globalAlpha = p.alpha * 0.85;
      haloCtx.fillStyle = grad;
      haloCtx.beginPath();
      haloCtx.arc(px, py, pr * 2.6, 0, Math.PI * 2);
      haloCtx.fill();

      haloCtx.globalAlpha = p.alpha;
      haloCtx.fillStyle = p.color;
      haloCtx.beginPath();
      haloCtx.arc(px, py, pr * 0.55, 0, Math.PI * 2);
      haloCtx.fill();
    }
    haloCtx.globalAlpha = 1;

    // 2. Draw Recorder Brand Guide v2 Marked-Fragment Waveform
    const ww = Math.max(1, Math.floor(waveCanvas.clientWidth * dpr));
    const wh = Math.max(1, Math.floor(waveCanvas.clientHeight * dpr));
    if (waveCanvas.width !== ww || waveCanvas.height !== wh) {
      waveCanvas.width = ww;
      waveCanvas.height = wh;
    }
    waveCtx.clearRect(0, 0, ww, wh);

    const padX = 16 * dpr;
    const topSpace = 18 * dpr;
    const botSpace = 12 * dpr;
    const drawW = ww - padX * 2;
    const drawH = wh - topSpace - botSpace;
    const midY = topSpace + drawH / 2;

    // Signature Studio Orange (#FF742E) marked-fragment selection box in the center
    const boxLeft = padX + drawW * 0.34;
    const boxRight = padX + drawW * 0.66;
    const boxW = boxRight - boxLeft;
    const boxPadY = Math.max(0, (4 - beat * 4) * dpr);
    const boxTop = topSpace + boxPadY;
    const boxH = drawH - boxPadY * 2;

    waveCtx.fillStyle = "#FF742E";
    waveCtx.fillRect(boxLeft, boxTop, boxW, boxH);

    // Vertical boundary lines + two circular orange selection handles on top
    const handleR = (5.2 + beat * 1.6) * dpr;
    const handleY = Math.max(handleR + 2 * dpr, boxTop - 4 * dpr);
    waveCtx.strokeStyle = "#FF742E";
    waveCtx.lineWidth = 2.2 * dpr;
    for (const x of [boxLeft, boxRight]) {
      waveCtx.beginPath();
      waveCtx.moveTo(x, handleY);
      waveCtx.lineTo(x, boxTop + boxH + 4 * dpr);
      waveCtx.stroke();

      waveCtx.beginPath();
      waveCtx.arc(x, handleY, handleR, 0, Math.PI * 2);
      waveCtx.fillStyle = "#FF742E";
      waveCtx.fill();
    }

    // Live vertical waveform bars: Cream (#F5EBDC) outside, Espresso (#281B16) inside the orange fragment
    const barStep = drawW / bars.length;
    const barW = Math.max(1.8 * dpr, barStep * 0.52);
    for (let i = 0; i < bars.length; i += 1) {
      const x = padX + i * barStep + (barStep - barW) / 2;
      const inBox = x + barW / 2 >= boxLeft + 2 * dpr && x + barW / 2 <= boxRight - 2 * dpr;
      const barH = Math.max(4 * dpr, bars[i] * (drawH * 0.84));
      waveCtx.fillStyle = inBox ? "#281B16" : "#F5EBDC";
      waveCtx.beginPath();
      waveCtx.roundRect(x, midY - barH / 2, barW, barH, barW / 2);
      waveCtx.fill();
    }

    rafId = window.requestAnimationFrame(drawFrame);
  };

  const openStage = () => {
    dialog.hidden = false;
    document.body.style.overflow = "hidden";
    syncMeta();
    revealHud();
    if (!rafId) rafId = window.requestAnimationFrame(drawFrame);
  };

  const getFullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;

  const syncFullscreenButton = () => {
    if (!fullscreenBtn) return;
    const isFs = Boolean(getFullscreenElement());
    fullscreenBtn.setAttribute("aria-pressed", String(isFs));
    fullscreenBtn.title = isFs ? "Exit fullscreen (F)" : "Enter fullscreen (F)";
    fullscreenBtn.innerHTML = isFs
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14h6v6m10-10h-6V4M14 10l7-7M10 14l-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  };

  const toggleStageFullscreen = async () => {
    if (getFullscreenElement()) {
      const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
      if (exitFn) await Promise.resolve(exitFn.call(document)).catch(() => {});
      return;
    }
    // Request fullscreen directly on #nowPlayingStage so ONLY the visualizer fills the display
    const reqFn = dialog.requestFullscreen || dialog.webkitRequestFullscreen;
    if (reqFn) {
      try {
        await Promise.resolve(reqFn.call(dialog));
      } catch {
        // Ignore if browser blocks fullscreen.
      }
    }
  };

  const closeStage = () => {
    window.clearTimeout(hudTimer);
    if (getFullscreenElement()) {
      const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
      if (exitFn) Promise.resolve(exitFn.call(document)).catch(() => {});
    }
    dialog.hidden = true;
    document.body.style.overflow = "";
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  openBtn.addEventListener("click", openStage);
  studio.deckStageExpandButton?.addEventListener("click", openStage);
  studio.deckMeta?.addEventListener("click", openStage);
  studio.deckMeta?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openStage();
    }
  });
  closeBtn?.addEventListener("click", closeStage);
  dialog.addEventListener("pointermove", revealHud);
  dialog.addEventListener("pointerdown", revealHud);

  document.addEventListener("fullscreenchange", syncFullscreenButton);
  document.addEventListener("webkitfullscreenchange", syncFullscreenButton);
  fullscreenBtn?.addEventListener("click", toggleStageFullscreen);
  lyricsBtn?.addEventListener("click", () => setLyricsVisible(!lyricsVisible));

  prevBtn?.addEventListener("click", () => stepLibraryTrack(-1));
  restartBtn?.addEventListener("click", () => window.restartCurrentLibraryTrack?.());
  nextBtn?.addEventListener("click", () => stepLibraryTrack(1));
  playBtn?.addEventListener("click", () => {
    const row = studioState.activeLibraryRow || libraryTrackRows()[0];
    if (row) playLibraryRow(row);
    revealHud();
  });

  progressTrack?.addEventListener("click", (event) => {
    const { active: player } = getDeckPlayers();
    if (!player || !Number.isFinite(player.duration) || player.duration <= 0) return;
    const rect = progressTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
    player.currentTime = ratio * player.duration;
  });

  window.addEventListener("keydown", (event) => {
    if (dialog.hidden) return;
    if ((event.key === " " || event.key === "Enter") && event.target instanceof HTMLButtonElement) return;
    if (event.key === "Escape" && !getFullscreenElement()) {
      event.preventDefault();
      closeStage();
    } else if (event.key === " ") {
      event.preventDefault();
      playBtn?.click();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepLibraryTrack(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepLibraryTrack(1);
    } else if (event.key === "1") {
      setMode("cinema");
    } else if (event.key === "2") {
      setMode("waveform");
    } else if (event.key === "3") {
      setMode("halo");
    } else if (event.key === "f" || event.key === "F") {
      toggleStageFullscreen();
    } else if (event.key === "l" || event.key === "L") {
      setLyricsVisible(!lyricsVisible);
    }
  });
}

function initGlobalPlaybackShortcuts() {
  window.addEventListener("keydown", (event) => {
    if (event.code !== "Space" && event.key !== " ") return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target instanceof HTMLElement) {
      const tag = target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || tag === "A" || target.isContentEditable) {
        return;
      }
    }
    const stage = document.querySelector("#nowPlayingStage");
    if (stage && !stage.hidden) return; // Handled by Stage keyboard listener
    event.preventDefault();
    const row = studioState.activeLibraryRow || libraryTrackRows()[0];
    if (row) playLibraryRow(row);
  });
}

function initSettingsPanel() {
  const dialog = document.querySelector("#settingsDialog");
  const openBtn = document.querySelector("#headerSettingsButton");
  const closeBtn = document.querySelector("#closeSettingsButton");
  const doneBtn = document.querySelector("#doneSettingsButton");
  const resetBtn = document.querySelector("#resetSettingsButton");
  const crossfadeRange = document.querySelector("#crossfadeDurationRange");
  const crossfadeValue = document.querySelector("#crossfadeDurationValue");
  const curveSelect = document.querySelector("#crossfadeCurveSelect");
  const dissolveRange = document.querySelector("#dissolveDurationRange");
  const dissolveValue = document.querySelector("#dissolveDurationValue");
  const keepAwakeCheckbox = document.querySelector("#keepAwakeCheckbox");
  const shuffleCheckbox = document.querySelector("#shuffleOrderCheckbox");
  const sleepTimerSelect = document.querySelector("#sleepTimerSelect");
  const sleepTimerReadout = document.querySelector("#sleepTimerReadout");
  const stageModeSelect = document.querySelector("#defaultStageModeSelect");
  const stageWeatherSelect = document.querySelector("#stageWeatherSelect");
  const kenBurnsSelect = document.querySelector("#kenBurnsSpeedSelect");
  const splashRange = document.querySelector("#splashIntensityRange");
  const splashValue = document.querySelector("#splashIntensityValue");
  const hudDelaySelect = document.querySelector("#hudHideDelaySelect");
  const eqPresetSelect = document.querySelector("#eqPresetSelect");
  const normalizeCheckbox = document.querySelector("#normalizeAudioCheckbox");
  const recordingBitrateSelect = document.querySelector("#recordingBitrateSelect");
  const autoSaveTakesCheckbox = document.querySelector("#autoSaveTakesCheckbox");
  const defaultComposeLengthSelect = document.querySelector("#defaultComposeLengthSelect");
  const defaultRendererSelect = document.querySelector("#defaultRendererSelect");
  const hideRendererListCheckbox = document.querySelector("#hideRendererListCheckbox");
  const hideApiKeyRenderersCheckbox = document.querySelector("#hideApiKeyRenderersCheckbox");
  const toggleApiKeyRenderersBtn = document.querySelector("#toggleApiKeyRenderersButton");
  const toggleRendererListBtn = document.querySelector("#toggleRendererListButton");
  const rendererOptionsList = document.querySelector("#rendererOptionsList");
  const rendererLegendText = document.querySelector("#rendererLegendText");
  const openRendererKeysBtn = document.querySelector("#openRendererKeysButton");
  const renderersSection = document.querySelector("#settingsRenderersSection");
  const providerInputs = [
    { id: "elevenlabs", keyEl: document.querySelector("#providerKeyElevenlabs"), urlEl: null },
    { id: "mureka", keyEl: document.querySelector("#providerKeyMureka"), urlEl: document.querySelector("#providerUrlMureka") },
    { id: "lyria", keyEl: document.querySelector("#providerKeyLyria"), urlEl: document.querySelector("#providerUrlLyria") },
    { id: "treblo", keyEl: document.querySelector("#providerKeyTreblo"), urlEl: document.querySelector("#providerUrlTreblo") },
  ];
  const previewBtn = document.querySelector("#previewTransitionButton");
  const previewStatus = document.querySelector("#transitionPreviewStatus");
  const meterA = document.querySelector("#previewMeterA");
  const meterB = document.querySelector("#previewMeterB");
  if (!dialog || !openBtn) return;

  const DEFAULTS = {
    crossfadeSec: 13.5,
    crossfadeCurve: "ambient",
    dissolveSec: 1.6,
    keepAwake: true,
    shuffle: false,
    kenBurnsSpeed: "slow",
    splashIntensity: 100,
    hudHideDelay: 3000,
    eqPreset: "flat",
    normalizeAudio: false,
    recordingBitrate: 256000,
    autoSaveTakes: false,
    defaultComposeLength: 60,
    defaultRenderer: "elevenlabs",
    hideRendererList: false,
    hideApiKeyRenderers: true,
  };

  window.rynellStudioSettings = studioState.settings;

  const saveSettings = () => {
    window.rynellStudioSettings = studioState.settings;
    try {
      window.localStorage.setItem("rynell.studioSettings", JSON.stringify(studioState.settings));
    } catch {
      // Ignore storage restrictions.
    }
  };

  const applyStagePanSpeed = () => {
    const stage = document.querySelector("#nowPlayingStage");
    if (stage) stage.dataset.panSpeed = studioState.settings.kenBurnsSpeed;
  };

  const applyDefaultComposeLength = (force = false) => {
    const secs = Number(studioState.settings.defaultComposeLength) || 60;
    if (studio.duration && (force || !studioState.arrangementFromPlan)) {
      studio.duration.value = String(secs);
      if (studio.durationValue) {
        studio.durationValue.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
      }
      buildDefaultArrangement(secs);
    }
  };

  const syncUi = () => {
    if (crossfadeRange) crossfadeRange.value = String(studioState.settings.crossfadeSec);
    if (crossfadeValue) crossfadeValue.textContent = `${Number(studioState.settings.crossfadeSec).toFixed(1)} s`;
    if (curveSelect) curveSelect.value = studioState.settings.crossfadeCurve;
    if (dissolveRange) dissolveRange.value = String(studioState.settings.dissolveSec);
    if (dissolveValue) dissolveValue.textContent = `${Number(studioState.settings.dissolveSec).toFixed(1)} s`;
    if (keepAwakeCheckbox) keepAwakeCheckbox.checked = Boolean(studioState.settings.keepAwake);
    if (shuffleCheckbox) shuffleCheckbox.checked = Boolean(studioState.settings.shuffle);
    if (sleepTimerSelect) sleepTimerSelect.value = studioState.sleepTimerMode;
    if (stageModeSelect) {
      const savedMode = window.localStorage.getItem("rynell.stageMode") || "cinema";
      stageModeSelect.value = ["cinema", "waveform", "halo"].includes(savedMode) ? savedMode : "cinema";
    }
    if (stageWeatherSelect) {
      const savedWeather = window.localStorage.getItem("rynell.stageWeather") || "none";
      stageWeatherSelect.value = ["none", "aurora", "snow", "rain"].includes(savedWeather) ? savedWeather : "none";
    }
    if (kenBurnsSelect) kenBurnsSelect.value = studioState.settings.kenBurnsSpeed;
    if (splashRange) splashRange.value = String(studioState.settings.splashIntensity);
    if (splashValue) splashValue.textContent = `${studioState.settings.splashIntensity}%`;
    if (hudDelaySelect) hudDelaySelect.value = String(studioState.settings.hudHideDelay);
    if (eqPresetSelect) eqPresetSelect.value = studioState.settings.eqPreset;
    if (normalizeCheckbox) normalizeCheckbox.checked = Boolean(studioState.settings.normalizeAudio);
    if (recordingBitrateSelect) recordingBitrateSelect.value = String(studioState.settings.recordingBitrate);
    if (autoSaveTakesCheckbox) autoSaveTakesCheckbox.checked = Boolean(studioState.settings.autoSaveTakes);
    if (defaultComposeLengthSelect) defaultComposeLengthSelect.value = String(studioState.settings.defaultComposeLength);
    if (defaultRendererSelect) defaultRendererSelect.value = studioState.settings.defaultRenderer || "elevenlabs";
    if (hideRendererListCheckbox) hideRendererListCheckbox.checked = Boolean(studioState.settings.hideRendererList);
    if (hideApiKeyRenderersCheckbox) hideApiKeyRenderersCheckbox.checked = Boolean(studioState.settings.hideApiKeyRenderers);
    const hideList = Boolean(studioState.settings.hideRendererList);
    const hideApiOnly = Boolean(studioState.settings.hideApiKeyRenderers);
    if (rendererOptionsList) rendererOptionsList.hidden = hideList;
    document.querySelectorAll("[data-api-key-renderer='true']").forEach((card) => {
      card.hidden = hideApiOnly;
    });
    if (toggleApiKeyRenderersBtn) {
      toggleApiKeyRenderersBtn.textContent = hideApiOnly ? "Show API-key renderers" : "Hide API-key renderers";
      toggleApiKeyRenderersBtn.setAttribute("aria-pressed", String(!hideApiOnly));
      toggleApiKeyRenderersBtn.hidden = hideList;
    }
    if (toggleRendererListBtn) {
      toggleRendererListBtn.textContent = hideList ? "Show renderers" : "Hide renderers";
      toggleRendererListBtn.setAttribute("aria-expanded", String(!hideList));
    }
    if (rendererLegendText) {
      const activeMeta = RENDERER_META[selectedRenderer()] || RENDERER_META.elevenlabs;
      rendererLegendText.textContent = hideList
        ? `Active renderer: ${activeMeta.name}`
        : "Ready to hear where it goes?";
    }
    const storedKeys = loadProviderKeys();
    providerInputs.forEach(({ id, keyEl, urlEl }) => {
      if (keyEl) keyEl.value = storedKeys[`${id}_key`] || "";
      if (urlEl) urlEl.value = storedKeys[`${id}_url`] || "";
      const badge = document.querySelector(`[data-key-status="${id}"]`);
      if (badge) {
        const hasLocal = Boolean((storedKeys[`${id}_key`] || "").trim());
        const hasServer = Boolean(id === "elevenlabs" ? (studioState.aiAvailable || studioState.serverProviders?.elevenlabs) : studioState.serverProviders?.[id]);
        badge.textContent = hasLocal ? "Key saved" : hasServer ? "Server key" : "Not set";
        badge.classList.toggle("is-configured", hasLocal || hasServer);
      }
    });
  };

  try {
    const stored = JSON.parse(window.localStorage.getItem("rynell.studioSettings") || "null");
    if (stored && typeof stored === "object") {
      if (Number.isFinite(Number(stored.crossfadeSec))) {
        studioState.settings.crossfadeSec = Math.max(2, Math.min(20, Number(stored.crossfadeSec)));
      }
      if (["ambient", "equal", "tight"].includes(stored.crossfadeCurve)) {
        studioState.settings.crossfadeCurve = stored.crossfadeCurve;
      }
      if (Number.isFinite(Number(stored.dissolveSec))) {
        studioState.settings.dissolveSec = Math.max(0.5, Math.min(5, Number(stored.dissolveSec)));
      }
      if (typeof stored.keepAwake === "boolean") studioState.settings.keepAwake = stored.keepAwake;
      if (typeof stored.shuffle === "boolean") studioState.settings.shuffle = stored.shuffle;
      if (["slow", "medium", "off"].includes(stored.kenBurnsSpeed)) studioState.settings.kenBurnsSpeed = stored.kenBurnsSpeed;
      if (Number.isFinite(Number(stored.splashIntensity))) {
        studioState.settings.splashIntensity = Math.max(0, Math.min(150, Number(stored.splashIntensity)));
      }
      if ([0, 3000, 6000].includes(Number(stored.hudHideDelay))) studioState.settings.hudHideDelay = Number(stored.hudHideDelay);
      if (["flat", "warm", "latenight", "acoustic"].includes(stored.eqPreset)) studioState.settings.eqPreset = stored.eqPreset;
      if (typeof stored.normalizeAudio === "boolean") studioState.settings.normalizeAudio = stored.normalizeAudio;
      if ([96000, 128000, 256000].includes(Number(stored.recordingBitrate))) studioState.settings.recordingBitrate = Number(stored.recordingBitrate);
      if (typeof stored.autoSaveTakes === "boolean") studioState.settings.autoSaveTakes = stored.autoSaveTakes;
      if ([30, 60, 120, 180, 300].includes(Number(stored.defaultComposeLength))) {
        studioState.settings.defaultComposeLength = Number(stored.defaultComposeLength);
      }
      if (RENDERER_META[stored.defaultRenderer]) {
        studioState.settings.defaultRenderer = stored.defaultRenderer;
      }
      if (typeof stored.hideRendererList === "boolean") {
        studioState.settings.hideRendererList = stored.hideRendererList;
      }
      if (typeof stored.hideApiKeyRenderers === "boolean") {
        studioState.settings.hideApiKeyRenderers = stored.hideApiKeyRenderers;
      }
    }
  } catch {
    // Use defaults.
  }
  applyRendererSelection(studioState.settings.defaultRenderer);
  syncUi();
  applyStagePanSpeed();
  applyDefaultComposeLength(false);
  if (studioState.settings.eqPreset !== "flat" || studioState.settings.normalizeAudio) {
    applyStudioEq();
  }

  // Sleep Timer manager (15m / 30m / 60m with 10s gentle fade-out, or End of current track)
  const clearSleepTimer = () => {
    if (studioState.sleepTimerInterval) {
      window.clearInterval(studioState.sleepTimerInterval);
      studioState.sleepTimerInterval = null;
    }
    studioState.sleepTimerMode = "off";
    studioState.sleepTimerEndsAt = 0;
    studioState.sleepTimerFading = false;
    if (sleepTimerSelect) sleepTimerSelect.value = "off";
    if (sleepTimerReadout) sleepTimerReadout.textContent = "Off";
  };
  window.clearRecorderSleepTimer = clearSleepTimer;

  const setSleepTimer = (mode) => {
    clearSleepTimer();
    if (mode === "off") return;
    studioState.sleepTimerMode = mode;
    if (mode === "track") {
      if (sleepTimerReadout) sleepTimerReadout.textContent = "End of track";
      studioToast("Sleep timer set — playback will fade out at the end of this track.");
      return;
    }
    const mins = Number(mode);
    if (!Number.isFinite(mins) || mins <= 0) return;
    studioState.sleepTimerEndsAt = Date.now() + mins * 60 * 1000;
    const updateCountdown = () => {
      const remMs = studioState.sleepTimerEndsAt - Date.now();
      if (remMs <= 0) {
        clearSleepTimer();
        const { active, standby } = getDeckPlayers();
        if (active) {
          active.pause();
          active.volume = studioState.deckBaseVolume;
        }
        if (standby) {
          standby.pause();
          standby.volume = studioState.deckBaseVolume;
        }
        syncActiveLibraryVisuals();
        studioToast("Sleep timer finished — playback paused.");
        return;
      }
      const totalSec = Math.ceil(remMs / 1000);
      const m = Math.floor(totalSec / 60);
      const s = totalSec % 60;
      if (sleepTimerReadout) sleepTimerReadout.textContent = `${m}:${String(s).padStart(2, "0")} left`;

      if (remMs <= 10000 && !studioState.sleepTimerFading) {
        const { active } = getDeckPlayers();
        if (active && !active.paused) {
          studioState.sleepTimerFading = true;
          fadeDeckVolume(active, active.volume, 0.01, Math.max(500, remMs - 150));
        }
      }
    };
    updateCountdown();
    studioState.sleepTimerInterval = window.setInterval(updateCountdown, 500);
    studioToast(`Sleep timer set for ${mins} minutes (with a 10s gentle fade-out).`);
  };

  window.addEventListener("rynell:autosave-take", () => {
    if (studioState.settings.autoSaveTakes) {
      studio.saveTakeToLibraryButton?.click();
    }
  });

  // Live Web Audio Transition Preview (synthesizes two warm Nordic ambient chords so it works 100% offline)
  let previewCleanup = null;
  const stopPreview = () => {
    if (previewCleanup) {
      previewCleanup();
      previewCleanup = null;
    }
    if (previewBtn) previewBtn.innerHTML = `${ICON_PLAY_SVG} Preview`;
    if (previewStatus) previewStatus.textContent = "Test your current Crossfade or Dissolve";
    if (meterA) meterA.style.width = "0%";
    if (meterB) meterB.style.width = "0%";
  };

  const startPreview = async () => {
    if (previewCleanup) {
      stopPreview();
      return;
    }
    const ctx = getAudioContext();
    if (ctx.state === "suspended") await ctx.resume().catch(() => {});

    const mode = studioState.libraryTransition;
    const isCrossfade = mode === "crossfade";
    const overlapSec = isCrossfade ? studioState.settings.crossfadeSec : studioState.settings.dissolveSec;
    const leadSec = 1.6;
    const tailSec = 2.0;
    const breathSec = isCrossfade ? 0 : 0.25;
    const transitionSec = isCrossfade ? overlapSec : overlapSec * 1.1 + breathSec;
    const totalSec = leadSec + transitionSec + tailSec;

    const createPad = (freqs, cutoff) => {
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = cutoff;
      filter.Q.value = 0.7;
      gain.gain.value = 0;
      filter.connect(gain);
      gain.connect(ctx.destination);
      const oscs = freqs.map((hz, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? "triangle" : "sine";
        osc.frequency.value = hz;
        osc.detune.value = (idx - 1.5) * 4;
        osc.connect(filter);
        osc.start();
        return osc;
      });
      return { gain, oscs, filter };
    };

    // Track A: warm D-minor 9th pad; Track B: bright F-major 9th pad
    const padA = createPad([146.83, 220.0, 261.63, 329.63], 920);
    const padB = createPad([174.61, 261.63, 329.63, 392.0], 1280);
    const baseGain = 0.14;
    const exp = crossfadeCurveExponent();
    const startMs = Date.now();

    if (previewBtn) previewBtn.textContent = "■ Stop";
    if (previewStatus) {
      previewStatus.textContent = isCrossfade
        ? `Previewing ${overlapSec.toFixed(1)}s ${studioState.settings.crossfadeCurve} Crossfade…`
        : `Previewing ${overlapSec.toFixed(1)}s Dissolve…`;
    }

    const tick = () => {
      const elapsed = (Date.now() - startMs) / 1000;
      if (elapsed >= totalSec) {
        stopPreview();
        return;
      }
      let gA = 0;
      let gB = 0;

      if (elapsed < leadSec) {
        gA = Math.min(1, elapsed / 0.35);
      } else if (elapsed < leadSec + transitionSec) {
        const t = elapsed - leadSec;
        if (isCrossfade) {
          const p = Math.min(1, t / Math.max(0.1, transitionSec));
          const angle = p * (Math.PI / 2);
          gA = Math.pow(Math.cos(angle), exp);
          gB = Math.pow(Math.sin(angle), exp);
        } else {
          const outDur = overlapSec * 0.45;
          const inDur = overlapSec * 0.65;
          if (t < outDur) {
            const p = t / Math.max(0.05, outDur);
            gA = 0.5 + 0.5 * Math.cos(p * Math.PI);
          } else if (t > outDur + breathSec) {
            const p = Math.min(1, (t - outDur - breathSec) / Math.max(0.05, inDur));
            gB = 0.5 - 0.5 * Math.cos(p * Math.PI);
          }
        }
      } else {
        const rem = totalSec - elapsed;
        gB = Math.min(1, rem / 0.5);
      }

      const now = ctx.currentTime;
      padA.gain.gain.setTargetAtTime(gA * baseGain, now, 0.025);
      padB.gain.gain.setTargetAtTime(gB * baseGain, now, 0.025);
      if (meterA) meterA.style.width = `${Math.round(gA * 100)}%`;
      if (meterB) meterB.style.width = `${Math.round(gB * 100)}%`;
    };

    const timer = window.setInterval(tick, 40);
    tick();

    previewCleanup = () => {
      window.clearInterval(timer);
      const now = ctx.currentTime;
      padA.gain.gain.setTargetAtTime(0, now, 0.03);
      padB.gain.gain.setTargetAtTime(0, now, 0.03);
      window.setTimeout(() => {
        for (const osc of [...padA.oscs, ...padB.oscs]) {
          try { osc.stop(); } catch { /* ignore */ }
        }
        padA.gain.disconnect();
        padB.gain.disconnect();
      }, 150);
    };
  };

  crossfadeRange?.addEventListener("input", () => {
    studioState.settings.crossfadeSec = Number(crossfadeRange.value) || 13.5;
    if (crossfadeValue) crossfadeValue.textContent = `${studioState.settings.crossfadeSec.toFixed(1)} s`;
    saveSettings();
  });
  curveSelect?.addEventListener("change", () => {
    studioState.settings.crossfadeCurve = curveSelect.value;
    saveSettings();
  });
  dissolveRange?.addEventListener("input", () => {
    studioState.settings.dissolveSec = Number(dissolveRange.value) || 1.6;
    if (dissolveValue) dissolveValue.textContent = `${studioState.settings.dissolveSec.toFixed(1)} s`;
    saveSettings();
  });
  keepAwakeCheckbox?.addEventListener("change", () => {
    studioState.settings.keepAwake = keepAwakeCheckbox.checked;
    saveSettings();
    syncPlaybackWakeLock();
  });
  shuffleCheckbox?.addEventListener("change", () => {
    studioState.settings.shuffle = shuffleCheckbox.checked;
    studioState.shuffleHistory.clear();
    saveSettings();
    studioToast(studioState.settings.shuffle ? "Shuffle / ambient order enabled." : "Sequential library order restored.");
  });
  sleepTimerSelect?.addEventListener("change", () => setSleepTimer(sleepTimerSelect.value));
  stageModeSelect?.addEventListener("change", () => {
    const val = stageModeSelect.value;
    try { window.localStorage.setItem("rynell.stageMode", val); } catch { /* ignore */ }
    const stage = document.querySelector("#nowPlayingStage");
    if (stage) stage.dataset.stageMode = val;
    document.querySelectorAll("[data-stage-mode-choice]").forEach((btn) => {
      const active = btn.dataset.stageModeChoice === val;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  });
  stageWeatherSelect?.addEventListener("change", () => {
    if (typeof window.setRecorderStageWeather === "function") {
      window.setRecorderStageWeather(stageWeatherSelect.value);
    }
  });
  kenBurnsSelect?.addEventListener("change", () => {
    studioState.settings.kenBurnsSpeed = kenBurnsSelect.value;
    saveSettings();
    applyStagePanSpeed();
  });
  splashRange?.addEventListener("input", () => {
    studioState.settings.splashIntensity = Number(splashRange.value) || 0;
    if (splashValue) splashValue.textContent = `${studioState.settings.splashIntensity}%`;
    saveSettings();
  });
  hudDelaySelect?.addEventListener("change", () => {
    studioState.settings.hudHideDelay = Number(hudDelaySelect.value) || 0;
    saveSettings();
  });
  eqPresetSelect?.addEventListener("change", () => {
    studioState.settings.eqPreset = eqPresetSelect.value;
    saveSettings();
    applyStudioEq();
  });
  normalizeCheckbox?.addEventListener("change", () => {
    studioState.settings.normalizeAudio = normalizeCheckbox.checked;
    saveSettings();
    applyStudioEq();
  });
  recordingBitrateSelect?.addEventListener("change", () => {
    studioState.settings.recordingBitrate = Number(recordingBitrateSelect.value) || 256000;
    saveSettings();
  });
  autoSaveTakesCheckbox?.addEventListener("change", () => {
    studioState.settings.autoSaveTakes = autoSaveTakesCheckbox.checked;
    saveSettings();
  });
  defaultComposeLengthSelect?.addEventListener("change", () => {
    studioState.settings.defaultComposeLength = Number(defaultComposeLengthSelect.value) || 60;
    saveSettings();
    applyDefaultComposeLength(true);
  });
  defaultRendererSelect?.addEventListener("change", () => {
    const next = defaultRendererSelect.value;
    studioState.settings.defaultRenderer = RENDERER_META[next] ? next : "elevenlabs";
    saveSettings();
    applyRendererSelection(studioState.settings.defaultRenderer);
    syncUi();
  });
  hideRendererListCheckbox?.addEventListener("change", () => {
    studioState.settings.hideRendererList = hideRendererListCheckbox.checked;
    saveSettings();
    syncUi();
  });
  hideApiKeyRenderersCheckbox?.addEventListener("change", () => {
    studioState.settings.hideApiKeyRenderers = hideApiKeyRenderersCheckbox.checked;
    saveSettings();
    syncUi();
  });
  toggleApiKeyRenderersBtn?.addEventListener("click", () => {
    studioState.settings.hideApiKeyRenderers = !studioState.settings.hideApiKeyRenderers;
    saveSettings();
    syncUi();
  });
  toggleRendererListBtn?.addEventListener("click", () => {
    studioState.settings.hideRendererList = !studioState.settings.hideRendererList;
    saveSettings();
    syncUi();
  });
  providerInputs.forEach(({ id, keyEl, urlEl }) => {
    const persist = () => {
      const map = loadProviderKeys();
      if (keyEl) map[`${id}_key`] = keyEl.value.trim();
      if (urlEl) map[`${id}_url`] = urlEl.value.trim();
      saveProviderKeys(map);
      syncUi();
      updateRendererInterface();
    };
    keyEl?.addEventListener("input", persist);
    urlEl?.addEventListener("input", persist);
  });
  openRendererKeysBtn?.addEventListener("click", () => {
    syncUi();
    if (!dialog.open) dialog.showModal();
    window.requestAnimationFrame(() => {
      renderersSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  previewBtn?.addEventListener("click", startPreview);
  resetBtn?.addEventListener("click", () => {
    stopPreview();
    clearSleepTimer();
    Object.assign(studioState.settings, DEFAULTS);
    studioState.shuffleHistory.clear();
    saveSettings();
    try { window.localStorage.setItem("rynell.stageMode", "cinema"); } catch { /* ignore */ }
    if (typeof window.setRecorderStageWeather === "function") window.setRecorderStageWeather("none");
    syncUi();
    applyStagePanSpeed();
    applyStudioEq();
    applyDefaultComposeLength(true);
    applyRendererSelection(studioState.settings.defaultRenderer);
    syncPlaybackWakeLock();
    studioToast("Studio settings reset to defaults.");
  });

  openBtn.addEventListener("click", () => {
    syncUi();
    if (!dialog.open) dialog.showModal();
  });
  const closeSettings = () => {
    stopPreview();
    if (dialog.open) dialog.close();
  };
  closeBtn?.addEventListener("click", closeSettings);
  doneBtn?.addEventListener("click", closeSettings);
  dialog.addEventListener("close", stopPreview);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeSettings();
  });
}

let sharedTrackHandled = false;
function handleSharedTrackDeepLink() {
  if (sharedTrackHandled) return;
  const requested = new URLSearchParams(window.location.search).get("track");
  if (!requested) return;
  const match = libraryTrackRows().find((row) => trackKeyForRow(row) === requested);
  if (!match) return;
  sharedTrackHandled = true;
  studio.sourceModeButton?.click();
  match.scrollIntoView({ behavior: "smooth", block: "center" });
  const title = match.querySelector(".track-title strong")?.textContent?.trim() || "Shared track";
  playLibraryRow(match, { restart: true });
  studioToast(`Loaded "${title}" from shared link.`);
}

// --- Capture History / Latest Tab (IndexedDB + Cloud D1 auto-sync) ---
function initCaptureHistory() {
  const tabLive = document.querySelector("#captureTabLive");
  const tabHistory = document.querySelector("#captureTabHistory");
  const livePane = document.querySelector("#captureLivePane");
  const historyPane = document.querySelector("#captureHistoryPane");
  const historyList = document.querySelector("#captureHistoryList");
  const historyEmpty = document.querySelector("#captureHistoryEmpty");
  const historyCount = document.querySelector("#captureHistoryCount");
  const newFromHistoryBtn = document.querySelector("#captureNewFromHistoryButton");
  if (!tabLive || !tabHistory || !livePane || !historyPane || !historyList) return;

  const DB_NAME = "rynell_capture_history";
  const STORE_NAME = "captures";
  let localCaptures = [];
  let previewAudio = null;
  let activePreviewKey = "";
  let activePreviewBtn = null;
  let activePreviewBlobUrl = "";

  const openDb = () => new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) { reject(new Error("IndexedDB unavailable")); return; }
    const req = window.indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("Could not open capture history DB"));
  });

  const loadLocalCaptures = async () => {
    try {
      const db = await openDb();
      const items = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => reject(req.error);
      });
      db.close();
      localCaptures = items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    } catch {
      localCaptures = [];
    }
  };

  const putLocalCapture = async (record) => {
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // Non-fatal if browser blocks IndexedDB (e.g. private mode).
    }
  };

  const removeLocalCapture = async (id) => {
    try {
      const db = await openDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // Ignore.
    }
  };

  const stopHistoryPreview = () => {
    if (previewAudio) {
      previewAudio.pause();
      previewAudio.removeAttribute("src");
      previewAudio = null;
    }
    if (activePreviewBlobUrl) {
      URL.revokeObjectURL(activePreviewBlobUrl);
      activePreviewBlobUrl = "";
    }
    if (activePreviewBtn) {
      activePreviewBtn.innerHTML = `${ICON_PLAY_SVG} Play`;
      activePreviewBtn.classList.remove("is-playing");
      activePreviewBtn = null;
    }
    activePreviewKey = "";
  };

  const GENRE_STORAGE_KEY = "rynell.captureGenres";
  const loadGenreMap = () => {
    try { return JSON.parse(window.localStorage.getItem(GENRE_STORAGE_KEY) || "{}") || {}; }
    catch { return {}; }
  };
  const saveGenreMap = (map) => {
    try { window.localStorage.setItem(GENRE_STORAGE_KEY, JSON.stringify(map)); } catch {}
  };
  const lookupCaptureGenre = ({ mediaId, cloudId, filename, title, sourceLabel, storedGenre }) => {
    const map = loadGenreMap();
    const byId = (mediaId && map[`m:${mediaId}`]) || (cloudId && map[`c:${cloudId}`]);
    const byFile = filename && map[`f:${String(filename).toLowerCase()}`];
    if (byId) return byId;
    if (byFile) return byFile;
    if (storedGenre) return storedGenre;
    // Try inferring from source/title/filename if keywords match a known genre
    const hay = `${sourceLabel || ""} ${title || ""} ${filename || ""}`.toLowerCase();
    for (const [, prof] of Object.entries(GENRE_PROFILES)) {
      if (prof.keywords.some((kw) => hay.includes(kw))) {
        return titleCaseChip(prof.label);
      }
    }
    return "";
  };

  window.saveCaptureGenreMeta = ({ mediaId, cloudId, filename, genre }) => {
    const clean = String(genre || "").trim();
    if (!clean) return;
    const map = loadGenreMap();
    if (mediaId) map[`m:${mediaId}`] = clean;
    if (cloudId) map[`c:${cloudId}`] = clean;
    if (filename) map[`f:${String(filename).toLowerCase()}`] = clean;
    saveGenreMap(map);
    localCaptures.forEach((loc) => {
      if ((filename && String(loc.filename || "").toLowerCase() === String(filename).toLowerCase())
        || (cloudId && loc.cloudId === cloudId)) {
        loc.genre = clean;
        putLocalCapture(loc);
      }
    });
    renderCaptureHistory();
  };

  const parseCaptureTimestamp = (raw, filename = "") => {
    if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) return raw;
    if (typeof raw === "string" && raw.trim()) {
      const normalized = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(raw.trim())
        ? `${raw.trim().replace(" ", "T")}Z`
        : raw.trim();
      const parsed = Date.parse(normalized);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
    const epochMatch = String(filename || "").match(/(\d{13})/);
    if (epochMatch) {
      const n = Number(epochMatch[1]);
      if (Number.isFinite(n) && n > 1000000000000) return n;
    }
    return Date.now();
  };

  const formatCaptureTime = (ts) => {
    const d = new Date(parseCaptureTimestamp(ts));
    if (Number.isNaN(d.getTime())) return "Just now";
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    const hhmm = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (isToday) return `Today · ${hhmm}`;
    return `${d.toLocaleDateString([], { month: "short", day: "numeric", year: d.getFullYear() === now.getFullYear() ? undefined : "numeric" })} · ${hhmm}`;
  };

  const mergedCaptures = () => {
    const cloudRecorded = (studioState.savedLibraryTracks || [])
      .filter((t) => t.sourceKind === "recorded")
      .map((t) => ({
        key: `cloud:${t.id}`,
        cloudId: t.id,
        mediaId: t.mediaId,
        title: t.title || t.filename || "Recorded capture",
        filename: t.filename || "capture.webm",
        sizeBytes: t.sizeBytes || 0,
        durationSec: Number(t.durationSec) || 0,
        createdAt: parseCaptureTimestamp(t.createdAt, t.filename),
        genre: lookupCaptureGenre({ mediaId: t.mediaId, cloudId: t.id, filename: t.filename, title: t.title }),
        url: t.url,
        downloadUrl: t.downloadUrl || t.url,
        storageLabel: "Cloud library",
        blob: null,
      }));

    const seenCloudIds = new Set(cloudRecorded.map((c) => c.cloudId));
    const seenFileSizes = new Set(cloudRecorded.map((c) => `${String(c.filename).toLowerCase()}|${c.sizeBytes}`));

    const locals = localCaptures
      .filter((loc) => {
        if (loc.cloudId && seenCloudIds.has(loc.cloudId)) return false;
        const sig = `${String(loc.filename || "").toLowerCase()}|${loc.sizeBytes || 0}`;
        if (seenFileSizes.has(sig)) return false;
        return true;
      })
      .map((loc) => ({
        key: `local:${loc.id}`,
        localId: loc.id,
        cloudId: loc.cloudId || null,
        title: loc.title || loc.filename || "Recorded capture",
        filename: loc.filename || "capture.webm",
        sizeBytes: loc.sizeBytes || loc.blob?.size || 0,
        durationSec: Number(loc.durationSec) || 0,
        createdAt: parseCaptureTimestamp(loc.createdAt, loc.filename),
        sourceLabel: loc.sourceLabel || "Tab audio",
        genre: lookupCaptureGenre({
          cloudId: loc.cloudId,
          filename: loc.filename,
          title: loc.title,
          sourceLabel: loc.sourceLabel,
          storedGenre: loc.genre,
        }),
        storageLabel: "Local history",
        blob: loc.blob || null,
      }));

    return [...cloudRecorded, ...locals].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  };

  const renderCaptureHistory = () => {
    const items = mergedCaptures();
    if (historyCount) historyCount.textContent = String(items.length);
    if (historyEmpty) historyEmpty.hidden = items.length > 0;

    historyList.replaceChildren(...items.map((entry, idx) => {
      const li = document.createElement("li");
      li.className = "capture-history-row";

      const num = document.createElement("span");
      num.className = "track-number";
      num.textContent = String(idx + 1).padStart(2, "0");

      const meta = document.createElement("div");
      meta.className = "capture-history-meta";
      const titleEl = document.createElement("strong");
      titleEl.textContent = entry.title;
      const subEl = document.createElement("span");
      const durText = entry.durationSec > 0 ? formatSongLength(Math.round(entry.durationSec)) : "—";
      const timeText = formatCaptureTime(entry.createdAt);
      subEl.textContent = `${timeText} · ${durText} · ${humanFileSize(entry.sizeBytes || 0)}`;

      const badgesRow = document.createElement("div");
      badgesRow.className = "capture-history-badges";

      const genreBtn = document.createElement("button");
      genreBtn.type = "button";
      genreBtn.className = `capture-genre-pill${entry.genre ? " has-genre" : ""}`;
      genreBtn.textContent = entry.genre || "+ Tag music / genre";
      genreBtn.title = entry.genre
        ? `Music / genre: ${entry.genre} (click to edit)`
        : "Click to tag genre or click Study → to detect automatically";
      genreBtn.addEventListener("click", () => {
        const next = window.prompt("Type of music / genre for this capture:", entry.genre || "");
        if (next === null) return;
        const trimmed = next.trim();
        if (!trimmed) return;
        window.saveCaptureGenreMeta({
          mediaId: entry.mediaId,
          cloudId: entry.cloudId,
          filename: entry.filename,
          genre: trimmed,
        });
        studioToast(`Tagged "${entry.title}" as ${trimmed}.`);
      });

      const badge = document.createElement("span");
      badge.className = "track-kind-badge";
      badge.textContent = entry.storageLabel;

      badgesRow.append(genreBtn, badge);
      meta.append(titleEl, subEl, badgesRow);

      const actions = document.createElement("div");
      actions.className = "capture-history-actions";

      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "field-action-button";
      playBtn.innerHTML = activePreviewKey === entry.key ? `${ICON_PAUSE_SVG} Pause` : `${ICON_PLAY_SVG} Play`;
      if (activePreviewKey === entry.key) {
        playBtn.classList.add("is-playing");
        activePreviewBtn = playBtn;
      }
      playBtn.addEventListener("click", async () => {
        if (activePreviewKey === entry.key && previewAudio) {
          stopHistoryPreview();
          return;
        }
        stopHistoryPreview();
        let src = entry.url || "";
        if (!src && entry.blob) {
          activePreviewBlobUrl = URL.createObjectURL(entry.blob);
          src = activePreviewBlobUrl;
        }
        if (!src) {
          studioToast("Audio data for this capture is unavailable.");
          return;
        }
        previewAudio = new Audio(src);
        activePreviewKey = entry.key;
        activePreviewBtn = playBtn;
        playBtn.innerHTML = `${ICON_PAUSE_SVG} Pause`;
        playBtn.classList.add("is-playing");
        previewAudio.addEventListener("ended", stopHistoryPreview, { once: true });
        try {
          await previewAudio.play();
        } catch {
          stopHistoryPreview();
        }
      });

      const studyBtn = document.createElement("button");
      studyBtn.type = "button";
      studyBtn.className = "track-analyze";
      studyBtn.innerHTML = 'Study <span aria-hidden="true">→</span>';
      studyBtn.addEventListener("click", async () => {
        stopHistoryPreview();
        window.recorderSwitchMode?.("study");
        if (entry.mediaId) {
          await loadSavedMediaSource(entry.mediaId, entry.filename);
          studio.librarySelect.value = `saved:${entry.mediaId}`;
        } else if (entry.blob) {
          await loadAudioBlob(entry.blob, entry.filename);
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      const dlBtn = document.createElement("button");
      dlBtn.type = "button";
      dlBtn.className = "field-action-button";
      dlBtn.textContent = "Download";
      dlBtn.addEventListener("click", () => {
        const a = document.createElement("a");
        if (entry.downloadUrl) {
          a.href = entry.downloadUrl;
          a.download = entry.filename;
          document.body.append(a);
          a.click();
          a.remove();
        } else if (entry.blob) {
          const blobUrl = URL.createObjectURL(entry.blob);
          a.href = blobUrl;
          a.download = entry.filename;
          document.body.append(a);
          a.click();
          a.remove();
          window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
        }
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "track-delete";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", async () => {
        if (activePreviewKey === entry.key) stopHistoryPreview();
        if (entry.localId) {
          await removeLocalCapture(entry.localId);
          localCaptures = localCaptures.filter((item) => item.id !== entry.localId);
        }
        if (entry.cloudId) {
          try {
            await fetch(`/api/library/${encodeURIComponent(entry.cloudId)}`, { method: "DELETE" });
            await refreshSavedLibrary();
          } catch {
            // Keep local removal.
          }
        }
        renderCaptureHistory();
        studioToast(`Removed "${entry.title}" from capture history.`);
      });

      actions.append(playBtn, studyBtn, dlBtn, delBtn);
      li.append(num, meta, actions);
      return li;
    }));
  };

  const tabStudy = document.querySelector("#createModeButton");
  const studyPane = document.querySelector("#studySection");
  const studyLatestTakeBtn = document.querySelector("#studyLatestTakeButton");

  const switchCaptureTab = (tab) => {
    const mode = tab === "history" || tab === "study" ? tab : "live";
    const isLive = mode === "live";
    const isHistory = mode === "history";
    const isStudy = mode === "study";

    tabLive.classList.toggle("is-active", isLive);
    tabLive.setAttribute("aria-selected", String(isLive));
    tabHistory.classList.toggle("is-active", isHistory);
    tabHistory.setAttribute("aria-selected", String(isHistory));
    if (tabStudy) {
      tabStudy.classList.toggle("is-active", isStudy);
      tabStudy.setAttribute("aria-selected", String(isStudy));
    }

    livePane.hidden = !isLive;
    historyPane.hidden = !isHistory;
    if (studyPane) studyPane.hidden = !isStudy;

    if (isHistory) renderCaptureHistory();
    else stopHistoryPreview();

    if (isStudy) {
      window.requestAnimationFrame(resizeStudioCanvas);
    }
  };

  window.switchCaptureSubTab = switchCaptureTab;

  tabLive.addEventListener("click", () => switchCaptureTab("live"));
  tabHistory.addEventListener("click", () => switchCaptureTab("history"));
  tabStudy?.addEventListener("click", () => {
    if (document.querySelector("#captureView")?.hidden) {
      window.recorderSwitchMode?.("study");
    } else {
      switchCaptureTab("study");
    }
  });
  studyLatestTakeBtn?.addEventListener("click", async () => {
    const latest = window.rynellLatestRecording;
    if (!latest?.blob) {
      studioToast("Record a take first before studying it.");
      return;
    }
    switchCaptureTab("study");
    await loadAudioBlob(latest.blob, latest.filename || `rynell-recording-${Date.now()}.webm`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  newFromHistoryBtn?.addEventListener("click", () => {
    switchCaptureTab("live");
    studio.startCaptureButton?.focus();
  });

  window.addEventListener("rynell:capture-complete", async (event) => {
    const detail = event.detail || {};
    if (!detail.blob) return;
    const filename = detail.filename || `rynell-recording-${Date.now()}.webm`;
    const durationSec = Math.max(1, Math.round((Number(detail.durationMs) || 0) / 1000));
    const localId = `cap-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const record = {
      id: localId,
      title: filename.replace(/\.[^.]+$/, ""),
      filename,
      sizeBytes: detail.blob.size || 0,
      durationSec,
      sourceLabel: detail.sourceLabel || "Tab audio",
      createdAt: detail.createdAt || Date.now(),
      blob: detail.blob,
      cloudId: null,
    };

    localCaptures.unshift(record);
    await putLocalCapture(record);
    renderCaptureHistory();

    // Automatically persist to Cloudflare D1 library too when connected
    if (studioState.dbAvailable) {
      try {
        const file = new File([detail.blob], filename, { type: detail.blob.type || "audio/webm" });
        const saved = await addFileToSavedLibrary(file, "recorded", { title: record.title });
        if (saved?.id) {
          record.cloudId = saved.id;
          await putLocalCapture(record);
          renderCaptureHistory();
        }
      } catch {
        // Already safely stored in local IndexedDB capture history.
      }
    }
  });

  window.refreshCaptureHistoryView = renderCaptureHistory;
  loadLocalCaptures().then(renderCaptureHistory);
}

// --- Accounts & Admin Render Guard (Cloudflare D1) ---
function initAccountAuth() {
  const openBtn = document.querySelector("#headerAccountButton");
  const statusDot = document.querySelector("#headerAccountDot");
  const dialog = document.querySelector("#authDialog");
  const closeBtn = document.querySelector("#closeAuthDialogButton");
  const titleEl = document.querySelector("#authDialogTitle");
  const signedOutView = document.querySelector("#authSignedOutView");
  const forgotView = document.querySelector("#authForgotView");
  const resetView = document.querySelector("#authResetView");
  const signedInView = document.querySelector("#authSignedInView");
  const tabLogin = document.querySelector("#authTabLogin");
  const tabRegister = document.querySelector("#authTabRegister");
  const form = document.querySelector("#authForm");
  const nameField = document.querySelector("#authNameField");
  const nameInput = document.querySelector("#authNameInput");
  const emailInput = document.querySelector("#authEmailInput");
  const passwordInput = document.querySelector("#authPasswordInput");
  const hintEl = document.querySelector("#authHintText");
  const errorEl = document.querySelector("#authErrorText");
  const successEl = document.querySelector("#authSuccessText");
  const submitBtn = document.querySelector("#authSubmitButton");
  const linksRow = document.querySelector("#authLinksRow");
  const forgotLink = document.querySelector("#authForgotLink");
  const forgotForm = document.querySelector("#authForgotForm");
  const forgotEmailInput = document.querySelector("#authForgotEmailInput");
  const forgotError = document.querySelector("#authForgotError");
  const forgotSuccess = document.querySelector("#authForgotSuccess");
  const forgotSubmitBtn = document.querySelector("#authForgotSubmitButton");
  const backToLoginLink = document.querySelector("#authBackToLoginLink");
  const haveTokenLink = document.querySelector("#authHaveTokenLink");
  const resetForm = document.querySelector("#authResetForm");
  const resetTokenField = document.querySelector("#authResetTokenField");
  const resetTokenInput = document.querySelector("#authResetTokenInput");
  const resetPwInput = document.querySelector("#authResetPasswordInput");
  const resetConfirmInput = document.querySelector("#authResetConfirmInput");
  const resetError = document.querySelector("#authResetError");
  const resetSubmitBtn = document.querySelector("#authResetSubmitButton");
  const resetBackLink = document.querySelector("#authResetBackLink");
  const changePwForm = document.querySelector("#authChangePwForm");
  const currentPwInput = document.querySelector("#authCurrentPwInput");
  const newPwInput = document.querySelector("#authNewPwInput");
  const changePwError = document.querySelector("#authChangePwError");
  const changePwSuccess = document.querySelector("#authChangePwSuccess");
  const changePwSubmitBtn = document.querySelector("#authChangePwSubmitButton");
  const avatarEl = document.querySelector("#authProfileAvatar");
  const avatarImgEl = document.querySelector("#authProfileAvatarImg");
  const avatarRefreshBtn = document.querySelector("#authAvatarRefreshButton");
  const headerAvatarImg = document.querySelector("#headerAccountAvatar");
  const headerAvatarSvg = document.querySelector("#headerAccountSvg");
  const avatarChoicesPanel = document.querySelector("#authAvatarChoicesPanel");
  const avatarChoicesGrid = document.querySelector("#authAvatarChoicesGrid");
  const avatarRoundLabel = document.querySelector("#authAvatarRoundLabel");
  const acceptAvatarBtn = document.querySelector("#authAcceptAvatarButton");
  const retryAvatarBtn = document.querySelector("#authRetryAvatarButton");
  const cancelAvatarBtn = document.querySelector("#authCancelAvatarButton");
  const uploadAvatarBtn = document.querySelector("#authUploadAvatarButton");
  const uploadAvatarInput = document.querySelector("#authAvatarUploadInput");
  const avatarLightbox = document.querySelector("#avatarLightboxDialog");
  const avatarLightboxImg = document.querySelector("#avatarLightboxImg");
  const avatarLightboxName = document.querySelector("#avatarLightboxName");
  const avatarLightboxBio = document.querySelector("#avatarLightboxBio");
  const closeAvatarLightboxBtn = document.querySelector("#closeAvatarLightboxButton");
  const profileNameEl = document.querySelector("#authProfileName");
  const profileArtistLabel = document.querySelector("#authProfileArtistLabel");
  const profileEmailEl = document.querySelector("#authProfileEmail");
  const profileRoleEl = document.querySelector("#authProfileRole");
  const profileForm = document.querySelector("#authProfileForm");
  const profileNameInput = document.querySelector("#authProfileNameInput");
  const artistNameInput = document.querySelector("#authArtistNameInput");
  const bioInput = document.querySelector("#authBioInput");
  const themeButtons = [...document.querySelectorAll("#authThemeSegmented [data-theme-pref]")];
  const generateAvatarBtn = document.querySelector("#authGenerateAvatarButton");
  const generateIdentityBtn = document.querySelector("#authGenerateIdentityButton");
  const saveProfileBtn = document.querySelector("#authSaveProfileButton");
  const profileErrorEl = document.querySelector("#authProfileError");
  const profileSuccessEl = document.querySelector("#authProfileSuccess");
  const adminCmsBox = document.querySelector("#authAdminCmsBox");
  const toggleCmsBtn = document.querySelector("#authToggleCmsButton");
  const logoutBtn = document.querySelector("#authLogoutButton");
  if (!dialog || !openBtn || !form) return;

  const MAX_AVATAR_ROUNDS = 3;
  let authMode = "login";
  let pendingResetToken = "";
  let selectedThemePref = "auto";
  let pendingAvatarChoices = []; // [{ avatarMediaId, avatarUrl }]
  let selectedChoiceIdx = 0;
  let avatarRenderRounds = 0;

  const setThemePrefUi = (pref) => {
    selectedThemePref = pref === "studio" || pref === "daylight" ? pref : "auto";
    themeButtons.forEach((btn) => {
      const active = btn.dataset.themePref === selectedThemePref;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };
  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setThemePrefUi(btn.dataset.themePref);
      applyTheme(selectedThemePref, { savePref: false });
    });
  });

  const renderAvatarChoicesGrid = () => {
    if (!avatarChoicesGrid) return;
    avatarChoicesGrid.replaceChildren(
      ...pendingAvatarChoices.map((cand, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `auth-avatar-choice-btn${idx === selectedChoiceIdx ? " is-selected" : ""}`;
        btn.setAttribute("aria-label", `Select avatar option ${idx + 1}`);
        btn.innerHTML = `<img src="${cand.avatarUrl}" alt="Avatar option ${idx + 1}" /><span class="auth-avatar-choice-check" aria-hidden="true">✓</span>`;
        btn.addEventListener("click", () => {
          selectedChoiceIdx = idx;
          renderAvatarPreviewState();
        });
        return btn;
      }),
    );
  };

  const renderAvatarPreviewState = () => {
    const user = studioState.currentUser;
    const selectedCand = pendingAvatarChoices[selectedChoiceIdx] || null;
    const activeUrl = selectedCand?.avatarUrl || user?.avatarUrl || "";
    if (avatarImgEl) {
      if (activeUrl) {
        avatarImgEl.src = activeUrl;
        avatarImgEl.hidden = false;
      } else {
        avatarImgEl.removeAttribute("src");
        avatarImgEl.hidden = true;
      }
    }
    if (headerAvatarImg && headerAvatarSvg) {
      const headerUrl = user?.avatarUrl || "";
      openBtn.classList.toggle("has-avatar", Boolean(headerUrl));
      if (headerUrl) {
        headerAvatarImg.src = headerUrl;
        headerAvatarImg.hidden = false;
        headerAvatarSvg.hidden = true;
      } else {
        headerAvatarImg.removeAttribute("src");
        headerAvatarImg.hidden = true;
        headerAvatarSvg.hidden = false;
      }
    }
    const hasChoices = pendingAvatarChoices.length > 0;
    if (avatarChoicesPanel) avatarChoicesPanel.hidden = !hasChoices;
    if (hasChoices) renderAvatarChoicesGrid();
    const roundsLeft = Math.max(0, MAX_AVATAR_ROUNDS - avatarRenderRounds);
    if (avatarRoundLabel) {
      avatarRoundLabel.textContent = `Round ${Math.min(avatarRenderRounds, MAX_AVATAR_ROUNDS)} of ${MAX_AVATAR_ROUNDS}`;
    }
    if (retryAvatarBtn) {
      retryAvatarBtn.disabled = roundsLeft <= 0;
      retryAvatarBtn.textContent = roundsLeft > 0 ? `Render 3 new (${roundsLeft} left)` : "Limit reached (3/3)";
    }
    if (generateAvatarBtn && !generateAvatarBtn.classList.contains("is-loading")) {
      generateAvatarBtn.disabled = roundsLeft <= 0 && !hasChoices;
    }
    if (avatarRefreshBtn && !avatarRefreshBtn.classList.contains("is-busy")) {
      avatarRefreshBtn.disabled = roundsLeft <= 0;
    }
  };

  const openAvatarLightbox = () => {
    const activeUrl = avatarImgEl?.getAttribute("src") || "";
    if (!avatarLightbox || !avatarLightboxImg || !activeUrl) return;
    const user = studioState.currentUser;
    avatarLightboxImg.src = activeUrl;
    if (avatarLightboxName) {
      avatarLightboxName.textContent = user?.artistName || user?.name || "Your avatar";
    }
    if (avatarLightboxBio) {
      avatarLightboxBio.textContent = user?.bio || "";
      avatarLightboxBio.hidden = !user?.bio;
    }
    if (!avatarLightbox.open) avatarLightbox.showModal();
  };
  avatarImgEl?.addEventListener("click", openAvatarLightbox);
  closeAvatarLightboxBtn?.addEventListener("click", () => {
    if (avatarLightbox?.open) avatarLightbox.close();
  });
  avatarLightbox?.addEventListener("click", (event) => {
    if (event.target === avatarLightbox) avatarLightbox.close();
  });

  const requestNewAvatarBatch = async () => {
    if (avatarRenderRounds >= MAX_AVATAR_ROUNDS) {
      studioToast("You have used all 3 AI avatar rounds. Pick one of your choices or upload your own photo.");
      return;
    }
    setBanner(profileErrorEl, "");
    setBanner(profileSuccessEl, "");
    const previousIds = pendingAvatarChoices.map((c) => c.avatarMediaId).filter(Boolean);
    const origBtnText = generateAvatarBtn?.textContent || "AI avatars (3)";
    if (generateAvatarBtn) {
      generateAvatarBtn.disabled = true;
      generateAvatarBtn.classList.add("is-loading");
      generateAvatarBtn.textContent = "Rendering 3…";
    }
    if (avatarRefreshBtn) {
      avatarRefreshBtn.disabled = true;
      avatarRefreshBtn.classList.add("is-busy");
    }
    if (retryAvatarBtn) {
      retryAvatarBtn.disabled = true;
      retryAvatarBtn.classList.add("is-loading");
      retryAvatarBtn.textContent = "Rendering 3…";
    }
    try {
      const res = await fetch("/api/account/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          preview: true,
          count: 3,
          discardMediaIds: previousIds,
          artistName: (artistNameInput?.value || "").trim(),
          bio: (bioInput?.value || "").trim(),
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Avatar generation failed (${res.status})`);
      const candidates = Array.isArray(payload.candidates) && payload.candidates.length
        ? payload.candidates
        : payload.avatarMediaId
          ? [{ avatarMediaId: payload.avatarMediaId, avatarUrl: payload.avatarUrl }]
          : [];
      if (!candidates.length) throw new Error("No avatar options were returned.");
      avatarRenderRounds += 1;
      pendingAvatarChoices = candidates;
      selectedChoiceIdx = 0;
      renderAvatarPreviewState();
      studioToast(`3 new AI avatars ready (round ${avatarRenderRounds} of ${MAX_AVATAR_ROUNDS}).`);
    } catch (error) {
      setBanner(profileErrorEl, error.message || "Could not generate AI avatars.");
    } finally {
      if (generateAvatarBtn) {
        generateAvatarBtn.disabled = false;
        generateAvatarBtn.classList.remove("is-loading");
        generateAvatarBtn.textContent = origBtnText;
      }
      if (avatarRefreshBtn) {
        avatarRefreshBtn.disabled = false;
        avatarRefreshBtn.classList.remove("is-busy");
      }
      if (retryAvatarBtn) {
        retryAvatarBtn.classList.remove("is-loading");
      }
      renderAvatarPreviewState();
    }
  };

  generateAvatarBtn?.addEventListener("click", requestNewAvatarBatch);
  avatarRefreshBtn?.addEventListener("click", requestNewAvatarBatch);
  retryAvatarBtn?.addEventListener("click", requestNewAvatarBatch);
  cancelAvatarBtn?.addEventListener("click", async () => {
    const discardIds = pendingAvatarChoices.map((c) => c.avatarMediaId).filter(Boolean);
    pendingAvatarChoices = [];
    selectedChoiceIdx = 0;
    renderAvatarPreviewState();
    if (discardIds.length) {
      fetch("/api/account/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ discardOnly: true, discardMediaIds: discardIds }),
      }).catch(() => {});
    }
  });
  acceptAvatarBtn?.addEventListener("click", async () => {
    const chosen = pendingAvatarChoices[selectedChoiceIdx];
    if (!chosen?.avatarMediaId) return;
    const discardIds = pendingAvatarChoices
      .map((c) => c.avatarMediaId)
      .filter((id) => id && id !== chosen.avatarMediaId);
    acceptAvatarBtn.disabled = true;
    acceptAvatarBtn.classList.add("is-loading");
    try {
      const res = await fetch("/api/account/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          acceptAvatarMediaId: chosen.avatarMediaId,
          discardMediaIds: discardIds,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Could not save avatar (${res.status})`);
      if (payload.user) studioState.currentUser = payload.user;
      pendingAvatarChoices = [];
      selectedChoiceIdx = 0;
      renderAvatarPreviewState();
      setBanner(profileSuccessEl, "Avatar saved to your Cloudflare D1 profile.");
      studioToast("New avatar saved.");
    } catch (error) {
      setBanner(profileErrorEl, error.message || "Could not save avatar.");
    } finally {
      acceptAvatarBtn.disabled = false;
      acceptAvatarBtn.classList.remove("is-loading");
    }
  });

  // Upload your own photo for avatar
  uploadAvatarBtn?.addEventListener("click", () => uploadAvatarInput?.click());
  uploadAvatarInput?.addEventListener("change", async () => {
    const file = uploadAvatarInput.files?.[0];
    uploadAvatarInput.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setBanner(profileErrorEl, "Please select an image file (PNG, JPG, WebP, or GIF).");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setBanner(profileErrorEl, "Please choose an image under 4 MB.");
      return;
    }
    setBanner(profileErrorEl, "");
    setBanner(profileSuccessEl, "");
    const origText = uploadAvatarBtn?.textContent || "Upload photo";
    if (uploadAvatarBtn) {
      uploadAvatarBtn.disabled = true;
      uploadAvatarBtn.classList.add("is-loading");
      uploadAvatarBtn.textContent = "Uploading…";
    }
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/account/avatar", {
        method: "POST",
        body: formData,
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Avatar upload failed (${res.status})`);
      if (payload.user) studioState.currentUser = payload.user;
      pendingAvatarChoices = [];
      selectedChoiceIdx = 0;
      renderAvatarPreviewState();
      setBanner(profileSuccessEl, "Custom photo uploaded and saved to Cloudflare D1.");
      studioToast("Custom avatar saved.");
    } catch (error) {
      setBanner(profileErrorEl, error.message || "Could not upload avatar.");
    } finally {
      if (uploadAvatarBtn) {
        uploadAvatarBtn.disabled = false;
        uploadAvatarBtn.classList.remove("is-loading");
        uploadAvatarBtn.textContent = origText;
      }
    }
  });

  generateIdentityBtn?.addEventListener("click", async () => {
    setBanner(profileErrorEl, "");
    setBanner(profileSuccessEl, "");
    const origText = generateIdentityBtn.textContent;
    generateIdentityBtn.disabled = true;
    generateIdentityBtn.classList.add("is-loading");
    generateIdentityBtn.textContent = "Generating…";
    try {
      const res = await fetch("/api/account/generate-identity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: (profileNameInput?.value || studioState.currentUser?.name || "").trim(),
          vibe: (bioInput?.value || "").trim(),
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Could not generate identity (${res.status})`);
      if (artistNameInput && payload.artistName) artistNameInput.value = payload.artistName;
      if (bioInput && payload.bio) bioInput.value = payload.bio;
      setBanner(profileSuccessEl, "Generated a new artist name & bio — click Save profile to keep it.");
    } catch (error) {
      setBanner(profileErrorEl, error.message || "Could not generate artist name & bio.");
    } finally {
      generateIdentityBtn.disabled = false;
      generateIdentityBtn.classList.remove("is-loading");
      generateIdentityBtn.textContent = origText;
    }
  });

  profileForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    setBanner(profileErrorEl, "");
    setBanner(profileSuccessEl, "");
    const origText = saveProfileBtn?.textContent || "Save profile";
    if (saveProfileBtn) {
      saveProfileBtn.disabled = true;
      saveProfileBtn.classList.add("is-loading");
      saveProfileBtn.textContent = "Saving…";
    }
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: (profileNameInput?.value || "").trim(),
          artistName: (artistNameInput?.value || "").trim(),
          bio: (bioInput?.value || "").trim(),
          themePreference: selectedThemePref,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Could not save profile (${res.status})`);
      if (payload.user) {
        studioState.currentUser = payload.user;
        applyTheme(payload.user.themePreference || "auto");
      }
      syncAuthUi();
      setBanner(profileSuccessEl, "Profile saved to Cloudflare D1.");
      studioToast("Account profile saved.");
    } catch (error) {
      setBanner(profileErrorEl, error.message || "Could not save profile.");
    } finally {
      if (saveProfileBtn) {
        saveProfileBtn.disabled = false;
        saveProfileBtn.classList.remove("is-loading");
        saveProfileBtn.textContent = origText;
      }
    }
  });

  toggleCmsBtn?.addEventListener("click", () => {
    closeModal();
    window.toggleRecorderCmsEditMode?.();
  });

  const setBanner = (el, msg) => {
    if (!el) return;
    el.textContent = msg || "";
    el.hidden = !msg;
  };
  const showAuthError = (msg) => setBanner(errorEl, msg);

  const showAuthPane = (pane) => {
    if (signedOutView) signedOutView.hidden = pane !== "auth";
    if (forgotView) forgotView.hidden = pane !== "forgot";
    if (resetView) resetView.hidden = pane !== "reset";
    if (signedInView) signedInView.hidden = pane !== "profile";
    if (pane === "forgot" && titleEl) titleEl.textContent = "Forgot password";
    if (pane === "reset" && titleEl) titleEl.textContent = "Choose a new password";
  };

  const setAuthMode = (mode) => {
    authMode = mode === "register" ? "register" : "login";
    const isReg = authMode === "register";
    tabLogin?.classList.toggle("is-active", !isReg);
    tabLogin?.setAttribute("aria-selected", String(!isReg));
    tabRegister?.classList.toggle("is-active", isReg);
    tabRegister?.setAttribute("aria-selected", String(isReg));
    if (nameField) nameField.hidden = !isReg;
    if (linksRow) linksRow.hidden = isReg;
    if (passwordInput) passwordInput.autocomplete = isReg ? "new-password" : "current-password";
    if (titleEl) titleEl.textContent = isReg ? "Create your account" : "Sign in to Recorder";
    if (submitBtn) submitBtn.textContent = isReg ? "Create account" : "Sign in";
    if (hintEl) {
      hintEl.textContent = isReg
        ? "The first account created becomes the Admin account with music rendering privileges."
        : "Sign in with your admin account to render music with ElevenLabs or Cloudflare Workers AI.";
    }
    showAuthPane("auth");
    showAuthError("");
    setBanner(successEl, "");
  };

  const syncAuthUi = () => {
    const user = studioState.currentUser;
    const signedIn = Boolean(user);
    const isAdmin = user?.role === "admin";
    openBtn.classList.toggle("is-signed-in", signedIn);
    openBtn.classList.toggle("is-admin", isAdmin);
    if (isAdmin) window.refreshRenderCredits?.();
    if (statusDot) statusDot.hidden = !signedIn;
    openBtn.title = signedIn
      ? `${user.name} (${isAdmin ? "Admin" : "Member"})`
      : "Sign in / Create account";

    if (signedIn) {
      showAuthPane("profile");
      if (titleEl) titleEl.textContent = "Your account";
      const initials = (user.artistName || user.name || user.email || "U")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");
      if (avatarEl) avatarEl.textContent = initials || "R";
      if (profileNameEl) profileNameEl.textContent = user.name || "Creator";
      if (profileArtistLabel) {
        profileArtistLabel.textContent = user.artistName ? `Artist · ${user.artistName}` : "";
        profileArtistLabel.hidden = !user.artistName;
      }
      if (profileEmailEl) profileEmailEl.textContent = user.email || "";
      if (profileRoleEl) {
        profileRoleEl.textContent = isAdmin
          ? "Admin · Music rendering & Light CMS enabled"
          : "Member · Manage your own library tracks & profile";
        profileRoleEl.classList.toggle("is-admin", isAdmin);
      }
      if (profileNameInput && document.activeElement !== profileNameInput) profileNameInput.value = user.name || "";
      if (artistNameInput && document.activeElement !== artistNameInput) artistNameInput.value = user.artistName || "";
      if (bioInput && document.activeElement !== bioInput) bioInput.value = user.bio || "";
      if (user.themePreference) {
        setThemePrefUi(user.themePreference);
        applyTheme(user.themePreference, { savePref: true });
      }
      if (adminCmsBox) adminCmsBox.hidden = !isAdmin;
    } else if (!pendingResetToken) {
      pendingAvatarChoices = [];
      selectedChoiceIdx = 0;
      avatarRenderRounds = 0;
      if (adminCmsBox) adminCmsBox.hidden = true;
      setAuthMode(authMode);
    }
    renderAvatarPreviewState();
    syncLibraryEditPermissions();
    window.syncRecorderCmsUi?.();
    updateRendererInterface();
  };

  const openResetPane = (token = "") => {
    pendingResetToken = token;
    if (resetTokenInput) resetTokenInput.value = token;
    if (resetTokenField) resetTokenField.hidden = Boolean(token);
    setBanner(resetError, "");
    showAuthPane("reset");
    if (!dialog.open) dialog.showModal();
  };

  const openModal = (preferredMode) => {
    if (preferredMode === "forgot") {
      setBanner(forgotError, "");
      setBanner(forgotSuccess, "");
      if (forgotEmailInput && emailInput?.value) forgotEmailInput.value = emailInput.value;
      showAuthPane("forgot");
      if (!dialog.open) dialog.showModal();
      return;
    }
    if (preferredMode && !studioState.currentUser) setAuthMode(preferredMode);
    syncAuthUi();
    showAuthError("");
    if (!dialog.open) dialog.showModal();
  };

  const closeModal = () => {
    if (dialog.open) dialog.close();
  };

  window.syncRecorderAuthUi = syncAuthUi;
  window.openRecorderAuthModal = openModal;

  openBtn.addEventListener("click", () => openModal());
  closeBtn?.addEventListener("click", closeModal);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeModal();
  });
  tabLogin?.addEventListener("click", () => setAuthMode("login"));
  tabRegister?.addEventListener("click", () => setAuthMode("register"));
  forgotLink?.addEventListener("click", () => openModal("forgot"));
  backToLoginLink?.addEventListener("click", () => setAuthMode("login"));
  haveTokenLink?.addEventListener("click", () => openResetPane(""));
  resetBackLink?.addEventListener("click", () => {
    pendingResetToken = "";
    setAuthMode("login");
  });

  forgotForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    setBanner(forgotError, "");
    setBanner(forgotSuccess, "");
    const email = (forgotEmailInput?.value || "").trim();
    const origText = forgotSubmitBtn?.textContent || "Send reset link";
    if (forgotSubmitBtn) {
      forgotSubmitBtn.disabled = true;
      forgotSubmitBtn.classList.add("is-loading");
      forgotSubmitBtn.textContent = "Sending…";
    }
    try {
      const res = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Request returned ${res.status}`);
      if (payload.devResetToken) {
        openResetPane(payload.devResetToken);
        studioToast("Local dev mode: enter your new password to complete reset.");
      } else {
        setBanner(forgotSuccess, payload.message || "If an account exists for that email, a reset link has been sent.");
      }
    } catch (error) {
      setBanner(forgotError, error.message || "Could not send reset link.");
    } finally {
      if (forgotSubmitBtn) {
        forgotSubmitBtn.disabled = false;
        forgotSubmitBtn.classList.remove("is-loading");
        forgotSubmitBtn.textContent = origText;
      }
    }
  });

  resetForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    setBanner(resetError, "");
    const token = (resetTokenInput?.value || pendingResetToken || "").trim();
    const password = resetPwInput?.value || "";
    const confirm = resetConfirmInput?.value || "";
    if (!token) {
      setBanner(resetError, "Please paste your reset code.");
      return;
    }
    if (password !== confirm) {
      setBanner(resetError, "Passwords do not match.");
      return;
    }
    const origText = resetSubmitBtn?.textContent || "Update password & sign in";
    if (resetSubmitBtn) {
      resetSubmitBtn.disabled = true;
      resetSubmitBtn.classList.add("is-loading");
      resetSubmitBtn.textContent = "Updating password…";
    }
    try {
      const res = await fetch("/api/auth/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Reset returned ${res.status}`);
      pendingResetToken = "";
      if (resetPwInput) resetPwInput.value = "";
      if (resetConfirmInput) resetConfirmInput.value = "";
      studioState.currentUser = payload.user || null;
      syncAuthUi();
      closeModal();
      studioToast(`Password updated! Signed in as ${studioState.currentUser?.name}.`);
    } catch (error) {
      setBanner(resetError, error.message || "Could not reset password.");
    } finally {
      if (resetSubmitBtn) {
        resetSubmitBtn.disabled = false;
        resetSubmitBtn.classList.remove("is-loading");
        resetSubmitBtn.textContent = origText;
      }
    }
  });

  changePwForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    setBanner(changePwError, "");
    setBanner(changePwSuccess, "");
    const currentPassword = currentPwInput?.value || "";
    const newPassword = newPwInput?.value || "";
    const origText = changePwSubmitBtn?.textContent || "Save new password";
    if (changePwSubmitBtn) {
      changePwSubmitBtn.disabled = true;
      changePwSubmitBtn.classList.add("is-loading");
      changePwSubmitBtn.textContent = "Saving…";
    }
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Request returned ${res.status}`);
      if (currentPwInput) currentPwInput.value = "";
      if (newPwInput) newPwInput.value = "";
      setBanner(changePwSuccess, "Password updated successfully.");
    } catch (error) {
      setBanner(changePwError, error.message || "Could not change password.");
    } finally {
      if (changePwSubmitBtn) {
        changePwSubmitBtn.disabled = false;
        changePwSubmitBtn.classList.remove("is-loading");
        changePwSubmitBtn.textContent = origText;
      }
    }
  });

  // Check if user arrived via a ?reset=<token> link
  const urlParams = new URLSearchParams(window.location.search);
  const incomingReset = urlParams.get("reset");
  if (incomingReset) {
    urlParams.delete("reset");
    const cleanUrl = `${window.location.pathname}${urlParams.toString() ? `?${urlParams.toString()}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", cleanUrl);
    openResetPane(incomingReset);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showAuthError("");
    const email = (emailInput?.value || "").trim();
    const password = passwordInput?.value || "";
    const name = (nameInput?.value || "").trim();
    const endpoint = authMode === "register" ? "/api/auth/register" : "/api/auth/login";
    const origText = submitBtn?.textContent || "Submit";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add("is-loading");
      submitBtn.textContent = authMode === "register" ? "Creating account…" : "Signing in…";
    }
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(authMode === "register" ? { email, password, name } : { email, password }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Request returned ${res.status}`);
      studioState.currentUser = payload.user || null;
      if (passwordInput) passwordInput.value = "";
      syncAuthUi();
      closeModal();
      const roleMsg = studioState.currentUser?.role === "admin"
        ? " (Admin — music rendering enabled)"
        : " (Member)";
      studioToast(authMode === "register"
        ? `Account created! Signed in as ${studioState.currentUser?.name}${roleMsg}.`
        : `Welcome back, ${studioState.currentUser?.name}${roleMsg}.`);
    } catch (error) {
      showAuthError(error.message || "Authentication failed.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove("is-loading");
        submitBtn.textContent = origText;
      }
    }
  });

  logoutBtn?.addEventListener("click", async () => {
    logoutBtn.disabled = true;
    logoutBtn.classList.add("is-loading");
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Clear local state regardless.
    } finally {
      logoutBtn.disabled = false;
      logoutBtn.classList.remove("is-loading");
      studioState.currentUser = null;
      syncAuthUi();
      closeModal();
      studioToast("Signed out.");
    }
  });

  syncAuthUi();
}

function initLightCms() {
  const headerToggle = document.querySelector("#headerCmsEditButton");
  const toolbar = document.querySelector("#cmsToolbar");
  const dirtyLabel = document.querySelector("#cmsDirtyCount");
  const saveBtn = document.querySelector("#cmsSaveButton");
  const resetBtn = document.querySelector("#cmsResetButton");
  const exitBtn = document.querySelector("#cmsExitButton");

  const defaultCopy = new Map();
  const savedCopy = new Map();
  const dirtyKeys = new Set();
  let editMode = false;

  const ALLOWED_INLINE_TAGS = new Set(["EM", "STRONG", "B", "I", "BR"]);
  const hasOnlyInlineFormatting = (el) => [...el.children].every((c) => ALLOWED_INLINE_TAGS.has(c.tagName) && c.children.length === 0);

  const sanitizeCmsHtml = (raw) => {
    const template = document.createElement("template");
    template.innerHTML = String(raw || "");
    const cleanNode = (node) => {
      if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent || "");
      if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = node.tagName.toUpperCase();
        if (ALLOWED_INLINE_TAGS.has(tag)) {
          const el = document.createElement(tag.toLowerCase());
          node.childNodes.forEach((child) => el.append(cleanNode(child)));
          return el;
        }
        const frag = document.createDocumentFragment();
        node.childNodes.forEach((child) => frag.append(cleanNode(child)));
        return frag;
      }
      return document.createTextNode("");
    };
    const out = document.createElement("div");
    template.content.childNodes.forEach((child) => out.append(cleanNode(child)));
    return out.innerHTML.trim();
  };

  // Auto-tag key headlines, eyebrows, lead paragraphs, slogans, instructions, cards & notes with stable CMS keys
  const discoverEditableNodes = () => {
    const selectors = [
      ".brand-tagline",
      ".side-tagline",
      ".sidebar-quote",
      ".app-footer span",
      ".page-head .eyebrow",
      ".page-head h1",
      ".page-head h2",
      ".page-head p",
      ".page-head .lead",
      ".card-panel > .eyebrow",
      ".card-panel > h3",
      ".card-panel > p",
      ".section-card-head h2",
      ".section-card-head h3",
      ".steps-row li strong",
      ".steps-row li p",
      ".section-head .eyebrow",
      ".section-head h2",
      ".section-head h3",
      ".saved-library-header .eyebrow",
      ".saved-library-header h2",
      ".saved-library-header h3",
      ".library-note",
      ".rights-note",
      ".compose-hero .eyebrow",
      ".compose-hero h2",
      ".compose-hero .lead",
      ".compose-starter-head .eyebrow",
      ".compose-starter-head h3",
      ".compose-starter-head p",
      ".compose-how-steps li strong",
      ".compose-how-steps li > div > span",
      ".compose-genre-block > .micro-label",
      ".genre-starter-card strong",
      ".genre-starter-card span",
      ".genre-starter-card small",
      ".compose-card > h3",
      ".compose-card-head h3",
      ".arrangement-header .micro-label",
      ".arrangement-header h4",
      ".merch-hero .eyebrow",
      ".merch-hero h2",
      ".merch-hero .lead",
      ".merch-edition",
      ".merch-title-row h3",
      ".merch-price",
      ".merch-desc",
    ];
    const seen = new Set();
    let idx = 0;
    document.querySelectorAll(selectors.join(", ")).forEach((el) => {
      if (seen.has(el)) return;
      if (el.closest("dialog, .cms-toolbar, .now-playing-stage, .track-list, .saved-track-list")) return;
      if (el.children.length > 0 && !hasOnlyInlineFormatting(el)) return;
      const text = (el.textContent || "").trim();
      if (!text) return;
      seen.add(el);
      idx += 1;
      const slug = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28) || `node-${idx}`;
      const viewScope = el.closest("[data-view]")?.dataset.view || el.closest(".view-panel")?.id || "global";
      const key = el.dataset.cmsKey || `${viewScope}.${el.tagName.toLowerCase()}.${idx}.${slug}`;
      el.dataset.cmsKey = key;
      const usesHtml = el.children.length > 0;
      if (usesHtml) el.dataset.cmsRich = "true";
      if (!defaultCopy.has(key)) {
        defaultCopy.set(key, usesHtml ? sanitizeCmsHtml(el.innerHTML) : text);
      }
    });
  };

  const applySavedCopy = () => {
    document.querySelectorAll("[data-cms-key]").forEach((el) => {
      const key = el.dataset.cmsKey;
      const val = savedCopy.has(key) ? savedCopy.get(key) : defaultCopy.get(key);
      if (val === undefined) return;
      if (el.dataset.cmsRich === "true" || /<(em|strong|b|i|br)\b/i.test(val)) {
        el.innerHTML = sanitizeCmsHtml(val);
      } else {
        el.textContent = val;
      }
      // Keep MERCH_CATALOG in sync so lightbox & shopping bag reflect CMS edits
      if (key.startsWith("merch.")) {
        const [, prodId, field] = key.split(".");
        const prod = MERCH_CATALOG.find((p) => p.id === prodId);
        if (prod) {
          if (field === "name" && val) prod.name = val;
          else if (field === "desc" && val) prod.desc = val;
          else if (field === "edition" && val) prod.edition = val;
          else if (field === "price") {
            const num = Number(String(val).replace(/[^0-9.]/g, ""));
            if (Number.isFinite(num) && num > 0) prod.price = num;
          }
        }
      }
    });
  };

  const updateDirtyBanner = () => {
    if (!dirtyLabel) return;
    dirtyLabel.textContent = dirtyKeys.size > 0
      ? `${dirtyKeys.size} unsaved ${dirtyKeys.size === 1 ? "change" : "changes"}`
      : "Click any highlighted headline or copy to edit";
  };

  const setEditMode = (next) => {
    const isAdmin = studioState.currentUser?.role === "admin";
    editMode = Boolean(next && isAdmin);
    if (editMode) discoverEditableNodes();
    document.body.classList.toggle("cms-editing", editMode);
    if (toolbar) toolbar.hidden = !editMode;
    if (headerToggle) {
      headerToggle.classList.toggle("is-active", editMode);
      headerToggle.setAttribute("aria-pressed", String(editMode));
    }
    document.querySelectorAll("[data-cms-key]").forEach((el) => {
      if (editMode) {
        el.setAttribute("contenteditable", "true");
        el.setAttribute("spellcheck", "true");
      } else {
        el.removeAttribute("contenteditable");
        el.removeAttribute("spellcheck");
      }
    });
    updateDirtyBanner();
  };

  const syncCmsUi = () => {
    const isAdmin = studioState.currentUser?.role === "admin";
    if (headerToggle) headerToggle.hidden = !isAdmin;
    if (!isAdmin && editMode) setEditMode(false);
  };

  document.addEventListener("input", (event) => {
    if (!editMode) return;
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.dataset.cmsKey) return;
    dirtyKeys.add(target.dataset.cmsKey);
    updateDirtyBanner();
  });

  headerToggle?.addEventListener("click", () => setEditMode(!editMode));
  exitBtn?.addEventListener("click", () => setEditMode(false));

  saveBtn?.addEventListener("click", async () => {
    if (!dirtyKeys.size) {
      studioToast("No unsaved CMS edits.");
      return;
    }
    const entries = {};
    dirtyKeys.forEach((key) => {
      const el = document.querySelector(`[data-cms-key="${CSS.escape(key)}"]`);
      if (!el) return;
      entries[key] = el.dataset.cmsRich === "true" || el.children.length > 0
        ? sanitizeCmsHtml(el.innerHTML)
        : (el.textContent || "").trim();
    });
    const origText = saveBtn.textContent;
    saveBtn.disabled = true;
    saveBtn.classList.add("is-loading");
    saveBtn.textContent = "Saving…";
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entries }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `CMS save failed (${res.status})`);
      savedCopy.clear();
      for (const [k, v] of Object.entries(payload.entries || entries)) {
        savedCopy.set(k, v);
      }
      dirtyKeys.clear();
      updateDirtyBanner();
      studioToast(`Saved ${Object.keys(entries).length} copy update(s) to Cloudflare D1.`);
    } catch (error) {
      studioToast(error.message || "Could not save CMS edits.");
    } finally {
      saveBtn.disabled = false;
      saveBtn.classList.remove("is-loading");
      saveBtn.textContent = origText;
    }
  });

  resetBtn?.addEventListener("click", async () => {
    if (!window.confirm("Reset all customized page headlines and copy back to Recorder defaults?")) return;
    resetBtn.disabled = true;
    resetBtn.classList.add("is-loading");
    try {
      const res = await fetch("/api/cms", { method: "DELETE" });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || `Reset failed (${res.status})`);
      savedCopy.clear();
      dirtyKeys.clear();
      applySavedCopy();
      updateDirtyBanner();
      studioToast("Page copy restored to defaults.");
    } catch (error) {
      studioToast(error.message || "Could not reset CMS copy.");
    } finally {
      resetBtn.disabled = false;
      resetBtn.classList.remove("is-loading");
    }
  });

  window.syncRecorderCmsUi = syncCmsUi;
  window.toggleRecorderCmsEditMode = () => setEditMode(!editMode);
  window.refreshRecorderCmsNodes = () => {
    discoverEditableNodes();
    applySavedCopy();
    if (editMode) setEditMode(true);
  };

  discoverEditableNodes();
  syncCmsUi();
  fetch("/api/cms")
    .then((res) => (res.ok ? res.json() : null))
    .then((payload) => {
      if (!payload?.entries) return;
      for (const [k, v] of Object.entries(payload.entries)) {
        savedCopy.set(k, v);
      }
      applySavedCopy();
    })
    .catch(() => {});
}

function initComposeStarterPanel() {
  const panel = document.querySelector("#composeStarterPanel");
  const grid = document.querySelector("#composeGenreStarters");
  const showBtn = document.querySelector("#showGenreIdeasButton");
  const goCaptureBtn = document.querySelector("#starterGoCaptureButton");
  const blankBtn = document.querySelector("#starterBlankButton");
  if (!panel || !grid) return;

  const GENRE_STARTERS = [
    {
      name: "Rock",
      tagline: "Overdriven guitars, punchy live kit & anthemic lift",
      meta: "122 BPM · Vocals",
      title: "Midnight Overdrive",
      duration: 180,
      vocalMode: "generated",
      gender: "male",
      scene: "A wide-open highway at dusk turning into a driving arena-rock anthem with gritty tube guitars, crashing cymbals, and an unforgettable soaring chorus.",
      instruments: [
        { label: "Overdrive guitar", value: "crunchy overdriven electric guitar" },
        { label: "Live rock drums", value: "punchy live rock drum kit" },
        { label: "Electric bass", value: "driving picked electric bass" },
        { label: "Hammond organ", value: "warm Hammond B3 organ swell" },
        { label: "Lead guitar", value: "soaring electric lead guitar" },
        { label: "Room reverb", value: "wide analog studio room reverb" },
      ],
      checked: ["crunchy overdriven electric guitar", "punchy live rock drum kit", "driving picked electric bass", "soaring electric lead guitar"],
    },
    {
      name: "Folk",
      tagline: "Nordic fiddle, nyckelharpa & warm cedar room tone",
      meta: "98 BPM · Acoustic",
      title: "Pine & Lantern",
      duration: 180,
      vocalMode: "generated",
      gender: "female",
      scene: "A timber cabin by a frozen lake at first light — intimate bowed strings and fingerpicked guitar opening into a luminous Nordic folk refrain.",
      instruments: [
        { label: "Fiddle", value: "expressive solo fiddle" },
        { label: "Nyckelharpa", value: "resonant nyckelharpa" },
        { label: "Acoustic guitar", value: "fingerpicked acoustic guitar" },
        { label: "Frame drum", value: "restrained frame drum" },
        { label: "Upright bass", value: "warm upright bass" },
        { label: "Accordion", value: "warm folk accordion" },
      ],
      checked: ["expressive solo fiddle", "resonant nyckelharpa", "fingerpicked acoustic guitar", "restrained frame drum"],
    },
    {
      name: "Punk",
      tagline: "Raw 172 BPM power chords, snappy snare & shout-along hook",
      meta: "172 BPM · High Energy",
      title: "Concrete Static",
      duration: 120,
      vocalMode: "generated",
      gender: "male",
      scene: "Sweaty basement club energy — frantic fuzz power chords, racing hi-hats, and defiant gang-vocal choruses that hit from bar one.",
      instruments: [
        { label: "Fuzz guitar", value: "raw distorted punk power-chord guitar" },
        { label: "Fast punk drums", value: "fast driving punk rock drums" },
        { label: "Gritty bass", value: "aggressive picked punk bass" },
        { label: "Gang vocals", value: "shouted punk gang backing vocals" },
        { label: "Tape saturation", value: "gritty analog tape saturation" },
      ],
      checked: ["raw distorted punk power-chord guitar", "fast driving punk rock drums", "aggressive picked punk bass", "shouted punk gang backing vocals"],
    },
    {
      name: "Heavy Metal",
      tagline: "Drop-D chug riffs, double-kick thunder & twin leads",
      meta: "145 BPM · Heavy",
      title: "Iron Horizon",
      duration: 240,
      vocalMode: "generated",
      gender: "male",
      scene: "Storm clouds over volcanic cliffs — crushing drop-tuned palm-muted riffs, galloping double-kick drums, and harmonized twin lead guitars.",
      instruments: [
        { label: "High-gain guitar", value: "heavy drop-tuned high-gain metal rhythm guitar" },
        { label: "Double-kick drums", value: "thunderous double-bass metal drums" },
        { label: "Metal bass", value: "growling distorted metal bass" },
        { label: "Twin lead guitar", value: "harmonized shredding lead guitars" },
        { label: "Dark choir pad", value: "ominous orchestral choir pad" },
      ],
      checked: ["heavy drop-tuned high-gain metal rhythm guitar", "thunderous double-bass metal drums", "growling distorted metal bass", "harmonized shredding lead guitars"],
    },
    {
      name: "Alternative",
      tagline: "90s quiet-loud dynamics, chorus bass & moody hooks",
      meta: "112 BPM · Textured",
      title: "Paper Satellites",
      duration: 180,
      vocalMode: "generated",
      gender: "female",
      scene: "Rainy neon alleyways after midnight — shimmering chorus-drenched verses that erupt into fuzzy, bittersweet alternative rock choruses.",
      instruments: [
        { label: "Jazzmaster guitar", value: "chorus-drenched alternative electric guitar" },
        { label: "Fuzz wall", value: "big muff shoegaze fuzz guitar" },
        { label: "Tight indie drums", value: "dry punchy alternative rock drums" },
        { label: "Melodic bass", value: "melodic chorus electric bass" },
        { label: "Spring reverb", value: "vintage spring reverb texture" },
      ],
      checked: ["chorus-drenched alternative electric guitar", "big muff shoegaze fuzz guitar", "dry punchy alternative rock drums", "melodic chorus electric bass"],
    },
    {
      name: "Soul & Funk",
      tagline: "Tight pocket groove, horn stabs, clavinet & Rhodes",
      meta: "106 BPM · Groove",
      title: "Velvet Pocket",
      duration: 180,
      vocalMode: "generated",
      gender: "female",
      scene: "Golden-hour rooftop block party — rubbery slap bass, crisp wah guitar, warm Rhodes chords, and brass stabs riding an irresistible pocket.",
      instruments: [
        { label: "Funk bass", value: "syncopated groove electric bass" },
        { label: "Wah guitar", value: "percussive wah-wah funk rhythm guitar" },
        { label: "Brass section", value: "tight soul horn section stabs" },
        { label: "Fender Rhodes", value: "warm vintage Fender Rhodes electric piano" },
        { label: "Pocket drums", value: "crisp dry funk pocket drums" },
        { label: "Clavinet", value: "funky Hohner clavinet riff" },
      ],
      checked: ["syncopated groove electric bass", "percussive wah-wah funk rhythm guitar", "tight soul horn section stabs", "warm vintage Fender Rhodes electric piano", "crisp dry funk pocket drums"],
    },
    {
      name: "Electronica",
      tagline: "Analog arpeggios, modular pads & nocturnal pulse",
      meta: "118 BPM · Synth",
      title: "Glass Signal",
      duration: 240,
      vocalMode: "instrumental",
      gender: "any",
      scene: "A quiet train gliding across a glowing city bridge before dawn — warm analog arpeggios, deep sub pulse, and shimmering modular harmonies.",
      instruments: [
        { label: "Analog synth", value: "warm analog polysynth lead" },
        { label: "Modular arpeggio", value: "hypnotic modular synth arpeggio" },
        { label: "Sub bass", value: "deep analog synth sub bass" },
        { label: "Electronic drums", value: "crisp textured electronic percussion" },
        { label: "Shimmer reverb", value: "luminous shimmer reverb pad" },
        { label: "Tape delay", value: "dubby analog tape delay" },
      ],
      checked: ["warm analog polysynth lead", "hypnotic modular synth arpeggio", "deep analog synth sub bass", "crisp textured electronic percussion"],
    },
    {
      name: "Ambient",
      tagline: "Drifting tape loops, bowed textures & vast stillness",
      meta: "Free tempo · Drift",
      title: "Slow Horizon",
      duration: 300,
      vocalMode: "instrumental",
      gender: "any",
      scene: "Mist rising slowly off a mirror-still fjord — weightless analog tape pads, distant felt piano harmonics, and warm granular swells.",
      instruments: [
        { label: "Ambient pad", value: "evolving warm analog ambient pad" },
        { label: "Felt piano", value: "soft intimate felt piano" },
        { label: "Bowed cello", value: "long atmospheric bowed cello harmonics" },
        { label: "Tape loops", value: "warm degraded analog tape loops" },
        { label: "Cathedral reverb", value: "vast lush cathedral reverb" },
      ],
      checked: ["evolving warm analog ambient pad", "soft intimate felt piano", "warm degraded analog tape loops", "vast lush cathedral reverb"],
    },
    {
      name: "EDM",
      tagline: "Euphoric builds, sidechain supersaws & 128 BPM drop",
      meta: "128 BPM · Club",
      title: "Neon Zenith",
      duration: 180,
      vocalMode: "generated",
      gender: "female",
      scene: "Festival mainstage under laser skies — soaring vocal hooks, rising white-noise tension, and a massive sidechained supersaw drop.",
      instruments: [
        { label: "Supersaw synth", value: "wide sidechained supersaw lead synth" },
        { label: "Four-on-floor kick", value: "punchy 128 BPM EDM kick and clap" },
        { label: "Pluck synth", value: "bright melodic progressive house pluck" },
        { label: "Sub bass", value: "heavy club sub bass" },
        { label: "Riser FX", value: "sweeping white-noise risers and impacts" },
      ],
      checked: ["wide sidechained supersaw lead synth", "punchy 128 BPM EDM kick and clap", "bright melodic progressive house pluck", "heavy club sub bass"],
    },
    {
      name: "Country",
      tagline: "Acoustic strums, pedal steel swells & warm storytelling",
      meta: "96 BPM · Acoustic",
      title: "Dust & Porchlight",
      duration: 180,
      vocalMode: "generated",
      gender: "male",
      scene: "A gravel road winding home at sunset — warm strummed dreadnought guitar, crying pedal steel swells, and heartfelt storytelling vocals.",
      instruments: [
        { label: "Acoustic guitar", value: "warm strummed dreadnought acoustic guitar" },
        { label: "Pedal steel", value: "weeping pedal steel guitar swells" },
        { label: "Telecaster twang", value: "clean vintage Telecaster country guitar" },
        { label: "Brushed drums", value: "steady country train-beat drums" },
        { label: "Warm bass", value: "round vintage electric bass" },
      ],
      checked: ["warm strummed dreadnought acoustic guitar", "weeping pedal steel guitar swells", "steady country train-beat drums", "round vintage electric bass"],
    },
    {
      name: "Jazz",
      tagline: "Walking upright bass, brushed snare & smoky tenor sax",
      meta: "108 BPM · Lounge",
      title: "Blue Hour Quartet",
      duration: 240,
      vocalMode: "instrumental",
      gender: "any",
      scene: "A dimly lit basement jazz club at 1 AM — velvety tenor saxophone, walking upright bass, brushed ride cymbal, and rich Steinway voicings.",
      instruments: [
        { label: "Tenor saxophone", value: "smoky expressive tenor saxophone" },
        { label: "Grand piano", value: "warm jazz grand piano chords" },
        { label: "Upright bass", value: "walking acoustic upright bass" },
        { label: "Brushed jazz kit", value: "swung brushed snare and ride cymbal" },
        { label: "Muted trumpet", value: "intimate Harmon-muted trumpet" },
      ],
      checked: ["smoky expressive tenor saxophone", "warm jazz grand piano chords", "walking acoustic upright bass", "swung brushed snare and ride cymbal"],
    },
    {
      name: "Blues",
      tagline: "Tube-amp slide guitar, Hammond swell & slow 12-bar pocket",
      meta: "76 BPM · Gritty",
      title: "Crossroad Amber",
      duration: 180,
      vocalMode: "generated",
      gender: "male",
      scene: "Rain drumming on a tin roof at midnight — stinging vintage tube-amp slide guitar, slow 12-bar groove, and smoky Hammond organ swells.",
      instruments: [
        { label: "Slide guitar", value: "gritty tube-amp blues slide guitar" },
        { label: "Hammond organ", value: "smoky Hammond B3 organ" },
        { label: "Slow blues drums", value: "laid-back 12-bar blues shuffle drums" },
        { label: "Warm bass", value: "deep walking blues bass" },
        { label: "Blues harmonica", value: "expressive wailing blues harmonica" },
      ],
      checked: ["gritty tube-amp blues slide guitar", "smoky Hammond B3 organ", "laid-back 12-bar blues shuffle drums", "deep walking blues bass"],
    },
    {
      name: "Hip-Hop & Lo-Fi",
      tagline: "Dusty vinyl boom-bap, warm Rhodes & deep sub bass",
      meta: "88 BPM · Chill",
      title: "Subway Rain Loop",
      duration: 180,
      vocalMode: "instrumental",
      gender: "any",
      scene: "Late-night studio desk with city lights through rain-streaked glass — swung dusty boom-bap drums, jazzy Rhodes chords, and subtle vinyl crackle.",
      instruments: [
        { label: "Boom-bap drums", value: "dusty swung lo-fi boom-bap drums" },
        { label: "Jazzy Rhodes", value: "warm detuned lo-fi Rhodes chords" },
        { label: "808 sub bass", value: "deep smooth 808 sub bass" },
        { label: "Vinyl crackle", value: "subtle warm vinyl crackle texture" },
        { label: "Muted guitar", value: "soft jazzy muted electric guitar licks" },
      ],
      checked: ["dusty swung lo-fi boom-bap drums", "warm detuned lo-fi Rhodes chords", "deep smooth 808 sub bass", "subtle warm vinyl crackle texture"],
    },
    {
      name: "Cinematic",
      tagline: "Sweeping string ostinatos, brass swells & widescreen drums",
      meta: "100 BPM · Score",
      title: "Northern Dawn",
      duration: 240,
      vocalMode: "instrumental",
      gender: "any",
      scene: "First sunlight cresting a snowy mountain ridge — delicate piano motif building into sweeping orchestral strings, warm French horns, and taiko percussion.",
      instruments: [
        { label: "String ensemble", value: "sweeping cinematic orchestral strings" },
        { label: "French horns", value: "warm heroic French horn swells" },
        { label: "Grand piano", value: "resonant cinematic grand piano" },
        { label: "Taiko percussion", value: "deep cinematic taiko percussion" },
        { label: "Ambient choir", value: "ethereal wordless cinematic choir" },
      ],
      checked: ["sweeping cinematic orchestral strings", "warm heroic French horn swells", "resonant cinematic grand piano", "deep cinematic taiko percussion"],
    },
    {
      name: "TR-808 & Reese Sub-Bass",
      tagline: "Seismic 35 Hz 808 sub, Alpha Juno Reese growl & TR-909 punch",
      meta: "140 BPM · Colossal Bass",
      title: "Subterranean Pressure",
      duration: 180,
      vocalMode: "instrumental",
      gender: "any",
      scene: "Concrete warehouse walls trembling at 2 AM — chest-rattling Roland TR-808 sub drops locked beneath a growling Alpha Juno Reese bassline and razor-sharp TR-909 percussion.",
      instruments: [
        { label: "Roland TR-808 Sub", value: "seismic sub-heavy Roland TR-808 808 bass with chest-rattling 35 Hz sine weight and warm harmonic saturation" },
        { label: "Alpha Juno Reese", value: "massive detuned Roland Alpha Juno Reese bassline with growling mid-range filter movement and colossal sub foundation" },
        { label: "TR-808 & TR-909 Kit", value: "punchy analog Roland TR-808 and TR-909 electronic drum kit with crisp hi-hats and deep sub kick" },
        { label: "Roland Juno-106 Pad", value: "lush warm Roland Juno-106 analog chorus pad with gentle tape wobble" },
        { label: "Moog Sub 37", value: "thick analog Moog Sub 37 bass with gritty ladder-filter drive and tight low-end punch" },
      ],
      checked: [
        "seismic sub-heavy Roland TR-808 808 bass with chest-rattling 35 Hz sine weight and warm harmonic saturation",
        "massive detuned Roland Alpha Juno Reese bassline with growling mid-range filter movement and colossal sub foundation",
        "punchy analog Roland TR-808 and TR-909 electronic drum kit with crisp hi-hats and deep sub kick",
        "lush warm Roland Juno-106 analog chorus pad with gentle tape wobble",
      ],
      bedInstruments: [
        "seismic sub-heavy Roland TR-808 808 bass with chest-rattling 35 Hz sine weight and warm harmonic saturation",
      ],
    },
    {
      name: "Acid TB-303 & TR-909",
      tagline: "Squelchy 303 resonance, Moog drive & 132 BPM club pulse",
      meta: "132 BPM · Acid Synth",
      title: "Silver Resonance",
      duration: 240,
      vocalMode: "instrumental",
      gender: "any",
      scene: "Strobe-lit underground tunnel — hypnotic Roland TB-303 acid filter sweeps climbing over a relentless TR-909 groove and JP-8000 supersaw chords.",
      instruments: [
        { label: "Roland TB-303 Acid", value: "squelchy high-resonance Roland TB-303 acid bassline synth" },
        { label: "TR-808 & TR-909 Kit", value: "punchy analog Roland TR-808 and TR-909 electronic drum kit with crisp hi-hats and deep sub kick" },
        { label: "Moog Sub 37", value: "thick analog Moog Sub 37 bass with gritty ladder-filter drive and tight low-end punch" },
        { label: "JP-8000 Supersaw", value: "wall-of-sound wide detuned Roland JP-8000 supersaw synth lead" },
      ],
      checked: [
        "squelchy high-resonance Roland TB-303 acid bassline synth",
        "punchy analog Roland TR-808 and TR-909 electronic drum kit with crisp hi-hats and deep sub kick",
        "thick analog Moog Sub 37 bass with gritty ladder-filter drive and tight low-end punch",
      ],
    },
    {
      name: "Juno-106 & Prophet-5",
      tagline: "Lush analog chorus pads, Prophet brass & DX7 glass arps",
      meta: "108 BPM · Analog Synthwave",
      title: "Chrome Twilight",
      duration: 240,
      vocalMode: "instrumental",
      gender: "any",
      scene: "Night drive along a wet coastal highway — warm Roland Juno-106 chorus chords, Sequential Prophet-5 lead hooks, shimmering Yamaha DX7 arpeggios, and Minimoog bass.",
      instruments: [
        { label: "Roland Juno-106 Pad", value: "lush warm Roland Juno-106 analog chorus pad with gentle tape wobble" },
        { label: "Sequential Prophet-5", value: "warm polyphonic Sequential Prophet-5 analog brass and lead synth" },
        { label: "Yamaha DX7 Glass Arp", value: "crystalline FM Yamaha DX7 glass arpeggio synth with ping-pong delay" },
        { label: "Minimoog Model D", value: "classic fat three-oscillator Minimoog Model D analog bass" },
        { label: "TR-808 & TR-909 Kit", value: "punchy analog Roland TR-808 and TR-909 electronic drum kit with crisp hi-hats and deep sub kick" },
      ],
      checked: [
        "lush warm Roland Juno-106 analog chorus pad with gentle tape wobble",
        "warm polyphonic Sequential Prophet-5 analog brass and lead synth",
        "crystalline FM Yamaha DX7 glass arpeggio synth with ping-pong delay",
        "classic fat three-oscillator Minimoog Model D analog bass",
      ],
    },
    {
      name: "CS-80 & Mellotron Darkwave",
      tagline: "Colossal CS-80 braaam, Mellotron choir & Oberheim shimmer",
      meta: "94 BPM · Cinema Synth",
      title: "Monolith Fog",
      duration: 240,
      vocalMode: "instrumental",
      gender: "any",
      scene: "Towering brutalist silhouettes in freezing mist — massive Yamaha CS-80 brass-sub swells, haunted Mellotron M400 tape choir, and wide Oberheim OB-Xa shimmer.",
      instruments: [
        { label: "CS-80 Braaam Sub", value: "colossal cinematic Yamaha CS-80 braaam brass and distorted sub-bass blast" },
        { label: "Mellotron M400 Choir", value: "haunting detuned vintage Mellotron M400 tape choir" },
        { label: "Oberheim OB-Xa Shimmer", value: "ethereal octave-stacked Oberheim OB-Xa shimmer reverb pad" },
        { label: "Minimoog Model D", value: "classic fat three-oscillator Minimoog Model D analog bass" },
      ],
      checked: [
        "colossal cinematic Yamaha CS-80 braaam brass and distorted sub-bass blast",
        "haunting detuned vintage Mellotron M400 tape choir",
        "ethereal octave-stacked Oberheim OB-Xa shimmer reverb pad",
        "classic fat three-oscillator Minimoog Model D analog bass",
      ],
      bedInstruments: [
        "ethereal octave-stacked Oberheim OB-Xa shimmer reverb pad",
      ],
    },
  ];

  const setComposeStarterVisible = (visible) => {
    const show = Boolean(visible);
    panel.hidden = !show;
    if (showBtn) showBtn.hidden = show;
  };
  window.setComposeStarterVisible = setComposeStarterVisible;

  const applyGenreStarter = (starter) => {
    if (studio.projectTitleInput) {
      studio.projectTitleInput.value = starter.title;
      studio.projectTitleInput.dataset.autoTitle = "true";
    }
    if (studio.theme) studio.theme.value = starter.scene;
    if (studio.vocalMode) studio.vocalMode.value = starter.vocalMode;
    if (studio.vocalistGender) studio.vocalistGender.value = starter.gender;
    studioState.defaultVocalDirection = normalizeVocalDirection({
      ...DEFAULT_VOCAL_DIRECTION,
      gender: starter.gender,
    });
    window.syncSceneVocalPillsUi?.();
    if (typeof updateVocalControls === "function") updateVocalControls();
    renderInstrumentGrid(starter.instruments, starter.checked);
    if (studio.duration) {
      studio.duration.value = String(starter.duration);
      studio.durationOutput.textContent = formatDuration(starter.duration);
      document.querySelectorAll(".duration-preset").forEach((btn) => {
        const active = Number(btn.dataset.duration) === starter.duration;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }
    if (Array.isArray(starter.bedInstruments) && starter.bedInstruments.length) {
      studioState.bedLayerEnabled = true;
      studioState.bedInstruments = [...starter.bedInstruments];
    } else {
      studioState.bedLayerEnabled = false;
      studioState.bedInstruments = [];
    }
    buildDefaultArrangement(starter.duration);
    window.renderBedLayerUi?.();
    window.refreshSynthVaultUi?.();
    updatePromptPreview();
    setComposeStarterVisible(false);
    studioToast(`Loaded ${starter.name} starter — tweak instruments, scene, or arrangement anytime.`);
    studio.theme?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  grid.replaceChildren(
    ...GENRE_STARTERS.map((starter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "genre-starter-card";
      btn.innerHTML = `<strong>${starter.name}</strong><span>${starter.tagline}</span><small>${starter.meta}</small>`;
      btn.addEventListener("click", (event) => {
        if (document.body.classList.contains("cms-editing")) {
          event.preventDefault();
          return;
        }
        applyGenreStarter(starter);
      });
      return btn;
    }),
  );

  goCaptureBtn?.addEventListener("click", () => {
    document.querySelector("#recordModeButton")?.click();
  });
  blankBtn?.addEventListener("click", () => {
    setComposeStarterVisible(false);
    studio.theme?.focus();
  });
  showBtn?.addEventListener("click", () => {
    setComposeStarterVisible(true);
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Start with empty instruments panel & visible starter guide until a clip/project/genre is loaded
  renderInstrumentGrid([], []);
  setComposeStarterVisible(true);

  // Inline AI glimmer button inside Project name input
  const genNameBtn = document.querySelector("#generateProjectNameButton");
  genNameBtn?.addEventListener("click", async () => {
    if (!studio.projectTitleInput) return;
    genNameBtn.disabled = true;
    genNameBtn.classList.add("is-busy");
    try {
      const res = await fetch("/api/compose/project-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          theme: (studio.theme?.value || "").trim(),
          instruments: selectedInstruments(),
          language: studio.language?.value || "English",
          vocalMode: studio.vocalMode?.value || "instrumental",
          sourceName: studioState.sourceName || "",
          currentTitle: (studio.projectTitleInput.value || "").trim(),
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload.title) throw new Error(payload.error || "Could not generate a project name.");
      studio.projectTitleInput.value = payload.title;
      studio.projectTitleInput.dataset.autoTitle = "true";
      studio.projectTitleInput.dispatchEvent(new Event("input", { bubbles: true }));
      const sidebarTitle = document.querySelector("#sidebarProjectTitle");
      if (sidebarTitle) sidebarTitle.textContent = payload.title;
      studioToast(`Project named "${payload.title}"`);
    } catch (error) {
      studioToast(error.message || "Could not generate project name.");
    } finally {
      genNameBtn.disabled = false;
      genNameBtn.classList.remove("is-busy");
    }
  });
}

if (studio.sourceTrackList) {
  studioState.defaultTrackListHtml = studio.sourceTrackList.innerHTML;
}
renderRecentSourcePresets();
initSharedLibraryDeck();
initNowPlayingStage();
initSettingsPanel();
initGlobalPlaybackShortcuts();
initCaptureHistory();
function initArrangementExtras() {
  const playBtn = document.querySelector("#timelinePlayButton");
  const playheadEl = document.querySelector("#timelinePlayhead");
  const previewRangeEl = document.querySelector("#timelinePreviewRange");
  const previewRangeLabel = document.querySelector("#timelinePreviewRangeLabel");
  const rulerEl = document.querySelector("#timelineRuler");
  const timelineCanvas = document.querySelector("#timelineCanvas");
  const timelineViewport = document.querySelector(".timeline-viewport");
  const clockCurEl = document.querySelector("#timelinePlayheadTime");
  const clockTotalEl = document.querySelector("#timelinePlayheadTotal");
  const statusEl = document.querySelector("#timelinePreviewStatus");
  const bedLane = document.querySelector("#timelineBedLane");
  const addBedBtn = document.querySelector("#addBedLayerButton");
  const bedTrackBar = document.querySelector("#bedTrackBar");
  const bedRangeEl = document.querySelector("#bedTrackRange");
  const bedPillsEl = document.querySelector("#bedTrackPills");
  const editBedBtn = document.querySelector("#editBedLayerButton");
  const removeBedBtn = document.querySelector("#removeBedLayerButton");
  const bedEditor = document.querySelector("#bedLayerEditor");
  const closeBedBtn = document.querySelector("#closeBedEditorButton");
  const bedChipsEl = document.querySelector("#bedInstrumentChips");
  const customBedInput = document.querySelector("#customBedInstrumentInput");
  const addCustomBedBtn = document.querySelector("#addCustomBedInstrumentButton");

  studioState.bedLayerEnabled = Boolean(studioState.bedLayerEnabled);
  if (!Array.isArray(studioState.bedInstruments)) studioState.bedInstruments = [];

  // --- Full-Track Continuous Instrument Bed Layer ---
  const renderBedEditorChips = () => {
    if (!bedChipsEl) return;
    const basePool = studioState.availableInstruments.length
      ? studioState.availableInstruments
      : DEFAULT_INSTRUMENTS;
    const poolMap = new Map();
    basePool.forEach((item) => poolMap.set(item.value, item.label || titleCaseChip(item.value)));
    studioState.bedInstruments.forEach((val) => {
      if (!poolMap.has(val)) poolMap.set(val, titleCaseChip(val));
    });
    bedChipsEl.replaceChildren(
      ...[...poolMap.entries()].map(([value, label]) => {
        const active = studioState.bedInstruments.includes(value);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `instrument-chip${active ? " is-active" : ""}`;
        btn.setAttribute("aria-pressed", String(active));
        btn.textContent = label;
        btn.addEventListener("click", () => {
          if (studioState.bedInstruments.includes(value)) {
            studioState.bedInstruments = studioState.bedInstruments.filter((v) => v !== value);
          } else {
            studioState.bedInstruments = [...studioState.bedInstruments, value];
          }
          renderBedLayerUi();
          updatePromptPreview();
        });
        return btn;
      }),
    );
  };

  const renderBedLayerUi = () => {
    const enabled = Boolean(studioState.bedLayerEnabled);
    const totalSec = totalArrangementSeconds();
    if (addBedBtn) addBedBtn.hidden = enabled;
    if (bedTrackBar) bedTrackBar.hidden = !enabled;
    if (!enabled && bedEditor) bedEditor.hidden = true;
    if (bedRangeEl) {
      bedRangeEl.textContent = `Full-track layer · 0:00 – ${formatSongLength(totalSec)}`;
    }
    if (bedLane) {
      const pxPerSec = studioState.timelinePxPerSec || PX_PER_SECOND;
      const totalWidth = studioState.sections.reduce(
        (sum, s) => sum + Math.max(74, Math.round(s.duration * pxPerSec)) + 8,
        0,
      );
      bedLane.style.width = totalWidth > 0 ? `${Math.max(totalWidth - 8, 280)}px` : "100%";
    }
    if (bedPillsEl) {
      if (studioState.bedInstruments.length) {
        bedPillsEl.replaceChildren(
          ...studioState.bedInstruments.map((val) => {
            const pill = document.createElement("span");
            pill.className = "bed-track-pill";
            pill.textContent = titleCaseChip(val);
            return pill;
          }),
        );
      } else {
        bedPillsEl.innerHTML = '<span class="bed-track-pill is-empty">Click Instruments to pick continuous sounds…</span>';
      }
    }
    if (enabled && bedEditor && !bedEditor.hidden) {
      renderBedEditorChips();
    }
  };
  window.renderBedLayerUi = renderBedLayerUi;

  addBedBtn?.addEventListener("click", () => {
    studioState.bedLayerEnabled = true;
    if (!studioState.bedInstruments.length) {
      const picked = selectedInstruments();
      if (picked.length) studioState.bedInstruments = [picked[picked.length - 1]];
    }
    if (bedEditor) bedEditor.hidden = false;
    renderBedLayerUi();
    renderBedEditorChips();
    updatePromptPreview();
    studioToast("Added full-track instrument layer — choose sounds to play underneath every block.");
  });

  const toggleBedEditor = () => {
    if (!bedEditor) return;
    bedEditor.hidden = !bedEditor.hidden;
    if (!bedEditor.hidden) renderBedEditorChips();
  };
  editBedBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleBedEditor();
  });
  bedTrackBar?.addEventListener("click", toggleBedEditor);
  closeBedBtn?.addEventListener("click", () => {
    if (bedEditor) bedEditor.hidden = true;
  });
  removeBedBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    studioState.bedLayerEnabled = false;
    studioState.bedInstruments = [];
    if (bedEditor) bedEditor.hidden = true;
    renderBedLayerUi();
    updatePromptPreview();
    studioToast("Removed full-track instrument layer.");
  });

  const addCustomBedInstrument = () => {
    const raw = (customBedInput?.value || "").trim();
    if (!raw) return;
    if (!studioState.bedInstruments.includes(raw)) {
      studioState.bedInstruments = [...studioState.bedInstruments, raw];
    }
    if (customBedInput) customBedInput.value = "";
    renderBedLayerUi();
    renderBedEditorChips();
    updatePromptPreview();
  };
  addCustomBedBtn?.addEventListener("click", addCustomBedInstrument);
  customBedInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addCustomBedInstrument();
    }
  });

  // --- Universal Cached Timeline Preview (25s Auto AI Slice + Full Saved Render + Interactive Playhead) ---
  let previewAudio = null;
  let cachedBlobUrl = "";
  let cachedSignature = "";
  let cachedProvider = "";
  let cachedSliceStart = 0;
  let cachedSliceEnd = 0;
  let activePreviewRecord = null;
  let activeAudioOffset = 0; // Timeline second corresponding to previewAudio.currentTime = 0
  let realTrackSrcSeen = "";
  let realTrackBaselineSig = "";
  let playheadSec = 0;
  let isPlaying = false;
  let isRendering = false;
  let rafId = null;

  // Keep AI previews available across edits and page reloads. Audio blobs live in
  // IndexedDB (localStorage is too small for rendered media); the arrangement
  // signature makes a preview reusable only when its source state is identical.
  const PREVIEW_HISTORY_DB = "rynell_arrangement_preview_history";
  const PREVIEW_HISTORY_STORE = "renders";
  const PREVIEW_HISTORY_LIMIT = 40;
  let previewHistory = [];
  let previewHistoryReady = Promise.resolve();

  const openPreviewHistoryDb = () => new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const request = window.indexedDB.open(PREVIEW_HISTORY_DB, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PREVIEW_HISTORY_STORE)) {
        db.createObjectStore(PREVIEW_HISTORY_STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open preview history"));
  });

  const loadPreviewHistory = async () => {
    try {
      const db = await openPreviewHistoryDb();
      const items = await new Promise((resolve, reject) => {
        const tx = db.transaction(PREVIEW_HISTORY_STORE, "readonly");
        const request = tx.objectStore(PREVIEW_HISTORY_STORE).getAll();
        request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : []);
        request.onerror = () => reject(request.error);
      });
      db.close();
      previewHistory = items
        .filter((entry) => entry && entry.signature && entry.provider)
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    } catch {
      previewHistory = [];
    }
  };

  const previewHistoryId = (provider, signature, startSec, endSec) =>
    `${provider}|${Number(startSec).toFixed(3)}|${Number(endSec).toFixed(3)}|${signature}`;

  const savePreviewHistory = async (record) => {
    previewHistory = [record, ...previewHistory.filter((item) => item.id !== record.id)]
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    try {
      const db = await openPreviewHistoryDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(PREVIEW_HISTORY_STORE, "readwrite");
        tx.objectStore(PREVIEW_HISTORY_STORE).put(record);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
      const stale = previewHistory.slice(PREVIEW_HISTORY_LIMIT);
      previewHistory = previewHistory.slice(0, PREVIEW_HISTORY_LIMIT);
      if (stale.length) {
        await new Promise((resolve, reject) => {
          const tx = db.transaction(PREVIEW_HISTORY_STORE, "readwrite");
          stale.forEach((item) => tx.objectStore(PREVIEW_HISTORY_STORE).delete(item.id));
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
      }
      db.close();
    } catch {
      // Playback should continue even when private mode blocks IndexedDB.
    }
  };

  const releaseCachedPreviewUrl = () => {
    if (cachedBlobUrl && cachedBlobUrl.startsWith("blob:")) URL.revokeObjectURL(cachedBlobUrl);
    cachedBlobUrl = "";
  };

  const activateCachedPreview = (record) => {
    releaseCachedPreviewUrl();
    cachedBlobUrl = record?.audioBlob && typeof record.audioBlob.size === "number"
      ? URL.createObjectURL(record.audioBlob)
      : String(record?.sourceUrl || "");
    cachedSignature = record?.signature || "";
    cachedProvider = record?.provider || "";
    cachedSliceStart = Number(record?.sliceStart) || 0;
    cachedSliceEnd = Number(record?.sliceEnd) || 0;
    activePreviewRecord = record || null;
    activeAudioOffset = cachedSliceStart;
    return cachedBlobUrl;
  };

  const findSavedPreview = async (signature, provider, timeSec) => {
    await previewHistoryReady;
    return previewHistory.find((record) => (
      record.signature === signature
      && record.provider === provider
      && Number(timeSec) >= Number(record.sliceStart) - 0.1
      && Number(timeSec) < Number(record.sliceEnd) - 0.4
      && (record.audioBlob || record.sourceUrl)
    )) || null;
  };

  previewHistoryReady = loadPreviewHistory();

  const updatePreviewRangeOverlay = (mode, startSec = 0, endSec = 0) => {
    if (!previewRangeEl) return;
    if (!mode || endSec <= startSec) {
      previewRangeEl.hidden = true;
      previewRangeEl.classList.remove("is-rendering", "is-ready");
      return;
    }
    const x0 = timeToTimelineX(startSec);
    const x1 = timeToTimelineX(endSec);
    const w = Math.max(40, x1 - x0);
    previewRangeEl.style.left = `${x0.toFixed(1)}px`;
    previewRangeEl.style.width = `${w.toFixed(1)}px`;
    previewRangeEl.classList.toggle("is-rendering", mode === "rendering");
    previewRangeEl.classList.toggle("is-ready", mode === "ready");
    if (previewRangeLabel) {
      const len = Math.round(endSec - startSec);
      previewRangeLabel.textContent = mode === "rendering"
        ? `✦ Rendering ${len}s AI preview…`
        : `✦ ${len}s AI preview (${formatPadClock(startSec)}–${formatPadClock(endSec)})`;
    }
    previewRangeEl.hidden = false;
  };

  const formatPadClock = (sec) => {
    const whole = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
    const m = Math.floor(whole / 60);
    const s = whole % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const computeArrangementSignature = () => {
    const bed = studioState.bedLayerEnabled ? [...studioState.bedInstruments].sort() : [];
    const secs = studioState.sections.map((s) => ({
      role: s.role,
      duration: s.duration,
      instruments: [...(s.instruments || [])].sort(),
      styles: [...(s.positiveStyles || [])].sort(),
      lyrics: (s.lyrics || "").trim(),
    }));
    return JSON.stringify({
      secs,
      bed,
      instruments: selectedInstruments().sort(),
      tempo: studioState.localAnalysis?.tempo || 100,
      dynamics: studioState.localAnalysis?.dynamics || "balanced",
      brightness: studioState.localAnalysis?.brightness || "balanced",
      theme: (studio.theme?.value || "").trim().slice(0, 120),
      lyrics: (studio.lyrics?.value || "").trim(),
      lyricLanguage: studioState.lyricsDraftedLanguage || studio.language?.value || "English",
      vocalMode: studio.vocalMode?.value || "instrumental",
      vocalistGender: studio.vocalistGender?.value || "any",
      vocalDirections: studioState.sections.map((section) => normalizeVocalDirection(section.vocalDirection || {})),
    });
  };
  window.getTimelinePreviewCompositionPlan = () => {
    const signature = computeArrangementSignature();
    return activePreviewRecord?.signature === signature
      ? activePreviewRecord.compositionPlan || null
      : null;
  };

  const getTimelineBlockMetrics = () => {
    const blocks = [...document.querySelectorAll("#timelineTrack .timeline-block")];
    let timeCursor = 0;
    return studioState.sections.map((section, idx) => {
      const el = blocks[idx];
      const left = el ? el.offsetLeft : 0;
      const width = el ? el.offsetWidth : Math.max(74, Math.round(section.duration * (studioState.timelinePxPerSec || PX_PER_SECOND)));
      const start = timeCursor;
      const end = start + section.duration;
      timeCursor = end;
      return { id: section.id, start, end, duration: section.duration, left, width };
    });
  };

  const timeToTimelineX = (sec) => {
    const metrics = getTimelineBlockMetrics();
    if (!metrics.length) return 0;
    const clamped = Math.max(0, sec);
    for (const [index, m] of metrics.entries()) {
      if (clamped < m.end || (index === metrics.length - 1 && clamped <= m.end)) {
        const ratio = m.duration > 0 ? (clamped - m.start) / m.duration : 0;
        return m.left + ratio * m.width;
      }
    }
    const last = metrics[metrics.length - 1];
    return last.left + last.width;
  };

  const timelineXToTime = (x) => {
    const metrics = getTimelineBlockMetrics();
    if (!metrics.length) return 0;
    const clampedX = Math.max(0, x);
    for (const [index, m] of metrics.entries()) {
      if (clampedX < m.left + m.width || (index === metrics.length - 1 && clampedX <= m.left + m.width)) {
        const ratio = m.width > 0 ? Math.max(0, Math.min(1, (clampedX - m.left) / m.width)) : 0;
        return m.start + ratio * m.duration;
      }
    }
    return metrics[metrics.length - 1].end;
  };

  const syncSelectedSectionToPlayhead = (activeId) => {
    if (!activeId || studioState.selectedSectionId === activeId) return;
    studioState.selectedSectionId = activeId;
    document.querySelectorAll("#timelineTrack .timeline-block").forEach((el) => {
      el.classList.toggle("is-selected", el.dataset.sectionId === activeId);
    });
    renderSectionInspector();
    window.syncVocalPillsUi?.();
  };

  const updatePlayheadVisuals = (syncSelection = false) => {
    const total = totalArrangementSeconds();
    playheadSec = Math.max(0, Math.min(playheadSec, total));
    if (clockCurEl) clockCurEl.textContent = formatPadClock(playheadSec);
    if (clockTotalEl) clockTotalEl.textContent = formatPadClock(total);
    if (playheadEl) {
      const x = timeToTimelineX(playheadSec);
      playheadEl.style.transform = `translateX(${x.toFixed(1)}px)`;
      playheadEl.classList.toggle("is-playing", isPlaying);
      if (isPlaying && timelineViewport) {
        const viewLeft = timelineViewport.scrollLeft;
        const viewRight = viewLeft + timelineViewport.clientWidth;
        if (x > viewRight - 40 || x < viewLeft + 16) {
          timelineViewport.scrollLeft = Math.max(0, x - timelineViewport.clientWidth * 0.35);
        }
      }
    }
    const metrics = getTimelineBlockMetrics();
    const activeMetric = timelineMetricAtTime(metrics, playheadSec);
    const activeId = activeMetric?.id || null;
    if (syncSelection) syncSelectedSectionToPlayhead(activeId);
    document.querySelectorAll("#timelineTrack .timeline-block").forEach((el) => {
      el.classList.toggle("is-previewing", Boolean(activeId && el.dataset.sectionId === activeId));
    });
    window.syncLyricsTeleprompter?.(playheadSec, syncSelection || isPlaying, metrics);
  };
  window.syncTimelinePlayheadUi = updatePlayheadVisuals;
  window.seekTimelineToSec = (targetSec) => {
    const total = totalArrangementSeconds();
    playheadSec = Math.max(0, Math.min(Number(targetSec) || 0, total));
    if (previewAudio && Number.isFinite(previewAudio.duration) && previewAudio.duration > 0) {
      const localSec = playheadSec - activeAudioOffset;
      if (localSec >= 0 && localSec < previewAudio.duration) {
        previewAudio.currentTime = localSec;
      }
    }
    updatePlayheadVisuals(true);
  };

  const setTransportButtonUi = () => {
    if (!playBtn) return;
    playBtn.disabled = isRendering;
    playBtn.classList.remove("is-loading");
    playBtn.classList.toggle("is-playing", isPlaying && !isRendering);
    playBtn.setAttribute("aria-pressed", String(isPlaying));
    playBtn.setAttribute("aria-label", isPlaying ? "Pause arrangement preview" : "Play arrangement preview");
    playBtn.innerHTML = isPlaying ? ICON_PAUSE_SVG : ICON_PLAY_SVG;
  };

  const stopRafLoop = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const startRafLoop = () => {
    stopRafLoop();
    const tick = () => {
      if (!isPlaying || !previewAudio) return;
      playheadSec = activeAudioOffset + (previewAudio.currentTime || 0);
      updatePlayheadVisuals(true);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
  };

  const pauseTimelinePreview = () => {
    if (previewAudio && Number.isFinite(previewAudio.currentTime)) {
      playheadSec = activeAudioOffset + previewAudio.currentTime;
    }
    isPlaying = false;
    stopRafLoop();
    if (previewAudio && !previewAudio.paused) {
      previewAudio.pause();
    }
    setTransportButtonUi();
    updatePlayheadVisuals(true);
  };

  const stopBlockPreview = ({ preserveRealTrackBaseline = false } = {}) => {
    pauseTimelinePreview();
    playheadSec = 0;
    activeAudioOffset = 0;
    cachedSliceStart = 0;
    cachedSliceEnd = 0;
    if (previewAudio) {
      previewAudio.removeAttribute("src");
      previewAudio = null;
    }
    releaseCachedPreviewUrl();
    cachedSignature = "";
    cachedProvider = "";
    activePreviewRecord = null;
    if (!preserveRealTrackBaseline) {
      realTrackSrcSeen = "";
      realTrackBaselineSig = "";
    }
    updatePreviewRangeOverlay(null);
    updatePlayheadVisuals(true);
  };
  window.stopBlockPreview = stopBlockPreview;
  window.markTimelineRealTrackBaseline = () => {
    const src = studio.generatedAudio?.getAttribute("src") || "";
    realTrackSrcSeen = src;
    realTrackBaselineSig = computeArrangementSignature();
    updatePreviewRangeOverlay(null);
  };

  const seekPlayheadToClientX = (clientX) => {
    if (!timelineCanvas) return;
    const rect = timelineCanvas.getBoundingClientRect();
    const relX = clientX - rect.left;
    playheadSec = timelineXToTime(relX);
    if (previewAudio && Number.isFinite(previewAudio.duration) && previewAudio.duration > 0) {
      const localSec = playheadSec - activeAudioOffset;
      if (localSec >= 0 && localSec < previewAudio.duration) {
        previewAudio.currentTime = localSec;
      } else if (isPlaying) {
        pauseTimelinePreview();
      }
    }
    updatePlayheadVisuals(true);
  };

  const computePreviewSliceBounds = (cursorSec, totalSec) => {
    const metrics = getTimelineBlockMetrics();
    const start = Math.max(0, Math.min(cursorSec, Math.max(0, totalSec - 3)));
    const activeBlock = metrics.find((m) => start >= m.start - 0.05 && start < m.end - 0.05)
      || metrics[metrics.length - 1]
      || null;
    if (activeBlock) {
      const remainingInBlock = activeBlock.end - start;
      // If the cursor is inside a block with 10s–25s left (e.g. a 20s Intro), preview strictly that block without spilling into the next block
      if (remainingInBlock >= 10 && remainingInBlock <= 25) {
        return { sliceStart: start, sliceEnd: Math.min(totalSec, activeBlock.end) };
      }
      // If the block is longer than 25s, preview 25s strictly inside it from the cursor
      if (remainingInBlock > 25) {
        return { sliceStart: start, sliceEnd: Math.min(totalSec, start + 25) };
      }
    }
    // Otherwise (near the end of a block, <10s left), preview up to 25s forward across the transition
    const sliceLen = Math.min(25, Math.max(8, totalSec - start));
    return { sliceStart: start, sliceEnd: Math.min(totalSec, start + sliceLen) };
  };

  const buildSliceCompositionPlan = (sliceStart, sliceEnd) => {
    const metrics = getTimelineBlockMetrics();
    const analysis = studioState.localAnalysis;
    const profile = studioState.studyProfile;
    const isGlobalInstrumental = studio.vocalMode?.value === "instrumental";
    const singer = typeof vocalistPhrase === "function" ? vocalistPhrase() : "expressive vocals";
    const lang = studioState.lyricsDraftedLanguage || studio.language?.value || "English";
    const tempoTag = analysis?.tempo ? `${analysis.tempo} BPM` : null;
    const globalCues = (profile?.analyzedTags || [])
      .filter((tag) => !VOCAL_TAG_PATTERNS.instrumental.test(tag))
      .slice(0, 4);
    const fxCues = (studioState.fxFingerprint?.fxTags || []).slice(0, 5);
    const bedList = studioState.bedLayerEnabled && Array.isArray(studioState.bedInstruments)
      ? studioState.bedInstruments
      : [];

    const chunks = [];
    metrics.forEach((m, idx) => {
      const section = studioState.sections[idx];
      if (!section) return;
      const segStart = Math.max(m.start, sliceStart);
      const segEnd = Math.min(m.end, sliceEnd);
      const segDur = segEnd - segStart;
      if (segDur < 2.5) return;

      const isSectionInstrumental = isGlobalInstrumental
        || section.role === "intro"
        || section.role === "outro"
        || section.role === "solo"
        || section.role === "breath"
        || !(section.lyrics || "").trim();

      const styles = new Set();
      if (tempoTag && section.role !== "slower") styles.add(tempoTag);
      globalCues.forEach((cue) => styles.add(cue));
      fxCues.forEach((cue) => styles.add(cue));
      bedList.forEach((inst) => styles.add(inst));
      (section.instruments || []).forEach((inst) => styles.add(inst));
      if (section.carryForward) styles.add(section.carryForward);
      if (!isSectionInstrumental) {
        styles.add(`${lang} ${singer}`);
        styles.add(vocalDirectionPhrase(section.vocalDirection || studioState.defaultVocalDirection));
      } else {
        styles.add("strictly instrumental");
      }
      (section.positiveStyles || []).forEach((tag) => styles.add(tag));

      const negative = new Set(section.negativeStyles || []);
      if (isSectionInstrumental) {
        negative.add("vocals");
        negative.add("singing");
        negative.add("spoken word");
      }

      let text = "";
      if (!isSectionInstrumental) {
        const lines = (section.lyrics || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        const fraction = Math.max(0.2, Math.min(1, segDur / Math.max(1, m.duration || section.duration || segDur)));
        const takeCount = Math.max(1, Math.round(lines.length * fraction));
        const { text: formattedSlice, hasEmphasis } = formatEmphasizedLyricsForEngine(lines.slice(0, takeCount).join("\n"));
        if (hasEmphasis) styles.add("louder emphatic vocal punch and belted accent on capitalized phrases");
        text = `[${section.name}]\n${formattedSlice}`;
      } else if (section.role === "solo") {
        text = `{${section.name}}`;
      }

      chunks.push({
        text,
        duration_ms: Math.max(3000, Math.round(segDur * 1000)),
        positive_styles: [...styles].slice(0, 50),
        negative_styles: [...negative].slice(0, 50),
        context_adherence: "high",
      });
    });

    return chunks.length ? { chunks } : null;
  };

  const buildSlicePrompt = (sliceStart, sliceEnd) => {
    const metrics = getTimelineBlockMetrics();
    const overlapping = metrics
      .map((m, idx) => ({ ...m, section: studioState.sections[idx], segDur: Math.min(m.end, sliceEnd) - Math.max(m.start, sliceStart) }))
      .filter((m) => m.section && m.segDur >= 2.5);
    const bedList = studioState.bedLayerEnabled ? studioState.bedInstruments : [];
    const instSet = new Set([...bedList]);
    overlapping.forEach((o) => (o.section.instruments || []).forEach((i) => instSet.add(i)));
    if (!instSet.size) selectedInstruments().forEach((i) => instSet.add(i));
    const vocalOverlapping = overlapping.filter(
      (o) => o.section.role !== "intro" && o.section.role !== "outro" && o.section.role !== "solo" && (o.section.lyrics || "").trim(),
    );
    const sliceLyrics = vocalOverlapping
      .map((o) => (o.section.lyrics || "").trim())
      .filter(Boolean)
      .join("\n");
    const lang = studioState.lyricsDraftedLanguage || studio.language?.value || "English";
    const voiceMode = studio.vocalMode?.value || "instrumental";
    const isSliceInstrumental = voiceMode === "instrumental" || vocalOverlapping.length === 0;
    const singer = typeof vocalistPhrase === "function" ? vocalistPhrase() : "expressive vocals";
    const theme = (studio.theme?.value || "").trim() || "an atmospheric original studio track";
    const sectionDesc = overlapping
      .map((o) => `${o.section.name} (${o.section.role}${o.section.positiveStyles?.length ? `, ${o.section.positiveStyles.join(", ")}` : ""})`)
      .join(" -> ");
    const sliceVocalCues = vocalOverlapping
      .map((o) => (typeof window.describeSectionVocal === "function" ? window.describeSectionVocal(o.section) : ""))
      .filter(Boolean);
    const vocalLine = isSliceInstrumental
      ? "Make this preview strictly instrumental with no vocals or singing."
      : `Sing in ${lang} with ${singer}${sliceVocalCues.length ? ` (${sliceVocalCues[0]})` : ""} using these lyrics:\n${sliceLyrics}`;
    return [
      `Render a cohesive ${Math.round(sliceEnd - sliceStart)}-second studio preview starting strictly at: ${sectionDesc || "current section"}.`,
      `Scene & mood: ${theme}.`,
      instSet.size ? `Instruments & textures: ${[...instSet].join(", ")}.` : "",
      bedList.length ? `Continuous full-track foundation layer: ${bedList.join(", ")}.` : "",
      vocalLine,
    ].filter(Boolean).join(" ");
  };

  const bindScrubTarget = (targetEl) => {
    if (!targetEl) return;
    targetEl.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      targetEl.setPointerCapture?.(event.pointerId);
      seekPlayheadToClientX(event.clientX);
      const onMove = (moveEv) => seekPlayheadToClientX(moveEv.clientX);
      const onUp = () => {
        targetEl.removeEventListener("pointermove", onMove);
        targetEl.removeEventListener("pointerup", onUp);
        targetEl.removeEventListener("pointercancel", onUp);
      };
      targetEl.addEventListener("pointermove", onMove);
      targetEl.addEventListener("pointerup", onUp);
      targetEl.addEventListener("pointercancel", onUp);
    });
  };
  bindScrubTarget(rulerEl);
  bindScrubTarget(playheadEl);

  playBtn?.addEventListener("click", async () => {
    if (isRendering) return;
    if (isPlaying) {
      pauseTimelinePreview();
      return;
    }
    const total = totalArrangementSeconds();
    if (playheadSec >= total - 0.25) playheadSec = 0;

    const sig = computeArrangementSignature();
    const provider = typeof selectedRenderer === "function" ? selectedRenderer() : "elevenlabs";
    const realRenderedSrc = studio.generatedAudio?.getAttribute("src") || "";
    const hasRealTrack = Boolean(realRenderedSrc && realRenderedSrc !== "#" && !studio.generatedTake?.hidden);
    const savedPreview = !hasRealTrack && provider !== "local"
      ? await findSavedPreview(sig, provider, playheadSec).catch(() => null)
      : null;
    if (hasRealTrack && realTrackSrcSeen !== realRenderedSrc) {
      realTrackSrcSeen = realRenderedSrc;
      realTrackBaselineSig = sig;
    }

    // 1. Unchanged saved/final render -> play the real full track immediately from cursor
    if (hasRealTrack && sig === realTrackBaselineSig) {
      activeAudioOffset = 0;
      updatePreviewRangeOverlay(null);
      if (!previewAudio || previewAudio.getAttribute("src") !== realRenderedSrc) {
        if (previewAudio) {
          previewAudio.pause();
          previewAudio.removeAttribute("src");
        }
        previewAudio = new Audio(realRenderedSrc);
        previewAudio.addEventListener("ended", () => {
          isPlaying = false;
          stopRafLoop();
          playheadSec = 0;
          setTransportButtonUi();
          updatePlayheadVisuals(true);
        });
      }
      if (statusEl) statusEl.textContent = "Playing rendered track · click ruler to scrub across sections";
    } else if (
      cachedBlobUrl
      && cachedSignature === sig
      && cachedProvider === provider
      && cachedSliceEnd > cachedSliceStart
      && playheadSec >= cachedSliceStart - 0.1
      && playheadSec < cachedSliceEnd - 0.4
    ) {
      // 2. Cursor is inside an already-rendered 25s AI preview slice for this exact arrangement -> play immediately!
      activeAudioOffset = cachedSliceStart;
      updatePreviewRangeOverlay("ready", cachedSliceStart, cachedSliceEnd);
      if (!previewAudio) {
        previewAudio = new Audio(cachedBlobUrl);
        previewAudio.addEventListener("ended", () => {
          isPlaying = false;
          stopRafLoop();
          playheadSec = cachedSliceStart;
          setTransportButtonUi();
          updatePlayheadVisuals(true);
        });
      }
      if (statusEl) statusEl.textContent = `Playing cached 25s AI preview (${formatPadClock(cachedSliceStart)}–${formatPadClock(cachedSliceEnd)})`;
    } else if (savedPreview) {
      // Reopen a matching preview from IndexedDB after a reload or after another
      // slice was rendered. This avoids another paid render for the same state.
      if (!activateCachedPreview(savedPreview)) return;
      if (previewAudio) {
        previewAudio.pause();
        previewAudio.removeAttribute("src");
      }
      previewAudio = new Audio(cachedBlobUrl);
      previewAudio.addEventListener("ended", () => {
        isPlaying = false;
        stopRafLoop();
        playheadSec = cachedSliceStart;
        setTransportButtonUi();
        updatePlayheadVisuals(true);
      });
      updatePreviewRangeOverlay("ready", cachedSliceStart, cachedSliceEnd);
      if (statusEl) {
        statusEl.textContent = `Playing saved 25s AI preview (${formatPadClock(cachedSliceStart)}–${formatPadClock(cachedSliceEnd)}) · ${previewHistory.length} saved`;
      }
    } else {
      // 3. Arrangement was edited (or cursor moved outside cached slice):
      //    If Admin + cloud renderer available -> auto-render a 25s full-quality AI preview ahead of cursor with glowing range!
      const canCloudPreview = Boolean(
        studioState.currentUser?.role === "admin"
        && provider !== "local"
        && (studioState.aiAvailable || studioState.providers?.[provider])
      );

      if (canCloudPreview) {
        const { sliceStart, sliceEnd } = computePreviewSliceBounds(playheadSec, total);
        const sliceDurSec = Math.max(3, Math.round(sliceEnd - sliceStart));
        const slicePlan = provider === "elevenlabs" ? buildSliceCompositionPlan(sliceStart, sliceEnd) : null;
        const sliceLyricsOnly = slicePlan
          ? slicePlan.chunks.map((c) => c.text).filter(Boolean).join("\n\n")
          : "";
        const sliceIsInstrumental = slicePlan
          ? slicePlan.chunks.every((c) => !c.text)
          : studio.vocalMode?.value === "instrumental";
        playheadSec = sliceStart;
        isRendering = true;
        setTransportButtonUi();
        updatePlayheadVisuals(true);
        updatePreviewRangeOverlay("rendering", sliceStart, sliceEnd);
        if (statusEl) statusEl.textContent = `Rendering ${sliceDurSec}s AI preview (${formatPadClock(sliceStart)}–${formatPadClock(sliceEnd)})…`;

        try {
          const res = await fetch("/api/generate", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              "X-Stream-Keepalive": provider === "elevenlabs" ? "1" : "0",
            },
            body: JSON.stringify({
              provider,
              prompt: buildSlicePrompt(sliceStart, sliceEnd),
              compositionPlan: slicePlan,
              durationMs: Math.round((sliceEnd - sliceStart) * 1000),
              vocalMode: sliceIsInstrumental ? "instrumental" : (studio.vocalMode?.value || "generated"),
              vocalistGender: studio.vocalistGender?.value || "any",
              lyricLanguage: studioState.lyricsDraftedLanguage || studio.language?.value || "English",
              lyrics: sliceLyricsOnly,
              forceInstrumental: sliceIsInstrumental,
              referenceSongId: provider === "elevenlabs" && studioState.referenceSongId ? studioState.referenceSongId : undefined,
              referenceMatchStrength: provider === "elevenlabs" ? (studioState.referenceMatchStrength || "high") : "off",
            }),
          });
          if (!res.ok) {
            const errPayload = await res.json().catch(() => ({}));
            throw new Error(errPayload.error || `AI preview failed (${res.status})`);
          }
          const payload = await readNdjsonOrJsonResponse(res, (stage) => {
            if (statusEl) statusEl.textContent = stage;
          });

          let nextUrl = "";
          let audioBlob = null;
          if (payload.audioBase64) {
            audioBlob = base64ToBlob(payload.audioBase64, payload.mimeType || "audio/mpeg");
          } else if (payload.mediaUrl) {
            nextUrl = payload.mediaUrl;
          } else {
            throw new Error("No audio returned for 25s AI preview.");
          }

          const previewRecord = {
            id: previewHistoryId(provider, sig, sliceStart, sliceEnd),
            provider,
            signature: sig,
            sliceStart,
            sliceEnd,
            createdAt: Date.now(),
            prompt: buildSlicePrompt(sliceStart, sliceEnd),
            compositionPlan: payload.compositionPlan || null,
            lyrics: payload.lyrics || "",
            mimeType: payload.mimeType || "audio/mpeg",
            audioBlob,
            sourceUrl: audioBlob ? "" : nextUrl,
          };
          await savePreviewHistory(previewRecord);
          activateCachedPreview(previewRecord);

          if (previewAudio) {
            previewAudio.pause();
            previewAudio.removeAttribute("src");
          }
          previewAudio = new Audio(cachedBlobUrl);
          previewAudio.addEventListener("ended", () => {
            isPlaying = false;
            stopRafLoop();
            playheadSec = cachedSliceStart;
            setTransportButtonUi();
            updatePlayheadVisuals(true);
          });
          updatePreviewRangeOverlay("ready", sliceStart, sliceEnd);
          if (statusEl) statusEl.textContent = `✦ 25s AI preview ready (${formatPadClock(sliceStart)}–${formatPadClock(sliceEnd)}) · saved to preview history (${previewHistory.length})`;
        } catch (error) {
          isRendering = false;
          setTransportButtonUi();
          updatePreviewRangeOverlay(null);
          if (statusEl) statusEl.textContent = `AI preview failed: ${error.message}`;
          studioToast(`25s AI preview failed: ${error.message}`);
          return;
        } finally {
          isRendering = false;
        }
      } else {
        // Fallback for non-admin or Rynell Local: fast 12 kHz browser synth sketch
        activePreviewRecord = null;
        activeAudioOffset = 0;
        cachedSliceStart = 0;
        cachedSliceEnd = 0;
        updatePreviewRangeOverlay(null);
        const needsRegen = !cachedBlobUrl || cachedSignature !== sig || cachedProvider !== "local";
        if (needsRegen) {
          if (!window.RynellRenderer?.render) {
            studioToast("Local audio preview engine is unavailable.");
            return;
          }
          isRendering = true;
          setTransportButtonUi();
          if (statusEl) statusEl.textContent = "Preparing browser synth sketch…";
          try {
            await new Promise((r) => window.setTimeout(r, 16));
            const bedList = studioState.bedLayerEnabled ? studioState.bedInstruments : [];
            const mergedInstruments = [...new Set([...selectedInstruments(), ...bedList])];
            const mergedSections = studioState.sections.map((s) => ({
              ...s,
              instruments: [...new Set([...(s.instruments || []), ...bedList])],
            }));
            const analysis = studioState.localAnalysis;
            const result = await window.RynellRenderer.render({
              preview: true,
              duration: total || 60,
              tempo: analysis?.tempo || 100,
              dynamics: analysis?.dynamics || "balanced",
              brightness: analysis?.brightness || "balanced",
              instruments: mergedInstruments,
              sections: mergedSections,
              theme: studio.theme?.value?.trim() || "",
              sourceName: studioState.sourceName || "",
            });
            if (cachedBlobUrl && cachedBlobUrl.startsWith("blob:")) URL.revokeObjectURL(cachedBlobUrl);
            cachedBlobUrl = URL.createObjectURL(result.blob);
            cachedSignature = sig;
            cachedProvider = "local";
            if (previewAudio) {
              previewAudio.pause();
              previewAudio.removeAttribute("src");
            }
            previewAudio = new Audio(cachedBlobUrl);
            previewAudio.addEventListener("ended", () => {
              isPlaying = false;
              stopRafLoop();
              playheadSec = 0;
              setTransportButtonUi();
              updatePlayheadVisuals(true);
            });
            if (statusEl) statusEl.textContent = "Browser synth sketch (sign in as Admin for 25s studio AI previews)";
          } catch (error) {
            isRendering = false;
            setTransportButtonUi();
            if (statusEl) statusEl.textContent = "Could not prepare arrangement preview.";
            studioToast(error.message || "Could not prepare preview.");
            return;
          } finally {
            isRendering = false;
          }
        }
      }
    }

    if (!previewAudio) return;
    try {
      const localTarget = Math.max(0, playheadSec - activeAudioOffset);
      previewAudio.currentTime = Number.isFinite(previewAudio.duration) && previewAudio.duration > 0
        ? Math.min(localTarget, Math.max(0, previewAudio.duration - 0.1))
        : localTarget;
    } catch {
      // Ignore seek error before metadata ready
    }
    try {
      await previewAudio.play();
      isPlaying = true;
      setTransportButtonUi();
      startRafLoop();
    } catch {
      pauseTimelinePreview();
    }
  });

  renderBedLayerUi();
  updatePlayheadVisuals();
}

function initSynthVault() {
  const SYNTH_VAULT = [
    {
      group: "Colossal Basses",
      items: [
        { slug: "roland-tr-808-sub", label: "Roland TR-808 Sub", value: "seismic sub-heavy Roland TR-808 808 bass with chest-rattling 35 Hz sine weight and warm harmonic saturation" },
        { slug: "alpha-juno-reese", label: "Alpha Juno Reese", value: "massive detuned Roland Alpha Juno Reese bassline with growling mid-range filter movement and colossal sub foundation" },
        { slug: "moog-sub-37", label: "Moog Sub 37", value: "thick analog Moog Sub 37 bass with gritty ladder-filter drive and tight low-end punch" },
        { slug: "minimoog-model-d", label: "Minimoog Model D", value: "classic fat three-oscillator Minimoog Model D analog bass" },
        { slug: "cs-80-braaam-sub", label: "CS-80 Braaam Sub", value: "colossal cinematic Yamaha CS-80 braaam brass and distorted sub-bass blast" },
      ],
    },
    {
      group: "Classic Synths & Drum Machines",
      items: [
        { slug: "roland-tb-303-acid", label: "Roland TB-303 Acid", value: "squelchy high-resonance Roland TB-303 acid bassline synth" },
        { slug: "jp-8000-supersaw", label: "JP-8000 Supersaw", value: "wall-of-sound wide detuned Roland JP-8000 supersaw synth lead" },
        { slug: "sequential-prophet-5", label: "Sequential Prophet-5", value: "warm polyphonic Sequential Prophet-5 analog brass and lead synth" },
        { slug: "yamaha-dx7-glass-arp", label: "Yamaha DX7 Glass Arp", value: "crystalline FM Yamaha DX7 glass arpeggio synth with ping-pong delay" },
        { slug: "tr-808-tr-909-kit", label: "TR-808 & TR-909 Kit", value: "punchy analog Roland TR-808 and TR-909 electronic drum kit with crisp hi-hats and deep sub kick" },
      ],
    },
    {
      group: "Pads, Choirs & Fuzz",
      items: [
        { slug: "roland-juno-106-pad", label: "Roland Juno-106 Pad", value: "lush warm Roland Juno-106 analog chorus pad with gentle tape wobble" },
        { slug: "oberheim-ob-xa-shimmer", label: "Oberheim OB-Xa Shimmer", value: "ethereal octave-stacked Oberheim OB-Xa shimmer reverb pad" },
        { slug: "mellotron-m400-choir", label: "Mellotron M400 Choir", value: "haunting detuned vintage Mellotron M400 tape choir" },
        { slug: "big-muff-drop-d-fuzz", label: "Big Muff Drop-D Fuzz", value: "crushing Big Muff drop-D fuzz distortion guitar wall" },
      ],
    },
  ];

  const composeContainer = document.querySelector("#composeSynthVaultGroups");
  const bedContainer = document.querySelector("#bedSynthVaultGroups");

  let vaultPreviewMap = {};
  let activeVaultAudio = null;
  let activeVaultBlobUrl = "";
  let playingVaultSlug = "";
  let renderingVaultSlug = "";

  const stopVaultPreview = () => {
    if (activeVaultAudio) {
      try {
        activeVaultAudio.pause();
        activeVaultAudio.src = "";
      } catch {}
      activeVaultAudio = null;
    }
    if (activeVaultBlobUrl) {
      URL.revokeObjectURL(activeVaultBlobUrl);
      activeVaultBlobUrl = "";
    }
    if (playingVaultSlug) {
      playingVaultSlug = "";
      refreshSynthVaultUi();
    }
  };
  window.stopVaultPreview = stopVaultPreview;

  const startVaultAudioUrl = async (slug, url, { isBlob = false } = {}) => {
    stopVaultPreview();
    if (isBlob) activeVaultBlobUrl = url;
    const audio = new Audio(url);
    audio.volume = 1;
    audio.muted = false;
    audio.playsInline = true;
    activeVaultAudio = audio;
    playingVaultSlug = slug;
    refreshSynthVaultUi();
    const cleanup = () => {
      if (activeVaultAudio === audio) {
        stopVaultPreview();
      }
    };
    audio.addEventListener("ended", cleanup, { once: true });
    audio.addEventListener("error", cleanup, { once: true });
    try {
      await audio.play();
    } catch {
      cleanup();
      studioToast("Click the preview button again to allow audio playback.");
    }
  };

  const playVaultPreview = async (item, { force = false } = {}) => {
    if (!item?.slug) return;
    if (renderingVaultSlug === item.slug) return;
    if (playingVaultSlug === item.slug && !force) {
      stopVaultPreview();
      return;
    }

    stopVaultPreview();
    window.stopBlockPreview?.({ preserveRealTrackBaseline: true });

    const cached = vaultPreviewMap[item.slug];
    if (cached?.url && !force) {
      const bustUrl = `${cached.url}${cached.createdAt ? `?v=${encodeURIComponent(cached.createdAt)}` : ""}`;
      await startVaultAudioUrl(item.slug, bustUrl);
      return;
    }

    const isAdmin = studioState.currentUser?.role === "admin";
    if (isAdmin) {
      renderingVaultSlug = item.slug;
      refreshSynthVaultUi();
      studioToast(
        force
          ? `Re-rendering 6s studio preview for ${item.label}…`
          : `Rendering 6s studio preview for ${item.label} (saved permanently)…`,
      );
      try {
        const res = await fetch(`/api/vault-previews/${encodeURIComponent(item.slug)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            label: item.label,
            descriptor: item.value,
            force,
          }),
        });
        const payload = await res.json().catch(() => ({}));
        if (!res.ok || !payload.preview?.url) {
          throw new Error(payload.error || "Could not render studio vault preview.");
        }
        vaultPreviewMap[item.slug] = payload.preview;
        renderingVaultSlug = "";
        refreshSynthVaultUi();
        if (!payload.preview.cached) {
          studioToast(`Saved 6s studio preview for ${item.label}.`);
        }
        const bustUrl = `${payload.preview.url}${payload.preview.createdAt ? `?v=${encodeURIComponent(payload.preview.createdAt)}` : ""}`;
        await startVaultAudioUrl(item.slug, bustUrl);
      } catch (error) {
        renderingVaultSlug = "";
        refreshSynthVaultUi();
        studioToast(error.message || "Could not render studio vault preview.");
      }
      return;
    }

    // Fallback for non-admin users when an instrument hasn't been studio-rendered yet
    if (window.RynellRenderer?.render) {
      renderingVaultSlug = item.slug;
      refreshSynthVaultUi();
      try {
        const rendered = await window.RynellRenderer.render({
          title: item.label,
          stylePrompt: item.value,
          tempo: 112,
          key: "A minor",
          duration: 4,
          instruments: [item.value],
          sections: [
            {
              id: `vault-${item.slug}`,
              name: item.label,
              role: "chorus",
              duration: 4,
              instruments: [item.value],
              energy: 0.85,
            },
          ],
          preview: true,
        });
        renderingVaultSlug = "";
        const blobUrl = URL.createObjectURL(rendered.blob);
        await startVaultAudioUrl(item.slug, blobUrl, { isBlob: true });
      } catch {
        renderingVaultSlug = "";
        refreshSynthVaultUi();
        studioToast("Could not synthesize local preview for this instrument.");
      }
    }
  };

  const renderVaultInto = (container, mode) => {
    if (!container) return;
    const isAdmin = studioState.currentUser?.role === "admin";
    const activeSet = new Set(
      mode === "bed"
        ? (studioState.bedInstruments || [])
        : selectedInstruments(),
    );
    container.replaceChildren(
      ...SYNTH_VAULT.map((section) => {
        const groupEl = document.createElement("div");
        groupEl.className = "synth-vault-group";
        const heading = document.createElement("span");
        heading.textContent = section.group;
        const chipsWrap = document.createElement("div");
        chipsWrap.className = "synth-vault-chips";
        section.items.forEach((item) => {
          const isAdded = activeSet.has(item.value);
          const isCached = Boolean(vaultPreviewMap[item.slug]?.url);
          const isPlaying = playingVaultSlug === item.slug;
          const isRendering = renderingVaultSlug === item.slug;

          const pill = document.createElement("div");
          pill.className = `synth-vault-pill${isAdded ? " is-added" : ""}${isRendering ? " is-rendering" : ""}`;

          const playBtn = document.createElement("button");
          playBtn.type = "button";
          playBtn.className = `synth-vault-play${isCached ? " is-studio-cached" : ""}${isPlaying ? " is-playing" : ""}`;
          playBtn.disabled = isRendering;
          playBtn.innerHTML = isPlaying ? ICON_PAUSE_SVG : ICON_PLAY_SVG;
          playBtn.setAttribute("aria-label", isPlaying ? `Stop ${item.label} preview` : `Preview ${item.label}`);
          playBtn.title = isCached
            ? `Play 6s studio preview of ${item.label}${isAdmin ? " (Shift+click to re-render)" : ""}`
            : isAdmin
              ? `Render & save 6s studio preview of ${item.label}`
              : `Preview ${item.label}`;
          playBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            playVaultPreview(item, { force: Boolean(event.shiftKey && isAdmin) });
          });

          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "synth-vault-chip";
          btn.title = item.value;
          btn.textContent = isAdded ? `✓ ${item.label}` : `+ ${item.label}`;
          btn.addEventListener("click", () => {
            if (mode === "bed") {
              studioState.bedLayerEnabled = true;
              if (studioState.bedInstruments.includes(item.value)) {
                studioState.bedInstruments = studioState.bedInstruments.filter((v) => v !== item.value);
              } else {
                studioState.bedInstruments = [...studioState.bedInstruments, item.value];
                studioToast(`Added ${item.label} to full-track layer.`);
              }
              window.renderBedLayerUi?.();
              updatePromptPreview();
              refreshSynthVaultUi();
              return;
            }
            const exists = studioState.availableInstruments.some((i) => i.value === item.value);
            const currentChecked = selectedInstruments();
            if (currentChecked.includes(item.value)) {
              const nextChecked = currentChecked.filter((v) => v !== item.value);
              renderInstrumentGrid(studioState.availableInstruments, nextChecked);
            } else {
              const nextPool = exists
                ? studioState.availableInstruments
                : [...studioState.availableInstruments, { label: item.label, value: item.value }];
              renderInstrumentGrid(nextPool, [...currentChecked, item.value]);
              window.setComposeStarterVisible?.(false);
              studioToast(`Added ${item.label} — press Play on the timeline to preview it.`);
            }
            updatePromptPreview();
            refreshSynthVaultUi();
          });

          pill.append(playBtn, btn);
          chipsWrap.append(pill);
        });
        groupEl.append(heading, chipsWrap);
        return groupEl;
      }),
    );
  };

  const refreshSynthVaultUi = () => {
    renderVaultInto(composeContainer, "compose");
    renderVaultInto(bedContainer, "bed");
  };
  window.refreshSynthVaultUi = refreshSynthVaultUi;

  const loadVaultPreviews = async () => {
    try {
      const res = await fetch("/api/vault-previews");
      if (!res.ok) return;
      const payload = await res.json().catch(() => ({}));
      if (payload?.previews && typeof payload.previews === "object") {
        vaultPreviewMap = payload.previews;
        refreshSynthVaultUi();
      }
    } catch {}
  };

  studio.instrumentGrid?.addEventListener("change", refreshSynthVaultUi);
  refreshSynthVaultUi();
  loadVaultPreviews();
}

function initInstrumentScanner() {
  const studyBtn = document.querySelector("#studyScanInstrumentButton");
  const composeBtn = document.querySelector("#composeScanInstrumentButton");
  const fileInput = document.querySelector("#scanInstrumentFileInput");
  const card = document.querySelector("#scannedInstrumentCard");
  const tagEl = document.querySelector("#scannedInstrumentTag");
  const nameEl = document.querySelector("#scannedInstrumentName");
  const summaryEl = document.querySelector("#scannedInstrumentSummary");
  const addBedBtn = document.querySelector("#scannedAddToBedButton");
  const dismissBtn = document.querySelector("#scannedDismissButton");

  let lastScanned = null;

  // Keep Study "Scan as instrument" button enabled whenever Analyze fragment is enabled
  if (studyBtn && studio.analyze) {
    const syncDisabled = () => {
      studyBtn.disabled = Boolean(studio.analyze.disabled);
    };
    syncDisabled();
    const obs = new MutationObserver(syncDisabled);
    obs.observe(studio.analyze, { attributes: true, attributeFilter: ["disabled"] });
  }

  // Extract spectral band balance (sub <120Hz, mid 120-3200Hz, high >3200Hz), crest factor, ZCR & fundamental pitch
  const measureAudioSnippetDna = (audioBuffer, startSec = 0, endSec = null) => {
    const sr = audioBuffer.sampleRate || 44100;
    const totalDur = audioBuffer.duration || 0;
    const s0 = Math.max(0, Math.min(startSec, totalDur));
    const s1 = endSec && endSec > s0 ? Math.min(endSec, totalDur) : Math.min(totalDur, s0 + 15);
    const startIdx = Math.floor(s0 * sr);
    const endIdx = Math.min(audioBuffer.length, Math.floor(s1 * sr));
    const len = Math.max(1, endIdx - startIdx);
    const ch0 = audioBuffer.getChannelData(0);
    const ch1 = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : null;

    // 1-pole IIR splitters: LP at 120 Hz (sub) and LP at 3200 Hz (sub + mid)
    const aSub = Math.exp((-2 * Math.PI * 120) / sr);
    const aMid = Math.exp((-2 * Math.PI * 3200) / sr);
    let lpSub = 0;
    let lpMid = 0;
    let eSub = 0;
    let eMid = 0;
    let eHigh = 0;
    let sumSq = 0;
    let peak = 0;
    let zeroCrossings = 0;
    let prev = 0;

    // Sample up to 6 seconds evenly for speed
    const maxSamples = Math.min(len, Math.floor(sr * 6));
    for (let i = 0; i < maxSamples; i += 1) {
      const idx = startIdx + i;
      const x = ch1 ? (ch0[idx] + ch1[idx]) * 0.5 : ch0[idx];
      sumSq += x * x;
      const ax = Math.abs(x);
      if (ax > peak) peak = ax;
      if ((x >= 0 && prev < 0) || (x < 0 && prev >= 0)) zeroCrossings += 1;
      prev = x;

      lpSub = aSub * lpSub + (1 - aSub) * x;
      lpMid = aMid * lpMid + (1 - aMid) * x;
      const subVal = lpSub;
      const midVal = lpMid - lpSub;
      const highVal = x - lpMid;
      eSub += subVal * subVal;
      eMid += midVal * midVal;
      eHigh += highVal * highVal;
    }

    const rms = Math.sqrt(sumSq / maxSamples) || 0.0001;
    const crestFactor = peak / rms;
    const zcr = zeroCrossings / maxSamples;
    const totalBand = eSub + eMid + eHigh + 1e-12;
    const subRatio = eSub / totalBand;
    const midRatio = eMid / totalBand;
    const highRatio = eHigh / totalBand;

    // Rough fundamental pitch estimate (30 Hz – 420 Hz) via downsampled autocorrelation
    let pitchHz = 0;
    const step = Math.max(1, Math.floor(sr / 4000));
    const dsRate = sr / step;
    const dsLen = Math.min(2048, Math.floor(maxSamples / step));
    if (dsLen > 256) {
      const ds = new Float32Array(dsLen);
      for (let i = 0; i < dsLen; i += 1) {
        ds[i] = ch0[startIdx + i * step];
      }
      const minLag = Math.max(2, Math.floor(dsRate / 420));
      const maxLag = Math.min(dsLen - 2, Math.floor(dsRate / 30));
      let bestLag = 0;
      let bestCorr = 0;
      for (let lag = minLag; lag <= maxLag; lag += 1) {
        let corr = 0;
        const limit = dsLen - lag;
        for (let i = 0; i < limit; i += 1) {
          corr += ds[i] * ds[i + lag];
        }
        if (corr > bestCorr) {
          bestCorr = corr;
          bestLag = lag;
        }
      }
      if (bestLag > 0) pitchHz = dsRate / bestLag;
    }

    return {
      durationSec: Math.max(0.5, s1 - s0),
      subRatio,
      midRatio,
      highRatio,
      rms,
      crestFactor,
      zcr,
      pitchHz,
    };
  };

  const runInstrumentScan = async (audioBuffer, filename, startSec = 0, endSec = null, triggerBtn = null, switchToCompose = false) => {
    const origText = triggerBtn?.textContent || "";
    if (triggerBtn) {
      triggerBtn.disabled = true;
      triggerBtn.classList.add("is-loading");
      triggerBtn.textContent = "Scanning…";
    }
    try {
      const dna = measureAudioSnippetDna(audioBuffer, startSec, endSec);
      const res = await fetch("/api/compose/scan-instrument", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename, ...dna }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !payload.label || !payload.promptValue) {
        throw new Error(payload.error || "Could not scan snippet as an instrument.");
      }

      lastScanned = {
        label: payload.label,
        value: payload.promptValue,
        summary: payload.summary || "",
        category: payload.category || "synth",
        recommendBed: Boolean(payload.recommendBed),
        dna,
      };

      // Add & check the scanned instrument immediately in Main instruments & effects
      const exists = studioState.availableInstruments.some((i) => i.value === lastScanned.value);
      const nextPool = exists
        ? studioState.availableInstruments
        : [...studioState.availableInstruments, { label: lastScanned.label, value: lastScanned.value }];
      const nextChecked = [...new Set([...selectedInstruments(), lastScanned.value])];
      renderInstrumentGrid(nextPool, nextChecked);
      window.setComposeStarterVisible?.(false);
      window.refreshSynthVaultUi?.();
      updatePromptPreview();

      if (card) {
        if (tagEl) {
          const pitchBadge = dna.pitchHz ? `${Math.round(dna.pitchHz)} Hz · ` : "";
          tagEl.textContent = `Scanned ${lastScanned.category} · ${pitchBadge}${Math.round(dna.subRatio * 100)}% sub`;
        }
        if (nameEl) nameEl.textContent = `✓ ${lastScanned.label} added to instruments`;
        if (summaryEl) summaryEl.textContent = lastScanned.summary;
        card.hidden = false;
      }

      if (switchToCompose) {
        window.recorderSwitchMode?.("compose");
        card?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      studioToast(`Scanned "${lastScanned.label}" — press Play on the timeline to hear it as your base.`);
    } catch (error) {
      studioToast(error.message || "Could not scan audio snippet.");
    } finally {
      if (triggerBtn) {
        triggerBtn.disabled = false;
        triggerBtn.classList.remove("is-loading");
        triggerBtn.textContent = origText;
      }
    }
  };
  window.runInstrumentScanBuffer = runInstrumentScan;

  studyBtn?.addEventListener("click", async () => {
    if (!studioState.audioBuffer) {
      studioToast("Load or record a clip in Study first.");
      return;
    }
    const startSec = Number(studio.start?.value) || 0;
    const endSec = Number(studio.end?.value) || Math.min(studioState.audioBuffer.duration, 15);
    await runInstrumentScan(
      studioState.audioBuffer,
      studioState.sourceName || "studied-snippet",
      startSec,
      endSec,
      studyBtn,
      true,
    );
  });

  composeBtn?.addEventListener("click", () => {
    fileInput?.click();
  });

  fileInput?.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    fileInput.value = "";
    if (!file) return;
    try {
      const arrayBuf = await file.arrayBuffer();
      const decoded = await getAudioContext().decodeAudioData(arrayBuf.slice(0));
      await runInstrumentScan(decoded, file.name, 0, Math.min(decoded.duration, 15), composeBtn, false);
    } catch (error) {
      studioToast(`Could not decode "${file.name}": ${error.message || "unsupported audio format"}`);
    }
  });

  addBedBtn?.addEventListener("click", () => {
    if (!lastScanned) return;
    studioState.bedLayerEnabled = true;
    if (!studioState.bedInstruments.includes(lastScanned.value)) {
      studioState.bedInstruments = [...studioState.bedInstruments, lastScanned.value];
    }
    window.renderBedLayerUi?.();
    window.refreshSynthVaultUi?.();
    updatePromptPreview();
    studioToast(`Laid "${lastScanned.label}" across the full-track layer.`);
  });

  dismissBtn?.addEventListener("click", () => {
    if (card) card.hidden = true;
  });
}

function initLyricsVocalsStudio() {
  const tabButtons = [...document.querySelectorAll("[data-inspector-tab]")];
  const paneBlock = document.querySelector("#inspectorPaneBlock");
  const paneVocals = document.querySelector("#inspectorPaneVocals");
  const teleprompterEl = document.querySelector("#blockLyricsTeleprompter");
  const teleprompterLabel = document.querySelector("#teleprompterSectionLabel");
  const teleprompterHint = document.querySelector("#teleprompterClockHint");
  const genderPills = [...document.querySelectorAll("#vocalGenderPills [data-vocal-gender]")];
  const tonePills = [...document.querySelectorAll("#vocalTonePills [data-vocal-tone]")];
  const mannerPills = [...document.querySelectorAll("#vocalMannerPills [data-vocal-manner]")];
  const sceneGenderPills = [...document.querySelectorAll("#sceneVocalGenderPills [data-vocal-gender]")];
  const sceneTonePills = [...document.querySelectorAll("#sceneVocalTonePills [data-vocal-tone]")];
  const sceneMannerPills = [...document.querySelectorAll("#sceneVocalMannerPills [data-vocal-manner]")];
  const applyAllBtn = document.querySelector("#applyVocalToAllBlocksButton");
  const personasListEl = document.querySelector("#vocalPersonasList");
  const personaNameInput = document.querySelector("#vocalPersonaNameInput");
  const savePersonaBtn = document.querySelector("#saveVocalPersonaButton");

  const PERSONA_STORAGE_KEY = "rynell.vocalPersonas";
  let savedPersonas = [];
  let lastRenderedTeleprompterKey = "";
  let lastScrolledLineIdx = -1;

  const ensureSectionVocal = (section) => {
    if (!section) return normalizeVocalDirection(studioState.defaultVocalDirection);
    if (!section.vocalDirection || typeof section.vocalDirection !== "object") {
      section.vocalDirection = normalizeVocalDirection(studioState.defaultVocalDirection);
    } else {
      section.vocalDirection = normalizeVocalDirection(section.vocalDirection);
    }
    return section.vocalDirection;
  };

  window.describeSectionVocal = (section) => {
    const v = section?.vocalDirection;
    if (!v) return "";
    const parts = [];
    if (v.personaName) parts.push(`persona "${v.personaName}"`);
    parts.push(v.gender === "any" ? "versatile voice" : `${v.gender} voice`);
    parts.push(`${v.tone || "balanced"} tone`);
    parts.push(`${v.manner || "calm"} delivery`);
    return parts.join(", ");
  };

  const activeSection = () =>
    studioState.sections.find((s) => s.id === studioState.selectedSectionId) || studioState.sections[0] || null;

  const syncSceneVocalPillsUi = () => {
    const direction = normalizeVocalDirection(studioState.defaultVocalDirection);
    studioState.defaultVocalDirection = direction;
    sceneGenderPills.forEach((btn) => {
      const on = btn.dataset.vocalGender === direction.gender;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    sceneTonePills.forEach((btn) => {
      const on = btn.dataset.vocalTone === direction.tone;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    sceneMannerPills.forEach((btn) => {
      const on = btn.dataset.vocalManner === direction.manner;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  };
  window.syncSceneVocalPillsUi = syncSceneVocalPillsUi;

  const applySceneVocalDirection = (patch, { applyToAll = true } = {}) => {
    studioState.defaultVocalDirection = normalizeVocalDirection({
      ...studioState.defaultVocalDirection,
      ...patch,
      personaName: "",
    });
    if (studio.vocalistGender) {
      studio.vocalistGender.value = studioState.defaultVocalDirection.gender;
    }
    if (applyToAll) {
      studioState.sections.forEach((section) => {
        section.vocalDirection = { ...studioState.defaultVocalDirection };
      });
    }
    syncSceneVocalPillsUi();
    syncVocalPillsUi();
    window.stopBlockPreview?.({ preserveRealTrackBaseline: true });
    window.syncTimelinePlayheadUi?.();
    updatePromptPreview();
  };
  window.applySceneVocalDirection = applySceneVocalDirection;

  const setInspectorTab = (tab) => {
    const isVocals = tab === "vocals";
    tabButtons.forEach((btn) => {
      const active = btn.dataset.inspectorTab === (isVocals ? "vocals" : "block");
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (paneBlock) paneBlock.hidden = isVocals;
    if (paneVocals) paneVocals.hidden = !isVocals;
    if (isVocals) {
      syncVocalPillsUi();
      window.syncTimelinePlayheadUi?.();
    }
  };
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => setInspectorTab(btn.dataset.inspectorTab));
  });

  const syncVocalPillsUi = () => {
    const sec = activeSection();
    const v = ensureSectionVocal(sec);
    genderPills.forEach((btn) => {
      const on = btn.dataset.vocalGender === v.gender;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    tonePills.forEach((btn) => {
      const on = btn.dataset.vocalTone === v.tone;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    mannerPills.forEach((btn) => {
      const on = btn.dataset.vocalManner === v.manner;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  };
  window.syncVocalPillsUi = syncVocalPillsUi;

  const syncDirectionFromSelectedPills = () => {
    const sec = activeSection();
    if (!sec) return null;
    const current = ensureSectionVocal(sec);
    const selected = {
      gender: genderPills.find((btn) => btn.classList.contains("is-active"))?.dataset.vocalGender,
      tone: tonePills.find((btn) => btn.classList.contains("is-active"))?.dataset.vocalTone,
      manner: mannerPills.find((btn) => btn.classList.contains("is-active"))?.dataset.vocalManner,
    };
    const next = normalizeVocalDirection({
      ...current,
      ...Object.fromEntries(Object.entries(selected).filter(([, value]) => value)),
    });
    sec.vocalDirection = next;
    return next;
  };

  sceneGenderPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      applySceneVocalDirection({ gender: btn.dataset.vocalGender || DEFAULT_VOCAL_DIRECTION.gender });
    });
  });
  sceneTonePills.forEach((btn) => {
    btn.addEventListener("click", () => {
      applySceneVocalDirection({ tone: btn.dataset.vocalTone || DEFAULT_VOCAL_DIRECTION.tone });
    });
  });
  sceneMannerPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      applySceneVocalDirection({ manner: btn.dataset.vocalManner || DEFAULT_VOCAL_DIRECTION.manner });
    });
  });
  studio.vocalistGender?.addEventListener("change", () => {
    applySceneVocalDirection({ gender: studio.vocalistGender.value || DEFAULT_VOCAL_DIRECTION.gender });
  });

  genderPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sec = activeSection();
      if (!sec) return;
      const v = ensureSectionVocal(sec);
      v.gender = btn.dataset.vocalGender || "any";
      v.personaName = "";
      if (studio.vocalistGender && v.gender !== "any") {
        studio.vocalistGender.value = v.gender;
      }
      syncVocalPillsUi();
      window.stopBlockPreview?.({ preserveRealTrackBaseline: true });
      updatePromptPreview();
    });
  });

  tonePills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sec = activeSection();
      if (!sec) return;
      const v = ensureSectionVocal(sec);
      v.tone = btn.dataset.vocalTone || "balanced";
      v.personaName = "";
      syncVocalPillsUi();
      window.stopBlockPreview?.({ preserveRealTrackBaseline: true });
      updatePromptPreview();
    });
  });

  mannerPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sec = activeSection();
      if (!sec) return;
      const v = ensureSectionVocal(sec);
      v.manner = btn.dataset.vocalManner || "calm";
      v.personaName = "";
      syncVocalPillsUi();
      window.stopBlockPreview?.({ preserveRealTrackBaseline: true });
      updatePromptPreview();
    });
  });

  applyAllBtn?.addEventListener("click", () => {
    const sec = activeSection();
    if (!sec) return;
    const src = ensureSectionVocal(sec);
    applySceneVocalDirection(src);
    studioToast(`Applied voice (${src.gender} · ${src.tone} · ${src.manner}) to all ${studioState.sections.length} blocks.`);
  });

  // Live timeline-synced scrolling lyrics teleprompter
  window.syncLyricsTeleprompter = (playheadSec = 0, followPlayhead = false, metrics = []) => {
    if (!teleprompterEl) return;
    const playheadMetric = followPlayhead ? timelineMetricAtTime(metrics, playheadSec) : null;
    const targetSec = playheadMetric
      ? studioState.sections.find((s) => s.id === playheadMetric.id) || activeSection()
      : activeSection();
    if (!targetSec) return;

    const targetMetric =
      metrics.find((m) => m.id === targetSec.id)
      || { start: 0, end: targetSec.duration || 10, duration: targetSec.duration || 10 };
    const rawLyrics = (targetSec.lyrics || "").trim();
    const lines = rawLyrics.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

    if (teleprompterLabel) {
      const vDesc = window.describeSectionVocal?.(targetSec);
      teleprompterLabel.textContent = `${targetSec.name}${vDesc ? ` · ${vDesc}` : ""}`;
    }

    const renderKey = `${targetSec.id}|${targetMetric.start}|${targetMetric.duration}|${rawLyrics}`;
    if (renderKey !== lastRenderedTeleprompterKey) {
      lastRenderedTeleprompterKey = renderKey;
      lastScrolledLineIdx = -1;
      if (!lines.length) {
        teleprompterEl.innerHTML = '<p class="teleprompter-empty">No lyrics in this block yet — write lines below or click “Redraft” above.</p>';
      } else {
        teleprompterEl.replaceChildren(
          ...lines.map((line, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "teleprompter-line";
            btn.dataset.lineIdx = String(idx);
            btn.textContent = line;
            btn.addEventListener("click", () => {
              const lineStart = targetMetric.start + (idx / lines.length) * targetMetric.duration;
              window.seekTimelineToSec?.(lineStart);
            });
            return btn;
          }),
        );
      }
      syncVocalPillsUi();
    }

    if (!lines.length) return;
    const inRange = timelineMetricAtTime(metrics, playheadSec)?.id === targetSec.id;
    const progress = inRange && targetMetric.duration > 0
      ? Math.max(0, Math.min(0.9999, (playheadSec - targetMetric.start) / targetMetric.duration))
      : -1;
    const activeLineIdx = progress >= 0 ? Math.floor(progress * lines.length) : -1;

    if (teleprompterHint) {
      teleprompterHint.textContent = activeLineIdx >= 0
        ? `Line ${activeLineIdx + 1} of ${lines.length}`
        : "Click any line to jump playhead";
    }

    const lineNodes = [...teleprompterEl.querySelectorAll(".teleprompter-line")];
    lineNodes.forEach((node, idx) => {
      const isActive = idx === activeLineIdx;
      node.classList.toggle("is-active-line", isActive);
      node.classList.toggle("is-past", activeLineIdx >= 0 && idx < activeLineIdx);
      node.toggleAttribute("aria-current", isActive);
    });
    if (activeLineIdx >= 0 && activeLineIdx !== lastScrolledLineIdx) {
      lastScrolledLineIdx = activeLineIdx;
      lineNodes[activeLineIdx]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  };

  // Re-sync teleprompter live when typing in section lyrics textarea
  studio.sectionLyricsInput?.addEventListener("input", () => {
    window.syncTimelinePlayheadUi?.();
  });

  // --- Reusable Singers / Personas (Cloudflare D1 + localStorage) ---
  const saveLocalPersonas = () => {
    try {
      window.localStorage.setItem(PERSONA_STORAGE_KEY, JSON.stringify(savedPersonas));
    } catch {
      // Ignore storage errors
    }
  };

  const renderPersonasList = () => {
    if (!personasListEl) return;
    if (!savedPersonas.length) {
      personasListEl.innerHTML = '<span class="vocals-active-cue">No saved personas yet — dial in a voice above and save it for reuse.</span>';
      return;
    }
    personasListEl.replaceChildren(
      ...savedPersonas.map((p) => {
        const direction = normalizeVocalDirection(p);
        const chip = document.createElement("span");
        chip.className = "vocal-persona-chip";
        const applyBtn = document.createElement("button");
        applyBtn.type = "button";
        applyBtn.textContent = `✦ ${p.name} (${direction.gender} · ${direction.tone} · ${direction.manner})`;
        applyBtn.title = "Apply this singer persona to the current block";
        applyBtn.addEventListener("click", () => {
          const sec = activeSection();
          if (!sec) return;
          const direction = normalizeVocalDirection(p);
          sec.vocalDirection = {
            gender: direction.gender,
            tone: direction.tone,
            manner: direction.manner,
            personaName: p.name,
          };
          if (studio.vocalistGender) {
            studio.vocalistGender.value = direction.gender;
          }
          syncVocalPillsUi();
          window.stopBlockPreview?.({ preserveRealTrackBaseline: true });
          updatePromptPreview();
          window.syncTimelinePlayheadUi?.();
          studioToast(`Applied singer persona "${p.name}".`);
        });
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "persona-del";
        delBtn.setAttribute("aria-label", `Delete persona ${p.name}`);
        delBtn.textContent = "✕";
        delBtn.addEventListener("click", async () => {
          savedPersonas = savedPersonas.filter((item) => item.id !== p.id);
          saveLocalPersonas();
          renderPersonasList();
          if (p.id && !String(p.id).startsWith("local-")) {
            fetch(`/api/personas/${encodeURIComponent(p.id)}`, { method: "DELETE" }).catch(() => {});
          }
          studioToast(`Removed persona "${p.name}".`);
        });
        chip.append(applyBtn, delBtn);
        return chip;
      }),
    );
  };

  savePersonaBtn?.addEventListener("click", async () => {
    const name = (personaNameInput?.value || "").trim();
    if (!name) {
      studioToast("Enter a name for this singer/persona first.");
      personaNameInput?.focus();
      return;
    }
    const sec = activeSection();
    const v = syncDirectionFromSelectedPills() || ensureSectionVocal(sec);
    const direction = normalizeVocalDirection(v);
    savePersonaBtn.disabled = true;
    try {
      let created = {
        id: `local-${Date.now()}`,
        name,
        gender: direction.gender,
        tone: direction.tone,
        manner: direction.manner,
      };
      try {
        const res = await fetch("/api/personas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, gender: direction.gender, tone: direction.tone, manner: direction.manner }),
        });
        const payload = await res.json().catch(() => ({}));
        if (res.ok && payload.persona) created = payload.persona;
      } catch {
        // Keep local copy if offline
      }
      v.personaName = created.name;
      savedPersonas = [created, ...savedPersonas.filter((p) => p.id !== created.id)];
      saveLocalPersonas();
      if (personaNameInput) personaNameInput.value = "";
      renderPersonasList();
      updatePromptPreview();
      studioToast(`Saved singer persona "${created.name}" (${direction.gender} · ${direction.tone} · ${direction.manner}).`);
    } finally {
      savePersonaBtn.disabled = false;
    }
  });

  // Load saved personas from localStorage + Cloudflare D1
  try {
    const cached = JSON.parse(window.localStorage.getItem(PERSONA_STORAGE_KEY) || "[]");
    if (Array.isArray(cached)) savedPersonas = cached;
  } catch {
    savedPersonas = [];
  }
  renderPersonasList();
  fetch("/api/personas")
    .then((res) => (res.ok ? res.json() : null))
    .then((payload) => {
      if (Array.isArray(payload?.personas) && payload.personas.length) {
        const byId = new Map(payload.personas.map((p) => [p.id, p]));
        savedPersonas.forEach((p) => {
          if (String(p.id).startsWith("local-")) byId.set(p.id, p);
        });
        savedPersonas = [...byId.values()];
        saveLocalPersonas();
        renderPersonasList();
      }
    })
    .catch(() => {});

  syncSceneVocalPillsUi();
  syncVocalPillsUi();
}

function initStemExtractorAndAudioRef() {
  const extractBtn = document.querySelector("#extractStemsButton");
  const stemsCard = document.querySelector("#stemsDrawerCard");
  const stemsList = document.querySelector("#stemsList");
  const refPills = [...document.querySelectorAll("#audioRefStrengthPills [data-ref-strength]")];

  const syncRefPillsUi = () => {
    const val = studioState.referenceMatchStrength || "high";
    refPills.forEach((btn) => {
      const on = btn.dataset.refStrength === val;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  };
  refPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      studioState.referenceMatchStrength = btn.dataset.refStrength || "high";
      syncRefPillsUi();
      updatePromptPreview();
    });
  });
  syncRefPillsUi();

  if (extractBtn && studio.analyze) {
    const syncDisabled = () => {
      extractBtn.disabled = Boolean(studio.analyze.disabled);
    };
    syncDisabled();
    const obs = new MutationObserver(syncDisabled);
    obs.observe(studio.analyze, { attributes: true, attributeFilter: ["disabled"] });
  }

  let activeStemAudio = null;
  let playingStemKey = "";
  const stopStemAudio = () => {
    if (activeStemAudio) {
      try {
        activeStemAudio.pause();
        activeStemAudio.src = "";
      } catch {}
      activeStemAudio = null;
    }
    if (playingStemKey) {
      playingStemKey = "";
      renderStemsUi();
    }
  };

  const renderStemsUi = () => {
    if (!stemsCard || !stemsList) return;
    const stems = studioState.extractedStems || [];
    stemsCard.hidden = !stems.length;
    if (!stems.length) return;
    stemsList.replaceChildren(...stems.map((stem) => {
      const isPlaying = playingStemKey === stem.key;
      const row = document.createElement("div");
      row.className = "stem-row";

      const left = document.createElement("div");
      left.className = "stem-row-left";
      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = `synth-vault-play is-studio-cached${isPlaying ? " is-playing" : ""}`;
      playBtn.innerHTML = isPlaying ? ICON_PAUSE_SVG : ICON_PLAY_SVG;
      playBtn.setAttribute("aria-label", isPlaying ? `Stop ${stem.label}` : `Play ${stem.label}`);
      playBtn.addEventListener("click", async () => {
        if (playingStemKey === stem.key) {
          stopStemAudio();
          return;
        }
        stopStemAudio();
        const audio = new Audio(stem.url);
        audio.volume = 1;
        audio.muted = false;
        audio.playsInline = true;
        activeStemAudio = audio;
        playingStemKey = stem.key;
        renderStemsUi();
        const cleanup = () => {
          if (activeStemAudio === audio) stopStemAudio();
        };
        audio.addEventListener("ended", cleanup, { once: true });
        audio.addEventListener("error", cleanup, { once: true });
        try {
          await audio.play();
        } catch {
          cleanup();
        }
      });

      const title = document.createElement("span");
      title.className = "stem-row-title";
      title.textContent = stem.label;
      left.append(playBtn, title);

      const actions = document.createElement("div");
      actions.className = "stem-row-actions";

      const scanBtn = document.createElement("button");
      scanBtn.type = "button";
      scanBtn.className = "stem-mini-btn";
      scanBtn.textContent = "✦ Scan";
      scanBtn.title = `Scan isolated "${stem.label}" stem as an instrument/FX base for Compose`;
      scanBtn.addEventListener("click", async () => {
        if (!window.runInstrumentScanBuffer) return;
        scanBtn.disabled = true;
        scanBtn.textContent = "…";
        try {
          const res = await fetch(stem.url);
          if (!res.ok) throw new Error("Could not load stem audio.");
          const buf = await res.arrayBuffer();
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          const decoded = await ctx.decodeAudioData(buf);
          ctx.close().catch(() => {});
          await window.runInstrumentScanBuffer(decoded, `${stem.label} stem`, 0, decoded.duration, scanBtn, true);
        } catch (err) {
          studioToast(err.message || "Could not scan isolated stem.");
        } finally {
          scanBtn.disabled = false;
          scanBtn.textContent = "✦ Scan";
        }
      });

      const dl = document.createElement("a");
      dl.className = "stem-mini-btn";
      dl.href = stem.downloadUrl;
      dl.download = stem.filename || `${stem.key}.mp3`;
      dl.textContent = "↓";
      dl.title = `Download ${stem.label} stem`;

      actions.append(scanBtn, dl);
      row.append(left, actions);
      return row;
    }));
  };

  extractBtn?.addEventListener("click", async () => {
    if (!studioState.audioBuffer) return;
    stopStemAudio();
    const origText = extractBtn.textContent;
    extractBtn.disabled = true;
    extractBtn.textContent = "Extracting 6 stems…";
    setBusyProgressCard(studio.studyProgressCard, {
      active: true,
      title: "Separating 6 real stems…",
      detail: "Isolating Synths & Sound FX, Bass, Drums, Vocals, Guitar, and Piano via ElevenLabs…",
    });
    try {
      const res = await fetch("/api/stems/extract", {
        method: "POST",
        headers: {
          "Content-Type": "audio/wav",
          "X-Audio-Filename": encodeURIComponent(studioState.sourceName || "clip.wav"),
        },
        body: audioSelectionToWav(),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(payload.stems) || !payload.stems.length) {
        throw new Error(payload.error || "Could not extract stems from this clip.");
      }
      studioState.extractedStems = payload.stems;
      renderStemsUi();
      stemsCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      studioToast(`Extracted ${payload.stems.length} real stems — audition or scan Synths & FX straight into Compose.`);
    } catch (error) {
      studioToast(error.message || "Stem extraction failed.");
    } finally {
      extractBtn.disabled = Boolean(studio.analyze?.disabled);
      extractBtn.textContent = origText;
      setBusyProgressCard(studio.studyProgressCard, { active: false });
    }
  });
}

function getSelectedPreserveModes() {
  const pills = [...document.querySelectorAll("#preserveModePills [data-preserve-value]")];
  const active = pills
    .filter((btn) => btn.classList.contains("is-active"))
    .map((btn) => btn.dataset.preserveValue)
    .filter(Boolean);
  if (active.length) return active;
  const fallback = String(studio.preserve?.value || "").split("||").map((s) => s.trim()).filter(Boolean);
  return fallback.length ? fallback : ["the atmosphere, pacing, and instrumental character"];
}

function setSelectedPreserveModes(rawValue) {
  const pills = [...document.querySelectorAll("#preserveModePills [data-preserve-value]")];
  const allBtn = document.querySelector("#preserveModeAllBtn");
  const values = Array.isArray(rawValue)
    ? rawValue
    : String(rawValue || "").split("||").map((s) => s.trim()).filter(Boolean);
  const selected = new Set(values.length ? values : ["the atmosphere, pacing, and instrumental character"]);
  pills.forEach((btn) => {
    const on = selected.has(btn.dataset.preserveValue);
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", String(on));
  });
  const finalList = pills
    .filter((btn) => btn.classList.contains("is-active"))
    .map((btn) => btn.dataset.preserveValue);
  if (studio.preserve) {
    studio.preserve.value = (finalList.length ? finalList : ["the atmosphere, pacing, and instrumental character"]).join("||");
  }
  if (allBtn) {
    const allOn = pills.length > 0 && finalList.length === pills.length;
    allBtn.textContent = allOn ? "All 4 active" : "Select all 4";
  }
}

function initCarryForwardPills() {
  const pills = [...document.querySelectorAll("#preserveModePills [data-preserve-value]")];
  const allBtn = document.querySelector("#preserveModeAllBtn");
  if (!pills.length) return;

  pills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = new Set(getSelectedPreserveModes());
      const val = btn.dataset.preserveValue;
      if (current.has(val)) {
        if (current.size <= 1) return; // keep at least one active
        current.delete(val);
      } else {
        current.add(val);
      }
      setSelectedPreserveModes([...current]);
      updatePromptPreview();
    });
  });

  allBtn?.addEventListener("click", () => {
    const current = getSelectedPreserveModes();
    if (current.length === pills.length) {
      setSelectedPreserveModes([pills[0].dataset.preserveValue]);
    } else {
      setSelectedPreserveModes(pills.map((p) => p.dataset.preserveValue));
    }
    updatePromptPreview();
  });

  setSelectedPreserveModes(studio.preserve?.value);
}

function initRenderCreditsPanel() {
  const panel = document.querySelector("#renderCreditsPanel");
  const tierEl = document.querySelector("#renderCreditsTier");
  const countEl = document.querySelector("#renderCreditsRemaining");
  const subEl = document.querySelector("#renderCreditsSub");
  const minEl = document.querySelector("#renderCreditsMinutes");
  const rendersEl = document.querySelector("#renderCreditsRenders");
  const fillEl = document.querySelector("#renderCreditsMeterFill");
  const refreshBtn = document.querySelector("#refreshCreditsButton");
  if (!panel) return;

  let lastCreditsData = null;

  const renderEstimate = () => {
    const isAdmin = studioState.currentUser?.role === "admin";
    if (!lastCreditsData?.available) {
      if (isAdmin && lastCreditsData?.error) {
        panel.hidden = false;
        panel.classList.remove("is-low");
        if (tierEl) tierEl.textContent = "ElevenLabs Credits";
        if (countEl) countEl.textContent = "Balance unavailable";
        if (subEl) subEl.textContent = lastCreditsData.error.includes("user_read")
          ? "Enable user_read permission on your ElevenLabs API key to view live credits"
          : String(lastCreditsData.error).slice(0, 110);
        if (minEl) minEl.textContent = "—";
        if (rendersEl) rendersEl.textContent = "est. render audio";
        if (fillEl) fillEl.style.width = "0%";
        return;
      }
      panel.hidden = true;
      return;
    }
    const { tier, remaining, limit, pctRemaining, estMinutesLeft, nextResetUnix } = lastCreditsData;
    const fmt = (n) => Number(n || 0).toLocaleString();
    panel.hidden = false;
    panel.classList.toggle("is-low", pctRemaining <= 15);
    if (tierEl) {
      const tierLabel = tier ? `${tier.charAt(0).toUpperCase()}${tier.slice(1)}` : "ElevenLabs";
      tierEl.textContent = `ElevenLabs · ${tierLabel}`;
    }
    if (countEl) countEl.textContent = `${fmt(remaining)} credits left`;
    if (subEl) {
      const resetStr = nextResetUnix
        ? ` · resets ${new Date(nextResetUnix * 1000).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`
        : "";
      subEl.textContent = `of ${fmt(limit)} (${pctRemaining}%)${resetStr}`;
    }
    if (minEl) {
      minEl.textContent = estMinutesLeft >= 10
        ? `~${Math.round(estMinutesLeft)} min`
        : `~${estMinutesLeft.toFixed(1)} min`;
    }
    if (rendersEl) {
      const curTrackMin = Math.max(0.25, (totalArrangementSeconds() || Number(studio.duration?.value) || 60) / 60);
      const estTracks = Math.floor(estMinutesLeft / curTrackMin);
      const curLabel = formatSongLength(Math.round(curTrackMin * 60));
      rendersEl.textContent = `est. audio left (~${estTracks} × ${curLabel} render${estTracks === 1 ? "" : "s"})`;
    }
    if (fillEl) {
      fillEl.style.width = `${Math.max(0, Math.min(100, pctRemaining))}%`;
    }
  };
  window.updateRenderCreditsEstimate = renderEstimate;

  const refreshRenderCredits = async () => {
    if (refreshBtn) refreshBtn.disabled = true;
    try {
      const headers = {};
      const customKey = typeof getProviderKey === "function" ? getProviderKey("elevenlabs") : "";
      if (customKey) headers["X-Provider-Key"] = customKey;
      const res = await fetch("/api/credits", { headers });
      if (!res.ok) return;
      const data = await res.json().catch(() => null);
      lastCreditsData = data;
      renderEstimate();
    } catch {
      // Keep previous state on transient network hiccup
    } finally {
      if (refreshBtn) refreshBtn.disabled = false;
    }
  };
  window.refreshRenderCredits = refreshRenderCredits;

  refreshBtn?.addEventListener("click", refreshRenderCredits);
  window.addEventListener("recorder:authchange", refreshRenderCredits);
  refreshRenderCredits();
}

initComposeStarterPanel();
initRenderCreditsPanel();
initCarryForwardPills();
initArrangementExtras();
initLyricsVocalsStudio();
initSynthVault();
initInstrumentScanner();
initStemExtractorAndAudioRef();
initLightCms();
initAccountAuth();
document.querySelectorAll(".track-row").forEach(bindTrackRowPlayback);
syncLibraryEditPermissions();
syncLikedFilterBadge();
handleSharedTrackDeepLink();
buildDefaultArrangement(Number(studio.duration.value) || 60);
updatePromptPreview();
checkStudioApi().then(() => handleSharedTrackDeepLink());
initDevHotReload();
