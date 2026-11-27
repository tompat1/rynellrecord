# Rynell Tab Audio Recorder

A small, dependency-free browser app for recording the audio from another browser tab. It includes live waveform and level displays, pause/resume, duration, a live file-size counter, direct-to-disk chunk writing, local preview, and file export.

It also includes an **Original files** mode for Landsväg. That mode previews all six untouched `.m4a` soundtrack files, displays their duration and file size, provides individual downloads, and packages all originals into one store-only ZIP without recompression.

The **Analyze & create** desk accepts a recovered library track or an uploaded audio file. Mark a 3–30 second region directly on its waveform to get local signal measurements, a listening interpretation, and a reusable composition brief. With an ElevenLabs API key, the same explicit action can enrich the description with an extracted Music v2.5 composition plan and render a newly directed track.

## Run it

```sh
npm run dev
```

For a standard run without auto-restart on server changes:

```sh
npm start
```

To syntax-check all JavaScript files:

```sh
npm run check
```

Then open [http://localhost:4173](http://localhost:4173) in Chrome or Edge.

## Optional ElevenLabs connection

Local waveform marking and measured analysis work without an account. To enable cloud listening and finished music generation:

```sh
cp .env.example .env
```

Add your paid ElevenLabs API key to `.env`, then restart `npm start`. The key is read only by `server.js`; it is ignored by Git and never sent to browser code.

In **Analyze & create**:

1. Choose one of the six library tracks or upload your own audio.
2. Drag across the waveform, or use the In/Out controls, to mark 3–30 seconds.
3. Select **Analyze fragment**. Local measurement runs first; connected cloud analysis is opt-in and sends only the marked WAV excerpt.
4. Choose what should carry forward, the instruments, theme, vocals, language, lyrics, and target duration.
5. Select **Create new track**, then preview and download the result.

Only use audio you own or have permission to adapt. Public-domain compositions can still have protected modern recordings and performances.

## Record Landsväg

1. Use **Open music tab** to launch the prepared `LAND-ONUDY2` seed.
2. Select **Choose output file** and approve the suggested file in Downloads.
3. Select **Select tab & record**. In the browser picker, choose the Landsväg tab and enable **Share tab audio**.
4. In Landsväg, choose **Börja köra**. Return to the recorder when you want to pause or stop.
5. Stop to finalize the file on disk. You can then preview it or save another copy.

Recording, preview, download, waveform selection, and measured analysis happen locally in the browser. In browsers with the File System Access API, one-second encoded chunks are written to a temporary on-disk file during capture and committed to the chosen filename when you stop. Other browsers fall back to holding the take in memory until download. Cloud analysis and generation happen only after an explicit action and only when an ElevenLabs key is configured. Tab-audio capture requires a secure context, which includes `localhost`; opening `index.html` directly from disk is not supported by browsers.
