(function createRynellRenderer(global) {
  const SAMPLE_RATE = 32000;

  function hashText(text) {
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seed) {
    let value = seed >>> 0;
    return function random() {
      value += 0x6d2b79f5;
      let result = value;
      result = Math.imul(result ^ (result >>> 15), result | 1);
      result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
      return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
    };
  }

  function midiToFrequency(note) {
    return 440 * (2 ** ((note - 69) / 12));
  }

  const DRIVE_CURVE_CACHE = new Map();
  function getDriveCurve(amount) {
    const key = Math.round(amount * 10);
    if (DRIVE_CURVE_CACHE.has(key)) return DRIVE_CURVE_CACHE.get(key);
    const samples = 256;
    const curve = new Float32Array(samples);
    const k = Math.max(1, amount * 45);
    for (let i = 0; i < samples; i += 1) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + k) * x * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(x));
    }
    DRIVE_CURVE_CACHE.set(key, curve);
    return curve;
  }

  function instrumentKey(rawName) {
    const name = String(rawName || "").toLowerCase();
    if (name.includes("808") || name.includes("tectonic") || name.includes("seismic") || name.includes("sub bass") || name.includes("sub-bass")) return "tectonic808";
    if (name.includes("reese") || name.includes("neuro") || name.includes("wobble") || name.includes("colossal")) return "reeseBass";
    if (name.includes("moog") || name.includes("growl") || name.includes("synth bass") || name.includes("analog bass")) return "moogGrowl";
    if (name.includes("braaam") || name.includes("brass") || name.includes("horn")) return "braaam";
    if (name.includes("303") || name.includes("acid") || name.includes("squelch")) return "acid303";
    if (name.includes("supersaw") || name.includes("prophet") || name.includes("polysynth") || name.includes("lead synth")) return "supersaw";
    if (name.includes("juno") || name.includes("pad") || name.includes("mellotron") || name.includes("tape loop") || name.includes("choir")) return "junoPad";
    if (name.includes("shimmer") || name.includes("granular") || name.includes("cathedral") || name.includes("ambient")) return "shimmerCloud";
    if (name.includes("arp") || name.includes("modular") || name.includes("pluck") || name.includes("glass") || name.includes("rhodes") || name.includes("piano") || name.includes("clavinet")) return "fmGlass";
    if (name.includes("fuzz") || name.includes("metal") || name.includes("overdrive") || name.includes("distortion") || name.includes("punk") || name.includes("high-gain")) return "heavyGuitar";
    if (name.includes("electronic drum") || name.includes("kick") || name.includes("boom-bap") || name.includes("rock drum") || name.includes("metal drum") || name.includes("punk drum") || name.includes("edm") || name.includes("drum kit")) return "edrum";
    if (name.includes("nyckelharpa")) return "nyckelharpa";
    if (name.includes("accordion") || name.includes("organ") || name.includes("hammond")) return "accordion";
    if (name.includes("guitar") || name.includes("pedal steel") || name.includes("telecaster")) return "guitar";
    if (name.includes("flute") || name.includes("sax") || name.includes("trumpet") || name.includes("harmonica")) return "flute";
    if (name.includes("frame drum") || name.includes("drum") || name.includes("taiko") || name.includes("percussion")) return "drum";
    if (name.includes("bass")) return "bass";
    if (name.includes("vocal") || name.includes("drone") || name.includes("cello") || name.includes("vinyl")) return "drone";
    return "fiddle";
  }

  function createTone(context, destination, options) {
    const {
      note,
      start,
      duration,
      instrument,
      velocity = 0.35,
      pan = 0,
      brightness = "balanced",
    } = options;
    const presets = {
      fiddle: { waves: [["sawtooth", 0, 0.75], ["triangle", 5, 0.25]], attack: 0.045, release: 0.3, filter: 3900, vibrato: 4.2, q: 1.2 },
      nyckelharpa: { waves: [["sawtooth", -4, 0.6], ["sawtooth", 4, 0.4]], attack: 0.035, release: 0.38, filter: 3200, vibrato: 2.5, q: 1.2 },
      accordion: { waves: [["sawtooth", -7, 0.5], ["sawtooth", 7, 0.5]], attack: 0.08, release: 0.28, filter: 2800, vibrato: 1.2, q: 0.7 },
      guitar: { waves: [["triangle", 0, 0.75], ["sine", 12, 0.25]], attack: 0.004, release: 0.48, filter: 4400, vibrato: 0, q: 0.7 },
      heavyGuitar: { waves: [["sawtooth", -5, 0.55], ["sawtooth", 5, 0.45]], attack: 0.006, release: 0.22, filter: 2700, vibrato: 0, q: 1.1, drive: 0.85 },
      flute: { waves: [["sine", 0, 0.8], ["triangle", 0, 0.2]], attack: 0.06, release: 0.22, filter: 5200, vibrato: 3.2, q: 0.65 },
      bass: { waves: [["triangle", 0, 0.8], ["sine", 0, 0.2]], attack: 0.02, release: 0.32, filter: 900, vibrato: 0, q: 0.7 },
      drone: { waves: [["sine", -5, 0.55], ["triangle", 5, 0.45]], attack: 0.35, release: 0.8, filter: 1800, vibrato: 1.5, q: 0.7 },
      // Colossal Bass & Synth Engines
      tectonic808: {
        waves: [["sine", 0, 0.82], ["triangle", 0, 0.26]],
        attack: 0.005,
        release: 0.55,
        filter: 340,
        q: 1.2,
        drive: 0.45,
        pitchDropSemis: 18,
        pitchDropTime: 0.055,
      },
      reeseBass: {
        waves: [["sawtooth", -18, 0.36], ["sawtooth", 0, 0.34], ["sawtooth", 18, 0.36], ["sine", 0, 0.52, -12]],
        attack: 0.035,
        release: 0.42,
        filter: 260,
        filterPeak: 1280,
        filterDecay: 0.65,
        q: 4.4,
        drive: 0.72,
      },
      moogGrowl: {
        waves: [["sawtooth", -4, 0.48], ["square", 4, 0.34, -12], ["sine", 0, 0.42, -12]],
        attack: 0.008,
        release: 0.26,
        filter: 280,
        filterPeak: 1950,
        filterDecay: 0.22,
        q: 3.6,
        drive: 0.58,
      },
      braaam: {
        waves: [["sawtooth", -12, 0.34], ["sawtooth", 12, 0.34], ["sawtooth", 0, 0.32, -12], ["sine", 0, 0.45, -12]],
        attack: 0.09,
        release: 0.9,
        filter: 210,
        filterPeak: 1650,
        filterDecay: 0.9,
        q: 2.2,
        drive: 0.75,
      },
      acid303: {
        waves: [["sawtooth", 0, 0.85], ["square", 0, 0.2]],
        attack: 0.004,
        release: 0.14,
        filter: 240,
        filterPeak: 3100,
        filterDecay: 0.16,
        q: 10.5,
        drive: 0.62,
      },
      supersaw: {
        waves: [["sawtooth", -22, 0.22], ["sawtooth", -11, 0.24], ["sawtooth", 0, 0.28], ["sawtooth", 11, 0.24], ["sawtooth", 22, 0.22]],
        attack: 0.025,
        release: 0.45,
        filter: 4600,
        q: 1.0,
      },
      junoPad: {
        waves: [["sawtooth", -10, 0.38], ["sawtooth", 10, 0.38], ["triangle", 0, 0.32, -12]],
        attack: 0.32,
        release: 0.95,
        filter: 1950,
        q: 0.85,
        vibrato: 1.6,
      },
      shimmerCloud: {
        waves: [["sine", 0, 0.45], ["triangle", 4, 0.34, 12], ["sine", -4, 0.22, 19]],
        attack: 0.28,
        release: 1.1,
        filter: 5800,
        q: 0.7,
        vibrato: 2.2,
      },
      fmGlass: {
        waves: [["sine", 0, 0.6], ["triangle", 0, 0.28, 12], ["sine", 7, 0.16, 24]],
        attack: 0.004,
        release: 0.42,
        filter: 1600,
        filterPeak: 6200,
        filterDecay: 0.18,
        q: 1.4,
      },
    };
    const preset = presets[instrument] || presets.fiddle;
    const stop = Math.min(context.length / context.sampleRate, start + duration + preset.release + 0.05);
    if (stop <= start) return;

    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    const panner = context.createStereoPanner();
    const peak = Math.max(0.001, velocity / Math.max(1, preset.waves.length * 0.75));
    const attackEnd = Math.min(start + preset.attack, start + duration * 0.45);
    const releaseStart = Math.max(attackEnd, start + duration - Math.min(preset.release, duration * 0.5));
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, attackEnd);
    gain.gain.setValueAtTime(peak * 0.84, releaseStart);
    gain.gain.exponentialRampToValueAtTime(0.0001, stop);
    filter.type = "lowpass";
    const brightnessScale = brightness === "bright" ? 1.28 : brightness === "dark" ? 0.76 : 1;
    const baseFreq = Math.min(12000, preset.filter * brightnessScale);
    if (preset.filterPeak) {
      const peakFreq = Math.min(14000, preset.filterPeak * brightnessScale);
      const decayEnd = Math.min(stop, start + (preset.filterDecay || 0.25));
      filter.frequency.setValueAtTime(peakFreq, start);
      filter.frequency.exponentialRampToValueAtTime(Math.max(60, baseFreq), decayEnd);
    } else {
      filter.frequency.setValueAtTime(baseFreq, start);
    }
    filter.Q.value = preset.q || 0.7;
    panner.pan.value = Math.max(-1, Math.min(1, pan));

    if (preset.drive) {
      const shaper = context.createWaveShaper();
      shaper.curve = getDriveCurve(preset.drive);
      shaper.oversample = options.preview ? "none" : "2x";
      gain.connect(shaper).connect(filter).connect(panner).connect(destination);
    } else {
      gain.connect(filter).connect(panner).connect(destination);
    }

    let vibrato = null;
    let vibratoDepth = null;
    if (preset.vibrato) {
      vibrato = context.createOscillator();
      vibratoDepth = context.createGain();
      vibrato.frequency.value = instrument === "fiddle" ? 5.4 : 4.2;
      vibratoDepth.gain.value = preset.vibrato;
      vibrato.connect(vibratoDepth);
      vibrato.start(start);
      vibrato.stop(stop);
    }

    preset.waves.forEach(([wave, detune, level, semiOffset = 0]) => {
      const oscillator = context.createOscillator();
      const voiceGain = context.createGain();
      const targetFreq = midiToFrequency(note + semiOffset);
      oscillator.type = wave;
      if (preset.pitchDropSemis && semiOffset <= 0) {
        const startFreq = midiToFrequency(note + semiOffset + preset.pitchDropSemis);
        oscillator.frequency.setValueAtTime(startFreq, start);
        oscillator.frequency.exponentialRampToValueAtTime(Math.max(24, targetFreq), start + (preset.pitchDropTime || 0.05));
      } else {
        oscillator.frequency.setValueAtTime(targetFreq, start);
      }
      oscillator.detune.value = detune;
      voiceGain.gain.value = level;
      if (vibratoDepth) vibratoDepth.connect(oscillator.frequency);
      oscillator.connect(voiceGain).connect(gain);
      oscillator.start(start);
      oscillator.stop(stop);
    });
  }

  function createElectronicDrum(context, destination, noiseBuffer, start, kind, level = 1) {
    if (kind === "kick") {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(155, start);
      osc.frequency.exponentialRampToValueAtTime(42, start + 0.085);
      gain.gain.setValueAtTime(0.46 * level, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
      osc.connect(gain).connect(destination);
      osc.start(start);
      osc.stop(start + 0.3);
      return;
    }
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = noiseBuffer;
    if (kind === "snare") {
      filter.type = "bandpass";
      filter.frequency.value = 1850;
      filter.Q.value = 0.9;
      gain.gain.setValueAtTime(0.24 * level, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
    } else {
      filter.type = "highpass";
      filter.frequency.value = 6800;
      gain.gain.setValueAtTime(0.09 * level, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.045);
    }
    source.connect(filter).connect(gain).connect(destination);
    source.start(start);
  }

  function createNoiseBuffer(context, random) {
    const buffer = context.createBuffer(1, Math.floor(context.sampleRate * 0.22), context.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let index = 0; index < channel.length; index += 1) {
      channel[index] = (random() * 2 - 1) * ((1 - index / channel.length) ** 2);
    }
    return buffer;
  }

  function createDrum(context, destination, noiseBuffer, start, strong, pan) {
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    const panner = context.createStereoPanner();
    source.buffer = noiseBuffer;
    filter.type = strong ? "lowpass" : "bandpass";
    filter.frequency.value = strong ? 420 : 2300;
    filter.Q.value = strong ? 0.7 : 1.4;
    gain.gain.setValueAtTime(strong ? 0.28 : 0.13, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + (strong ? 0.2 : 0.11));
    panner.pan.value = pan;
    source.connect(filter).connect(gain).connect(panner).connect(destination);
    source.start(start);
  }

  function createMixBus(context, random, duration, preview = false) {
    const mix = context.createGain();
    const compressor = context.createDynamicsCompressor();
    const master = context.createGain();
    compressor.threshold.value = -16;
    compressor.knee.value = 14;
    compressor.ratio.value = 3.2;
    compressor.attack.value = 0.012;
    compressor.release.value = 0.24;
    master.gain.setValueAtTime(0.0001, 0);
    master.gain.exponentialRampToValueAtTime(0.84, 0.08);
    master.gain.setValueAtTime(0.84, Math.max(0.1, duration - 1.4));
    master.gain.exponentialRampToValueAtTime(0.0001, duration);
    if (preview) {
      mix.connect(compressor).connect(master).connect(context.destination);
      return mix;
    }
    const dry = context.createGain();
    const wet = context.createGain();
    const convolver = context.createConvolver();
    const impulse = context.createBuffer(2, Math.floor(context.sampleRate * 1.15), context.sampleRate);

    for (let channel = 0; channel < 2; channel += 1) {
      const data = impulse.getChannelData(channel);
      for (let index = 0; index < data.length; index += 1) {
        data[index] = (random() * 2 - 1) * ((1 - index / data.length) ** 2.7);
      }
    }

    convolver.buffer = impulse;
    dry.gain.value = 0.88;
    wet.gain.value = 0.17;
    mix.connect(dry).connect(compressor);
    mix.connect(convolver).connect(wet).connect(compressor);
    compressor.connect(master).connect(context.destination);
    return mix;
  }

  function encodeWav(buffer) {
    const channels = Math.min(2, buffer.numberOfChannels);
    const frames = buffer.length;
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
    const channelData = Array.from({ length: channels }, (_, channel) => buffer.getChannelData(channel));
    for (let frame = 0; frame < frames; frame += 1) {
      for (let channel = 0; channel < channels; channel += 1) {
        const sample = Math.max(-1, Math.min(1, channelData[channel][frame]));
        view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
        offset += 2;
      }
    }
    return new Blob([data], { type: "audio/wav" });
  }

  async function render(options) {
    const isPreview = Boolean(options.preview);
    const rate = isPreview ? 12000 : SAMPLE_RATE;
    const duration = Math.max(15, Math.min(600, Number(options.duration) || 60));
    const tempo = Math.max(58, Math.min(168, Number(options.tempo) || 96));
    const instrumentKeys = [...new Set((options.instruments || []).map(instrumentKey))];
    if (!instrumentKeys.length) instrumentKeys.push("fiddle");
    const seed = hashText(`${options.theme || "open road"}|${options.sourceName || "source"}|${instrumentKeys.join("|")}`);
    const random = seededRandom(seed);
    const modes = [
      { name: "D Dorian", root: 62, scale: [0, 2, 3, 5, 7, 9, 10] },
      { name: "A natural minor", root: 57, scale: [0, 2, 3, 5, 7, 8, 10] },
      { name: "G Mixolydian", root: 55, scale: [0, 2, 4, 5, 7, 9, 10] },
    ];
    const mode = modes[seed % modes.length];
    const context = new OfflineAudioContext(2, Math.ceil(duration * rate), rate);
    const mix = createMixBus(context, random, duration, isPreview);
    const noise = createNoiseBuffer(context, random);
    const beat = 60 / tempo;
    const barDuration = beat * 4;
    const bars = Math.ceil(duration / barDuration);
    const progression = [0, 3, 4, 0, 5, 3, 4, 0];
    const NON_MELODIC = new Set(["drum", "edrum", "bass", "tectonic808", "reeseBass", "moogGrowl", "braaam", "drone", "junoPad", "shimmerCloud"]);
    const melodic = instrumentKeys.filter((key) => !NON_MELODIC.has(key));
    const primary = melodic[0] || (instrumentKeys.includes("supersaw") ? "supersaw" : instrumentKeys.includes("reeseBass") ? "reeseBass" : instrumentKeys.includes("tectonic808") ? "tectonic808" : instrumentKeys.includes("bass") ? "bass" : "fiddle");
    const counter = melodic[1] || null;
    const motif = [];
    let degree = Math.floor(random() * 4);
    for (let index = 0; index < 8; index += 1) {
      degree = Math.max(0, Math.min(6, degree + (random() < 0.48 ? -1 : random() < 0.84 ? 1 : 2)));
      motif.push(degree);
    }
    const dynamicScale = options.dynamics === "compressed" ? 0.76 : options.dynamics === "wide" ? 0.92 : 0.84;

    const sectionTimeline = [];
    if (Array.isArray(options.sections) && options.sections.length) {
      let cursor = 0;
      for (const item of options.sections) {
        const secDur = Math.max(3, Math.min(120, Number(item.duration) || 15));
        const secKeys = [...new Set((item.instruments || []).map(instrumentKey))];
        sectionTimeline.push({
          start: cursor,
          end: cursor + secDur,
          role: item.role || "verse",
          instruments: secKeys.length ? secKeys : instrumentKeys,
        });
        cursor += secDur;
      }
    }

    function sectionAt(time) {
      if (!sectionTimeline.length) return null;
      return sectionTimeline.find((item) => time >= item.start && time < item.end) || sectionTimeline[sectionTimeline.length - 1];
    }

    for (let bar = 0; bar < bars; bar += 1) {
      const barStart = bar * barDuration;
      if (barStart >= duration - 0.15) break;
      const activeSection = sectionAt(barStart);
      const role = activeSection?.role || ["intro", "verse", "chorus", "outro"][Math.floor((bar / Math.max(1, bars)) * 4)];
      const barInstruments = activeSection?.instruments || instrumentKeys;
      const barMelodic = barInstruments.filter((key) => !NON_MELODIC.has(key));
      const barPrimary = barMelodic[0] || primary;
      const barCounter = role === "solo" || role === "breakdown" ? null : (barMelodic[1] || null);
      const sectionProgress = activeSection ? (barStart - activeSection.start) / Math.max(0.1, activeSection.end - activeSection.start) : 0.5;
      const roleGain = role === "intro" ? 0.68
        : role === "slower" ? 0.65
          : role === "breakdown" ? 0.58
            : role === "buildup" ? 0.62 + sectionProgress * 0.48
              : role === "chorus" ? 1.12
                : role === "solo" ? 1.08
                  : role === "outro" ? Math.max(0.45, 0.9 - sectionProgress * 0.45)
                    : 0.92;
      const rootDegree = progression[bar % progression.length];
      const root = mode.root + mode.scale[rootDegree % mode.scale.length] - (rootDegree >= mode.scale.length ? 12 : 0);
      const sectionLift = role === "chorus" || role === "solo" ? 2 : role === "slower" || role === "outro" ? -1 : 0;

      for (let pulse = 0; pulse < 4; pulse += 1) {
        if ((role === "slower" || role === "breakdown") && pulse % 2 === 1) continue;
        const start = barStart + pulse * beat;
        if (start >= duration - 0.2) continue;
        const motifDegree = motif[(bar * 4 + pulse) % motif.length];
        const octave = barPrimary === "bass" ? -12 : ((role === "solo" || (role === "chorus" && pulse > 1)) ? 12 : 0);
        const note = mode.root + mode.scale[(motifDegree + sectionLift + 14) % 7] + octave;
        const phraseEnd = pulse === 3 || role === "slower";
        const noteDuration = Math.min(duration - start, beat * (role === "slower" ? 1.85 : phraseEnd ? 1.7 : 0.82));
        if (random() > 0.1 || phraseEnd || role === "solo") {
          createTone(context, mix, {
            note,
            start,
            duration: noteDuration,
            instrument: barPrimary,
            velocity: dynamicScale * roleGain * (phraseEnd ? 0.42 : 0.34),
            pan: -0.16,
            brightness: options.brightness,
          });
        }

        if (barCounter && pulse % 2 === 0 && bar % 2 === 1) {
          createTone(context, mix, {
            note: mode.root + mode.scale[(motifDegree + 4) % 7] + 12,
            start: start + beat * 0.08,
            duration: beat * 1.35,
            instrument: barCounter,
            velocity: 0.2 * dynamicScale * roleGain,
            pan: 0.28,
            brightness: options.brightness,
          });
        }

        if (barInstruments.includes("guitar") && role !== "breakdown") {
          const chordTone = [root, root + 7, root + 12, root + 15][pulse];
          createTone(context, mix, { note: chordTone, start: start + pulse * 0.012, duration: beat * 0.66, instrument: "guitar", velocity: 0.18 * roleGain, pan: 0.24, brightness: options.brightness });
        }
        if (barInstruments.includes("bass")) {
          createTone(context, mix, { note: root - 24 + (pulse === 2 ? 7 : 0), start, duration: beat * 0.72, instrument: "bass", velocity: (pulse % 2 === 0 ? 0.32 : 0.2) * roleGain, pan: -0.05, brightness: "dark" });
        }
        if (barInstruments.includes("tectonic808") && (pulse === 0 || (pulse === 2 && role !== "breakdown"))) {
          // Colossal 32–55 Hz sub-octave 808 hit locked dead center
          const subNote = Math.max(24, Math.min(36, root - 24));
          createTone(context, mix, { note: subNote, start, duration: Math.min(duration - start, beat * (pulse === 0 ? 1.85 : 1.3)), instrument: "tectonic808", velocity: (pulse === 0 ? 0.56 : 0.42) * roleGain, pan: 0, brightness: "dark" });
        }
        if (barInstruments.includes("moogGrowl")) {
          const moogNote = Math.max(28, root - 24 + (pulse === 3 ? 5 : pulse === 2 ? 7 : 0));
          createTone(context, mix, { note: moogNote, start, duration: beat * 0.62, instrument: "moogGrowl", velocity: 0.38 * roleGain, pan: 0, brightness: options.brightness });
        }
        if (barInstruments.includes("acid303") && role !== "slower") {
          const acidNote = root - 12 + mode.scale[(bar * 2 + pulse) % mode.scale.length];
          createTone(context, mix, { note: acidNote, start, duration: beat * 0.42, instrument: "acid303", velocity: 0.28 * roleGain, pan: 0.14, brightness: "bright" });
          if (role === "chorus" || role === "buildup") {
            createTone(context, mix, { note: acidNote + 12, start: start + beat * 0.5, duration: beat * 0.36, instrument: "acid303", velocity: 0.22 * roleGain, pan: -0.14, brightness: "bright" });
          }
        }
        if (barInstruments.includes("edrum") && role !== "slower") {
          if (pulse === 0 || pulse === 2) createElectronicDrum(context, mix, noise, start, "kick", roleGain);
          if (pulse === 1 || pulse === 3) createElectronicDrum(context, mix, noise, start, "snare", roleGain);
          createElectronicDrum(context, mix, noise, start + beat * 0.5, "hat", roleGain);
        }
        if (barInstruments.includes("drum") && role !== "slower" && role !== "intro") {
          createDrum(context, mix, noise, start, pulse === 0 || pulse === 2, pulse % 2 ? 0.18 : -0.12);
        }
      }

      if (barInstruments.includes("reeseBass")) {
        const reeseNote = Math.max(26, Math.min(38, root - 24));
        createTone(context, mix, { note: reeseNote, start: barStart, duration: Math.min(barDuration * 0.96, duration - barStart), instrument: "reeseBass", velocity: 0.44 * roleGain, pan: 0, brightness: options.brightness });
      }
      if (barInstruments.includes("braaam") && bar % 2 === 0) {
        const braaamNote = Math.max(26, root - 24);
        createTone(context, mix, { note: braaamNote, start: barStart, duration: Math.min(barDuration * 1.4, duration - barStart), instrument: "braaam", velocity: 0.46 * roleGain, pan: 0, brightness: options.brightness });
      }
      if (barInstruments.includes("junoPad")) {
        [root - 12, root, root + 3, root + 7].forEach((note, idx) => createTone(context, mix, {
          note,
          start: barStart,
          duration: Math.min(barDuration * 1.05, duration - barStart),
          instrument: "junoPad",
          velocity: 0.12 * roleGain,
          pan: (idx - 1.5) * 0.22,
          brightness: options.brightness,
        }));
      }
      if (barInstruments.includes("shimmerCloud") && bar % 2 === 0) {
        [root, root + 7, root + 12].forEach((note, idx) => createTone(context, mix, {
          note,
          start: barStart,
          duration: Math.min(barDuration * 1.9, duration - barStart),
          instrument: "shimmerCloud",
          velocity: 0.11 * roleGain,
          pan: (idx - 1) * 0.36,
          brightness: "bright",
        }));
      }

      if (barInstruments.includes("accordion") && role !== "breakdown") {
        [root, root + 3, root + 7].forEach((note, index) => createTone(context, mix, {
          note,
          start: barStart,
          duration: Math.min(barDuration * 0.92, duration - barStart),
          instrument: "accordion",
          velocity: 0.11 * roleGain,
          pan: 0.12 + index * 0.06,
          brightness: options.brightness,
        }));
      }
      if (barInstruments.includes("nyckelharpa")) {
        createTone(context, mix, { note: mode.root - 12, start: barStart, duration: Math.min(barDuration, duration - barStart), instrument: "nyckelharpa", velocity: 0.1 * roleGain, pan: -0.32, brightness: "dark" });
      }
      if (barInstruments.includes("drone") && bar % 2 === 0) {
        createTone(context, mix, { note: mode.root - 12, start: barStart, duration: Math.min(barDuration * 2, duration - barStart), instrument: "drone", velocity: 0.14 * roleGain, pan: 0.34, brightness: "dark" });
      }
    }

    const rendered = await context.startRendering();
    return {
      blob: encodeWav(rendered),
      metadata: {
        tempo,
        key: mode.name,
        sampleRate: SAMPLE_RATE,
        instruments: instrumentKeys,
        seed,
      },
    };
  }

  global.RynellRenderer = { render };
}(window));
