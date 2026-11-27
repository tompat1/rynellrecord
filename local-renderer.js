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

  function instrumentKey(name) {
    if (name.includes("nyckelharpa")) return "nyckelharpa";
    if (name.includes("accordion")) return "accordion";
    if (name.includes("guitar")) return "guitar";
    if (name.includes("flute")) return "flute";
    if (name.includes("frame drum")) return "drum";
    if (name.includes("bass")) return "bass";
    if (name.includes("vocal")) return "drone";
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
      fiddle: { waves: [["sawtooth", 0, 0.75], ["triangle", 5, 0.25]], attack: 0.045, release: 0.3, filter: 3900, vibrato: 4.2 },
      nyckelharpa: { waves: [["sawtooth", -4, 0.6], ["sawtooth", 4, 0.4]], attack: 0.035, release: 0.38, filter: 3200, vibrato: 2.5 },
      accordion: { waves: [["sawtooth", -7, 0.5], ["sawtooth", 7, 0.5]], attack: 0.08, release: 0.28, filter: 2800, vibrato: 1.2 },
      guitar: { waves: [["triangle", 0, 0.75], ["sine", 12, 0.25]], attack: 0.004, release: 0.48, filter: 4400, vibrato: 0 },
      flute: { waves: [["sine", 0, 0.8], ["triangle", 0, 0.2]], attack: 0.06, release: 0.22, filter: 5200, vibrato: 3.2 },
      bass: { waves: [["triangle", 0, 0.8], ["sine", 0, 0.2]], attack: 0.02, release: 0.32, filter: 900, vibrato: 0 },
      drone: { waves: [["sine", -5, 0.55], ["triangle", 5, 0.45]], attack: 0.35, release: 0.8, filter: 1800, vibrato: 1.5 },
    };
    const preset = presets[instrument] || presets.fiddle;
    const stop = Math.min(context.length / context.sampleRate, start + duration + preset.release + 0.05);
    if (stop <= start) return;

    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    const panner = context.createStereoPanner();
    const peak = Math.max(0.001, velocity / Math.max(1, preset.waves.length));
    const attackEnd = Math.min(start + preset.attack, start + duration * 0.45);
    const releaseStart = Math.max(attackEnd, start + duration - preset.release);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, attackEnd);
    gain.gain.setValueAtTime(peak * 0.82, releaseStart);
    gain.gain.exponentialRampToValueAtTime(0.0001, stop);
    filter.type = "lowpass";
    const brightnessScale = brightness === "bright" ? 1.35 : brightness === "dark" ? 0.72 : 1;
    filter.frequency.setValueAtTime(preset.filter * brightnessScale, start);
    filter.Q.value = instrument === "fiddle" || instrument === "nyckelharpa" ? 1.2 : 0.65;
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    gain.connect(filter).connect(panner).connect(destination);

    let vibrato = null;
    let vibratoDepth = null;
    if (preset.vibrato) {
      vibrato = context.createOscillator();
      vibratoDepth = context.createGain();
      vibrato.frequency.value = instrument === "fiddle" ? 5.4 : 4.6;
      vibratoDepth.gain.value = preset.vibrato;
      vibrato.connect(vibratoDepth);
      vibrato.start(start);
      vibrato.stop(stop);
    }

    preset.waves.forEach(([wave, detune, level]) => {
      const oscillator = context.createOscillator();
      const voiceGain = context.createGain();
      oscillator.type = wave;
      oscillator.frequency.value = midiToFrequency(note);
      oscillator.detune.value = detune;
      voiceGain.gain.value = level;
      if (vibratoDepth) vibratoDepth.connect(oscillator.frequency);
      oscillator.connect(voiceGain).connect(gain);
      oscillator.start(start);
      oscillator.stop(stop);
    });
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

  function createMixBus(context, random, duration) {
    const mix = context.createGain();
    const dry = context.createGain();
    const wet = context.createGain();
    const convolver = context.createConvolver();
    const compressor = context.createDynamicsCompressor();
    const master = context.createGain();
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
    compressor.threshold.value = -16;
    compressor.knee.value = 14;
    compressor.ratio.value = 3.2;
    compressor.attack.value = 0.012;
    compressor.release.value = 0.24;
    master.gain.setValueAtTime(0.0001, 0);
    master.gain.exponentialRampToValueAtTime(0.82, 0.08);
    master.gain.setValueAtTime(0.82, Math.max(0.1, duration - 1.4));
    master.gain.exponentialRampToValueAtTime(0.0001, duration);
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
    const context = new OfflineAudioContext(2, Math.ceil(duration * SAMPLE_RATE), SAMPLE_RATE);
    const mix = createMixBus(context, random, duration);
    const noise = createNoiseBuffer(context, random);
    const beat = 60 / tempo;
    const barDuration = beat * 4;
    const bars = Math.ceil(duration / barDuration);
    const progression = [0, 3, 4, 0, 5, 3, 4, 0];
    const melodic = instrumentKeys.filter((key) => !["drum", "bass", "drone"].includes(key));
    const primary = melodic[0] || (instrumentKeys.includes("bass") ? "bass" : "fiddle");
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
      const barMelodic = barInstruments.filter((key) => !["drum", "bass", "drone"].includes(key));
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
        if (barInstruments.includes("drum") && role !== "slower" && role !== "intro") {
          createDrum(context, mix, noise, start, pulse === 0 || pulse === 2, pulse % 2 ? 0.18 : -0.12);
        }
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
