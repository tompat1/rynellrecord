// Recorder — Compose Starters, Arrangement DAW, Synth Vault, Vocals, Stems, Credits & Boot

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
        const rawSlice = lines.slice(0, takeCount).join("\n");
        const segs = typeof parseLyricDirectiveSegments === "function"
          ? parseLyricDirectiveSegments(rawSlice)
          : [{ directive: null, text: rawSlice }];
        const formattedSlice = segs.map((seg) => {
          const { text: fmt, hasEmphasis } = formatEmphasizedLyricsForEngine(seg.text);
          if (hasEmphasis) styles.add("louder emphatic vocal punch and belted accent on capitalized phrases");
          if (seg.directive && typeof LYRIC_DIRECTIVE_STYLES === "object" && LYRIC_DIRECTIVE_STYLES[seg.directive]) {
            LYRIC_DIRECTIVE_STYLES[seg.directive].forEach((tag) => styles.add(tag));
            if (seg.directive === "shout") return fmt.toUpperCase();
          }
          return fmt;
        }).join("\n");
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
    window.syncMainInstrumentPreviewButtons?.();
  };
  window.refreshSynthVaultUi = refreshSynthVaultUi;

  const PLAY_SVG = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 2.1 10 6 3 9.9Z" fill="currentColor"/></svg>';
  const PAUSE_SVG = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2.6" y="2.2" width="2.4" height="7.6" rx="0.6" fill="currentColor"/><rect x="7" y="2.2" width="2.4" height="7.6" rx="0.6" fill="currentColor"/></svg>';

  const syncMainInstrumentPreviewButtons = () => {
    const buttons = document.querySelectorAll("#instrumentGrid .instrument-preview-btn[data-preview-slug]");
    buttons.forEach((btn) => {
      const slug = btn.dataset.previewSlug || "";
      const isPlaying = playingVaultSlug === slug;
      const isRendering = renderingVaultSlug === slug;
      const isCached = Boolean(vaultPreviewMap[slug]?.url);
      btn.classList.toggle("is-playing", isPlaying);
      btn.classList.toggle("is-loading", isRendering);
      btn.classList.toggle("is-ready", isCached);
      btn.innerHTML = isPlaying ? PAUSE_SVG : PLAY_SVG;
      btn.setAttribute("aria-pressed", String(isPlaying));
    });
  };
  window.syncMainInstrumentPreviewButtons = syncMainInstrumentPreviewButtons;
  window.playVaultPreviewItem = playVaultPreview;

  const loadVaultPreviews = async () => {
    try {
      const res = await fetch("/api/vault-previews");
      if (!res.ok) return;
      const payload = await res.json().catch(() => ({}));
      if (payload?.previews && typeof payload.previews === "object") {
        vaultPreviewMap = payload.previews;
        refreshSynthVaultUi();
        syncMainInstrumentPreviewButtons();
      }
    } catch {}
  };

  const origRefreshVault = refreshSynthVaultUi;
  const wrappedRefreshVault = () => {
    origRefreshVault();
    syncMainInstrumentPreviewButtons();
  };
  studio.instrumentGrid?.addEventListener("change", wrappedRefreshVault);
  wrappedRefreshVault();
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
  const scenePacePills = [...document.querySelectorAll("#sceneVocalPacePills [data-vocal-pace]")];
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
    parts.push(`${formatVocalTraits(v.tone, VOCAL_DIRECTION_VALUES.tone, "balanced")} tone`);
    parts.push(`${formatVocalTraits(v.manner, VOCAL_DIRECTION_VALUES.manner, "calm")} delivery`);
    const paceCue = VOCAL_PACE_PROMPTS?.[v.pace] || "";
    if (paceCue) parts.push(paceCue);
    return parts.join(", ");
  };

  const activeSection = () =>
    studioState.sections.find((s) => s.id === studioState.selectedSectionId) || studioState.sections[0] || null;

  const syncSceneVocalPillsUi = () => {
    const direction = normalizeVocalDirection(studioState.defaultVocalDirection);
    studioState.defaultVocalDirection = direction;
    const activeTones = parseVocalTraitList(direction.tone, VOCAL_DIRECTION_VALUES.tone, DEFAULT_VOCAL_DIRECTION.tone, 3);
    const activeManners = parseVocalTraitList(direction.manner, VOCAL_DIRECTION_VALUES.manner, DEFAULT_VOCAL_DIRECTION.manner, 3);
    sceneGenderPills.forEach((btn) => {
      const on = btn.dataset.vocalGender === direction.gender;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    sceneTonePills.forEach((btn) => {
      const on = activeTones.includes(btn.dataset.vocalTone);
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    sceneMannerPills.forEach((btn) => {
      const on = activeManners.includes(btn.dataset.vocalManner);
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    scenePacePills.forEach((btn) => {
      const on = btn.dataset.vocalPace === (direction.pace || "match");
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
    const activeTones = parseVocalTraitList(v.tone, VOCAL_DIRECTION_VALUES.tone, DEFAULT_VOCAL_DIRECTION.tone, 3);
    const activeManners = parseVocalTraitList(v.manner, VOCAL_DIRECTION_VALUES.manner, DEFAULT_VOCAL_DIRECTION.manner, 3);
    genderPills.forEach((btn) => {
      const on = btn.dataset.vocalGender === v.gender;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    tonePills.forEach((btn) => {
      const on = activeTones.includes(btn.dataset.vocalTone);
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    mannerPills.forEach((btn) => {
      const on = activeManners.includes(btn.dataset.vocalManner);
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  };
  window.syncVocalPillsUi = syncVocalPillsUi;

  const syncDirectionFromSelectedPills = () => {
    const sec = activeSection();
    if (!sec) return null;
    const current = ensureSectionVocal(sec);
    const selectedTones = tonePills.filter((btn) => btn.classList.contains("is-active")).map((btn) => btn.dataset.vocalTone).filter(Boolean);
    const selectedManners = mannerPills.filter((btn) => btn.classList.contains("is-active")).map((btn) => btn.dataset.vocalManner).filter(Boolean);
    const selected = {
      gender: genderPills.find((btn) => btn.classList.contains("is-active"))?.dataset.vocalGender,
      tone: selectedTones.length ? selectedTones.join(", ") : undefined,
      manner: selectedManners.length ? selectedManners.join(", ") : undefined,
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
      const nextTone = toggleVocalTrait(
        studioState.defaultVocalDirection?.tone,
        btn.dataset.vocalTone,
        VOCAL_DIRECTION_VALUES.tone,
        DEFAULT_VOCAL_DIRECTION.tone,
        3,
      );
      applySceneVocalDirection({ tone: nextTone });
    });
  });
  sceneMannerPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextManner = toggleVocalTrait(
        studioState.defaultVocalDirection?.manner,
        btn.dataset.vocalManner,
        VOCAL_DIRECTION_VALUES.manner,
        DEFAULT_VOCAL_DIRECTION.manner,
        3,
      );
      applySceneVocalDirection({ manner: nextManner });
    });
  });
  scenePacePills.forEach((btn) => {
    btn.addEventListener("click", () => {
      applySceneVocalDirection({ pace: btn.dataset.vocalPace || "match" });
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
      v.tone = toggleVocalTrait(v.tone, btn.dataset.vocalTone, VOCAL_DIRECTION_VALUES.tone, "balanced", 3);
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
      v.manner = toggleVocalTrait(v.manner, btn.dataset.vocalManner, VOCAL_DIRECTION_VALUES.manner, "calm", 3);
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
    const lines = rawLyrics
      .split(/\r?\n/)
      .map((l) => (typeof stripLyricDirectivesForDisplay === "function" ? stripLyricDirectivesForDisplay(l) : l.trim()))
      .filter(Boolean);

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
  const refillEl = document.querySelector("#renderCreditsRefill");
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
        if (rendersEl) rendersEl.textContent = "of music rendering left";
        if (refillEl) refillEl.hidden = true;
        if (fillEl) fillEl.style.width = "0%";
        return;
      }
      panel.hidden = true;
      return;
    }
    const { tier, remaining, limit, pctRemaining, creditsPerMin, estMinutesLeft, nextResetUnix } = lastCreditsData;
    const fmt = (n) => Number(n || 0).toLocaleString();
    panel.hidden = false;
    panel.classList.toggle("is-low", pctRemaining <= 15);
    if (tierEl) {
      const tierLabel = tier ? `${tier.charAt(0).toUpperCase()}${tier.slice(1)}` : "ElevenLabs";
      tierEl.textContent = `ElevenLabs · ${tierLabel}`;
    }
    if (countEl) countEl.textContent = `${fmt(remaining)} credits left`;
    if (subEl) {
      subEl.textContent = `of ${fmt(limit)} (${pctRemaining}%)`;
    }
    if (refillEl) {
      const resetDate = Number(nextResetUnix) > 0 ? new Date(Number(nextResetUnix) * 1000) : null;
      refillEl.hidden = !resetDate || Number.isNaN(resetDate.getTime());
      if (!refillEl.hidden) {
        const when = resetDate.toLocaleString(undefined, {
          year: "numeric", month: "short", day: "numeric",
          hour: "numeric", minute: "2-digit", timeZoneName: "short",
        });
        refillEl.textContent = `Next credit refill: ${when}`;
      }
    }
    if (minEl) {
      minEl.textContent = estMinutesLeft >= 10
        ? `~${Math.round(estMinutesLeft)} min`
        : `~${estMinutesLeft.toFixed(1)} min`;
    }
    if (rendersEl) rendersEl.textContent = `of music rendering left · ~${fmt(creditsPerMin || 900)} credits/min`;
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

function initLyricsDirectiveEditor() {
  const DIRECTIVES = [
    { token: "*midtempo*", desc: "Steady midtempo groove & vocal pacing", cursorOffset: 0 },
    { token: "*allband*", desc: "Full-band unison / gang vocals", cursorOffset: 0 },
    { token: "*duet*", desc: "Male & female harmony duet", cursorOffset: 0 },
    { token: "*shout*", desc: "Loud shouted / screamed delivery", cursorOffset: 0 },
    { token: "*belt*", desc: "Step up into powerful belted passion & angst", cursorOffset: 0 },
    { token: "*whisper*", desc: "Soft intimate whispered delivery", cursorOffset: 0 },
    { token: "*/*", desc: "Reset back to default voice", cursorOffset: 0 },
    { token: "**words**", insert: "****", desc: "Louder belted emphasis on specific words", cursorOffset: -2 },
  ];

  const escapeForBackdrop = (str) => String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const highlightLyricsHtml = (raw) => {
    const escaped = escapeForBackdrop(raw);
    const highlighted = escaped
      .replace(/^(\[[^\]\n]+\])/gm, '<span class="lyric-hl-section">$1</span>')
      .replace(/\*\*([^*\n]+)\*\*/g, '<span class="lyric-hl-emphasis">**$1**</span>')
      .replace(/(?<!\*)\*(midtempo|allband|duet|shout|belt|whisper|\/)\*(?!\*)/gi, '<span class="lyric-hl-directive">*$1*</span>');
    // Trailing newline keeps final empty line height identical to textarea
    return highlighted.endsWith("\n") ? `${highlighted} ` : highlighted;
  };

  const attachEditor = (textarea) => {
    if (!textarea || textarea.dataset.directiveEditorBound === "1") return;
    textarea.dataset.directiveEditorBound = "1";

    const wrap = document.createElement("div");
    wrap.className = "lyrics-editor-wrap";
    textarea.parentNode.insertBefore(wrap, textarea);

    const backdrop = document.createElement("div");
    backdrop.className = "lyrics-highlight-backdrop";
    backdrop.setAttribute("aria-hidden", "true");

    const menu = document.createElement("div");
    menu.className = "lyric-autocomplete-menu";
    menu.setAttribute("role", "listbox");
    menu.hidden = true;

    wrap.append(backdrop, textarea, menu);
    textarea.classList.add("has-directive-overlay");

    const syncTypography = () => {
      const cs = window.getComputedStyle(textarea);
      backdrop.style.fontFamily = cs.fontFamily;
      backdrop.style.fontSize = cs.fontSize;
      backdrop.style.fontWeight = cs.fontWeight;
      backdrop.style.fontStyle = cs.fontStyle;
      backdrop.style.lineHeight = cs.lineHeight;
      backdrop.style.letterSpacing = cs.letterSpacing;
      backdrop.style.wordSpacing = cs.wordSpacing;
      backdrop.style.tabSize = cs.tabSize;
      backdrop.style.paddingTop = cs.paddingTop;
      backdrop.style.paddingRight = cs.paddingRight;
      backdrop.style.paddingBottom = cs.paddingBottom;
      backdrop.style.paddingLeft = cs.paddingLeft;
      backdrop.style.borderWidth = cs.borderWidth;
      backdrop.style.borderRadius = cs.borderRadius;
      if (textarea.offsetWidth > 0 && textarea.offsetHeight > 0) {
        backdrop.style.width = `${textarea.offsetWidth}px`;
        backdrop.style.height = `${textarea.offsetHeight}px`;
      }
      backdrop.scrollTop = textarea.scrollTop;
      backdrop.scrollLeft = textarea.scrollLeft;
    };

    const syncBackdrop = () => {
      if (textarea.offsetWidth > 0 && textarea.offsetHeight > 0) {
        if (backdrop.style.width !== `${textarea.offsetWidth}px` || backdrop.style.height !== `${textarea.offsetHeight}px`) {
          syncTypography();
        }
      }
      backdrop.innerHTML = highlightLyricsHtml(textarea.value);
      backdrop.scrollTop = textarea.scrollTop;
      backdrop.scrollLeft = textarea.scrollLeft;
    };

    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => syncTypography());
      ro.observe(textarea);
    }

    // Intercept programmatic textarea.value = ... so highlights always stay in sync
    const protoDesc = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value");
    if (protoDesc?.get && protoDesc?.set) {
      Object.defineProperty(textarea, "value", {
        get() {
          return protoDesc.get.call(this);
        },
        set(next) {
          protoDesc.set.call(this, next);
          syncBackdrop();
        },
        configurable: true,
      });
    }

    let matches = [];
    let activeIdx = 0;
    let triggerStart = -1;

    const closeMenu = () => {
      menu.hidden = true;
      matches = [];
      triggerStart = -1;
    };

    const applyDirective = (item) => {
      if (!item || triggerStart < 0) return;
      const val = textarea.value;
      const caret = textarea.selectionStart ?? val.length;
      const insertText = item.insert || item.token;
      const before = val.slice(0, triggerStart);
      const after = val.slice(caret);
      const needsSpace = !item.insert && after && !/^[\s\n]/.test(after) ? " " : "";
      textarea.value = `${before}${insertText}${needsSpace}${after}`;
      const nextPos = triggerStart + insertText.length + (item.cursorOffset || 0) + needsSpace.length;
      textarea.focus();
      textarea.setSelectionRange(nextPos, nextPos);
      closeMenu();
      syncBackdrop();
      textarea.dispatchEvent(new Event("input", { bubbles: true }));
    };

    const renderMenu = () => {
      if (!matches.length) {
        closeMenu();
        return;
      }
      menu.replaceChildren(...matches.map((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `lyric-ac-item${idx === activeIdx ? " is-active" : ""}`;
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(idx === activeIdx));
        const tok = document.createElement("span");
        tok.className = "lyric-ac-token";
        tok.textContent = item.token;
        const desc = document.createElement("span");
        desc.className = "lyric-ac-desc";
        desc.textContent = item.desc;
        btn.append(tok, desc);
        btn.addEventListener("mousedown", (ev) => {
          ev.preventDefault();
          applyDirective(item);
        });
        return btn;
      }));
      menu.hidden = false;
    };

    const checkAutocomplete = () => {
      const caret = textarea.selectionStart ?? 0;
      const selEnd = textarea.selectionEnd ?? caret;
      if (selEnd !== caret) {
        closeMenu();
        return;
      }
      const beforeCaret = textarea.value.slice(0, caret);
      const m = beforeCaret.match(/(?:^|[\s\n])(\*\*?[a-z/]{0,12})$/i);
      if (!m) {
        closeMenu();
        return;
      }
      const query = m[1].toLowerCase();
      triggerStart = caret - m[1].length;
      matches = DIRECTIVES.filter((d) => {
        const tok = d.token.toLowerCase();
        if (query === "*") return true;
        if (query === "**") return tok.startsWith("**");
        return tok.startsWith(query);
      });
      activeIdx = 0;
      renderMenu();
    };

    textarea.addEventListener("input", () => {
      syncBackdrop();
      checkAutocomplete();
    });
    textarea.addEventListener("scroll", () => {
      backdrop.scrollTop = textarea.scrollTop;
      backdrop.scrollLeft = textarea.scrollLeft;
    });
    textarea.addEventListener("keydown", (event) => {
      if (menu.hidden || !matches.length) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        activeIdx = (activeIdx + 1) % matches.length;
        renderMenu();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        activeIdx = (activeIdx - 1 + matches.length) % matches.length;
        renderMenu();
      } else if (event.key === "Enter" || event.key === "Tab") {
        event.preventDefault();
        applyDirective(matches[activeIdx]);
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      }
    });
    textarea.addEventListener("blur", () => {
      window.setTimeout(closeMenu, 120);
    });
    textarea.addEventListener("focus", () => {
      syncTypography();
      syncBackdrop();
    });

    if (typeof ResizeObserver === "function") {
      new ResizeObserver(() => {
        syncTypography();
        syncBackdrop();
      }).observe(textarea);
    }

    syncTypography();
    syncBackdrop();
  };

  attachEditor(document.querySelector("#trackLyrics"));
  attachEditor(document.querySelector("#sectionLyricsInput"));

  // Color-coded editable Composition Brief editor
  const briefEl = document.querySelector("#promptPreview");
  const briefBadge = document.querySelector("#briefModeBadge");
  const resetBriefBtn = document.querySelector("#resetBriefButton");
  if (briefEl && briefEl.tagName === "TEXTAREA" && briefEl.dataset.briefOverlayBound !== "1") {
    briefEl.dataset.briefOverlayBound = "1";
    const wrap = document.createElement("div");
    wrap.className = "lyrics-editor-wrap brief-editor-wrap";
    briefEl.parentNode.insertBefore(wrap, briefEl);

    const backdrop = document.createElement("div");
    backdrop.className = "lyrics-highlight-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    wrap.append(backdrop, briefEl);
    briefEl.classList.add("has-directive-overlay");

    const BRIEF_SECTION_CLASSES = {
      "SCENE": "brief-hl-scene",
      "CLIP DNA": "brief-hl-dna",
      "CARRY FORWARD": "brief-hl-carry",
      "INSTRUMENTS": "brief-hl-inst",
      "FULL-TRACK LAYER": "brief-hl-inst",
      "ARRANGEMENT": "brief-hl-arc",
      "VOCALS": "brief-hl-vocals",
      "PRODUCTION": "brief-hl-prod",
    };

    const highlightBriefHtml = (raw) => {
      const blocks = String(raw || "").split(/(\n\n+)/);
      let html = "";
      for (const part of blocks) {
        if (/^\n+$/.test(part)) {
          html += part;
          continue;
        }
        const escaped = escapeForBackdrop(part);
        const m = escaped.match(/^(SCENE|CLIP DNA|CARRY FORWARD|INSTRUMENTS|FULL-TRACK LAYER|ARRANGEMENT|VOCALS|PRODUCTION):([\s\S]*)$/);
        if (m) {
          const cls = BRIEF_SECTION_CLASSES[m[1]] || "";
          html += `<span class="${cls}"><span class="brief-hl-tag">${m[1]}:</span>${m[2]}</span>`;
        } else {
          html += escaped;
        }
      }
      return html.endsWith("\n") ? `${html} ` : html;
    };

    const syncBriefTypography = () => {
      const cs = window.getComputedStyle(briefEl);
      backdrop.style.fontFamily = cs.fontFamily;
      backdrop.style.fontSize = cs.fontSize;
      backdrop.style.fontWeight = cs.fontWeight;
      backdrop.style.fontStyle = cs.fontStyle;
      backdrop.style.lineHeight = cs.lineHeight;
      backdrop.style.letterSpacing = cs.letterSpacing;
      backdrop.style.wordSpacing = cs.wordSpacing;
      backdrop.style.tabSize = cs.tabSize;
      backdrop.style.paddingTop = cs.paddingTop;
      backdrop.style.paddingRight = cs.paddingRight;
      backdrop.style.paddingBottom = cs.paddingBottom;
      backdrop.style.paddingLeft = cs.paddingLeft;
      backdrop.style.borderWidth = cs.borderWidth;
      backdrop.style.borderRadius = cs.borderRadius;
      if (briefEl.offsetWidth > 0 && briefEl.offsetHeight > 0) {
        backdrop.style.width = `${briefEl.offsetWidth}px`;
        backdrop.style.height = `${briefEl.offsetHeight}px`;
      }
      backdrop.scrollTop = briefEl.scrollTop;
      backdrop.scrollLeft = briefEl.scrollLeft;
    };

    const syncBriefBackdrop = () => {
      if (briefEl.offsetWidth > 0 && briefEl.offsetHeight > 0) {
        if (backdrop.style.width !== `${briefEl.offsetWidth}px` || backdrop.style.height !== `${briefEl.offsetHeight}px`) {
          syncBriefTypography();
        }
      }
      backdrop.innerHTML = highlightBriefHtml(briefEl.value);
      backdrop.scrollTop = briefEl.scrollTop;
      backdrop.scrollLeft = briefEl.scrollLeft;
    };

    if (typeof ResizeObserver === "function") {
      const briefRo = new ResizeObserver(() => syncBriefTypography());
      briefRo.observe(briefEl);
    }

    const protoDesc = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value");
    if (protoDesc?.get && protoDesc?.set) {
      Object.defineProperty(briefEl, "value", {
        get() {
          return protoDesc.get.call(this);
        },
        set(next) {
          protoDesc.set.call(this, next);
          syncBriefBackdrop();
        },
        configurable: true,
      });
    }

    const syncBriefModeUi = () => {
      const isCustom = Boolean(studioState.customBriefActive);
      if (briefBadge) briefBadge.textContent = isCustom ? "Custom (edited)" : "Auto";
      if (resetBriefBtn) resetBriefBtn.hidden = !isCustom;
    };

    briefEl.addEventListener("input", () => {
      studioState.customBriefActive = true;
      syncBriefModeUi();
      syncBriefBackdrop();
    });
    briefEl.addEventListener("scroll", () => {
      backdrop.scrollTop = briefEl.scrollTop;
      backdrop.scrollLeft = briefEl.scrollLeft;
    });
    briefEl.addEventListener("focus", () => {
      syncBriefTypography();
      syncBriefBackdrop();
    });
    resetBriefBtn?.addEventListener("click", () => {
      studioState.customBriefActive = false;
      syncBriefModeUi();
      updatePromptPreview();
      studioToast("Composition brief reset to live auto-generation.");
    });

    if (typeof ResizeObserver === "function") {
      new ResizeObserver(() => {
        syncBriefTypography();
        syncBriefBackdrop();
      }).observe(briefEl);
    }

    syncBriefTypography();
    syncBriefBackdrop();
    syncBriefModeUi();
  }
}

initComposeStarterPanel();
initLyricsDirectiveEditor();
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

