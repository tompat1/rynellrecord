// Recorder — Fullscreen Stage, Settings, History, Account Auth & Light CMS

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
          .map((t) => (typeof stripLyricDirectivesForDisplay === "function"
            ? stripLyricDirectivesForDisplay(t)
            : t.replace(/\*\*([^*\n]+)\*\*/g, "$1").trim()))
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

  const projectsListEl = document.querySelector("#settingsProjectsList");
  const projectsCountEl = document.querySelector("#settingsProjectsCount");

  const loadSettingsProjects = async () => {
    if (!projectsListEl) return;
    if (!studioState.dbAvailable) {
      if (projectsCountEl) projectsCountEl.textContent = "0";
      projectsListEl.innerHTML = '<p class="settings-projects-empty">Connect D1 storage to manage saved projects.</p>';
      return;
    }
    try {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error("Could not load projects.");
      const payload = await res.json().catch(() => ({}));
      const projects = Array.isArray(payload.projects) ? payload.projects : [];
      if (projectsCountEl) projectsCountEl.textContent = String(projects.length);
      if (!projects.length) {
        projectsListEl.innerHTML = '<p class="settings-projects-empty">No saved projects yet.</p>';
        return;
      }

      projectsListEl.replaceChildren(...projects.map((proj) => {
        const isCurrent = proj.id === studioState.currentProjectId;
        const row = document.createElement("div");
        row.className = `settings-project-row${isCurrent ? " is-current" : ""}`;

        const info = document.createElement("div");
        info.className = "settings-project-info";
        const titleEl = document.createElement("strong");
        titleEl.className = "settings-project-title";
        titleEl.textContent = proj.title || "Untitled project";
        const metaEl = document.createElement("span");
        metaEl.className = "settings-project-meta";
        const dateStr = proj.updatedAt
          ? new Date(proj.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })
          : "";
        metaEl.textContent = [
          formatSongLength(proj.durationSec || 60),
          `${proj.sectionCount || 0} blocks`,
          dateStr,
          isCurrent ? "active" : "",
        ].filter(Boolean).join(" · ");
        info.append(titleEl, metaEl);

        const actions = document.createElement("div");
        actions.className = "settings-project-actions";

        const openProjBtn = document.createElement("button");
        openProjBtn.type = "button";
        openProjBtn.className = "field-action-button";
        openProjBtn.textContent = "Open";
        openProjBtn.addEventListener("click", async () => {
          closeSettings();
          await loadSavedProject(proj.id);
          window.recorderSwitchMode?.("compose");
        });

        const renameBtn = document.createElement("button");
        renameBtn.type = "button";
        renameBtn.className = "field-action-button";
        renameBtn.textContent = "Rename";
        renameBtn.addEventListener("click", () => {
          if (info.querySelector(".settings-project-rename-input")) return;
          const input = document.createElement("input");
          input.type = "text";
          input.className = "settings-project-rename-input";
          input.value = proj.title || "";
          input.maxLength = 120;
          titleEl.hidden = true;
          info.prepend(input);
          input.focus();
          input.select();

          let done = false;
          const finish = async (commit) => {
            if (done) return;
            done = true;
            const nextTitle = input.value.trim();
            input.remove();
            titleEl.hidden = false;
            if (!commit || !nextTitle || nextTitle === proj.title) return;
            try {
              const r = await fetch(`/api/projects/${encodeURIComponent(proj.id)}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title: nextTitle }),
              });
              const data = await r.json().catch(() => ({}));
              if (!r.ok) throw new Error(data.error || `Rename returned ${r.status}`);
              proj.title = data.title || nextTitle;
              titleEl.textContent = proj.title;
              if (proj.id === studioState.currentProjectId && studio.projectTitleInput) {
                studio.projectTitleInput.value = proj.title;
                syncSidebarProjectTitle();
              }
              await refreshSavedProjects();
              studioToast(`Renamed project to "${proj.title}".`);
            } catch (err) {
              studioToast(err.message || "Could not rename project.");
            }
          };

          input.addEventListener("keydown", (ev) => {
            if (ev.key === "Enter") {
              ev.preventDefault();
              finish(true);
            } else if (ev.key === "Escape") {
              ev.preventDefault();
              finish(false);
            }
          });
          input.addEventListener("blur", () => finish(true));
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "field-action-button is-danger";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", async () => {
          if (!window.confirm(`Delete project "${proj.title || "Untitled project"}"?`)) return;
          delBtn.disabled = true;
          try {
            const r = await fetch(`/api/projects/${encodeURIComponent(proj.id)}`, { method: "DELETE" });
            if (!r.ok) throw new Error(`Delete returned ${r.status}`);
            if (proj.id === studioState.currentProjectId) {
              studioState.currentProjectId = null;
              if (studio.deleteProjectButton) studio.deleteProjectButton.disabled = true;
              syncSidebarProjectTitle();
            }
            await refreshSavedProjects();
            await loadSettingsProjects();
            studioToast(`Deleted project "${proj.title || "Untitled project"}".`);
          } catch (err) {
            delBtn.disabled = false;
            studioToast(err.message || "Could not delete project.");
          }
        });

        actions.append(openProjBtn, renameBtn, delBtn);
        row.append(info, actions);
        return row;
      }));
    } catch {
      projectsListEl.innerHTML = '<p class="settings-projects-empty">Could not load saved projects.</p>';
    }
  };
  window.refreshSettingsProjectsList = loadSettingsProjects;

  openBtn.addEventListener("click", () => {
    syncUi();
    loadSettingsProjects();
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
      .filter((t) => t.sourceKind === "recorded" || t.sourceKind === "imported" || t.sourceKind === "uploaded")
      .map((t) => ({
        key: `cloud:${t.id}`,
        cloudId: t.id,
        mediaId: t.mediaId,
        title: t.title || t.filename || "Imported audio",
        filename: t.filename || "capture.webm",
        sizeBytes: t.sizeBytes || 0,
        durationSec: Number(t.durationSec) || 0,
        createdAt: parseCaptureTimestamp(t.createdAt, t.filename),
        sourceLabel: t.sourceKind === "recorded" ? "Tab recording" : t.sourceKind === "imported" ? "Imported / Scanned" : "Uploaded file",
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
        url: loc.url || "",
        downloadUrl: loc.downloadUrl || loc.url || "",
        genre: lookupCaptureGenre({
          cloudId: loc.cloudId,
          filename: loc.filename,
          title: loc.title,
          sourceLabel: loc.sourceLabel,
          storedGenre: loc.genre,
        }),
        storageLabel: loc.storageLabel || "Local history",
        blob: loc.blob || null,
      }));

    return [...cloudRecorded, ...locals].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  };

  window.recordCaptureHistoryItem = async (item = {}) => {
    const title = String(item.title || item.filename || "Studied clip").trim();
    const filename = String(item.filename || "clip.mp3").trim();
    const url = String(item.url || "").trim();
    const existing = localCaptures.find((c) => (
      (url && c.url === url)
      || (c.title === title && c.filename === filename && Math.abs((c.createdAt || 0) - Date.now()) < 60000)
    ));
    const record = {
      id: existing?.id || `hist-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      filename,
      sourceLabel: String(item.sourceLabel || "Studied / Imported"),
      storageLabel: item.url && !item.blob ? "Scanned link" : "Local history",
      url,
      downloadUrl: String(item.downloadUrl || url),
      durationSec: Number(item.durationSec) || 0,
      sizeBytes: Number(item.sizeBytes) || (item.blob?.size || 0),
      blob: item.blob || existing?.blob || null,
      createdAt: Date.now(),
    };
    localCaptures = [record, ...localCaptures.filter((c) => c.id !== record.id)].slice(0, 40);
    await putLocalCapture(record);
    renderCaptureHistory();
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
          await loadSavedMediaSource(entry.mediaId, entry.filename, {
            provider: entry.sourceUrl ? "" : "capture",
            providerLabel: entry.sourceLabel || "Capture",
            sourceUrl: entry.sourceUrl || "",
            sourceTitle: entry.title || entry.filename,
            sourceMediaId: entry.mediaId,
          });
          studio.librarySelect.value = `saved:${entry.mediaId}`;
        } else if (entry.blob) {
          await loadAudioBlob(entry.blob, entry.filename, {
            provider: entry.sourceUrl ? "" : "capture",
            providerLabel: entry.sourceLabel || "Tab capture",
            sourceUrl: entry.sourceUrl || "",
            sourceTitle: entry.title || entry.filename,
          });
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
    await loadAudioBlob(latest.blob, latest.filename || `rynell-recording-${Date.now()}.webm`, {
      provider: "capture",
      providerLabel: "Tab capture",
      sourceTitle: latest.filename || "Tab recording",
      capturedAt: new Date().toISOString(),
    });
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
