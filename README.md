# Rynell Tab Audio Recorder

A small, dependency-free browser app for recording the audio from another browser tab. It includes live waveform and level displays, pause/resume, duration, a live file-size counter, direct-to-disk chunk writing, local preview, and file export.

It also includes an **Original files** mode for Landsväg. That mode previews all six untouched `.m4a` soundtrack files, displays their duration and file size, provides individual downloads, and packages all originals into one store-only ZIP without recompression.

## Run it

```sh
npm start
```

Then open [http://localhost:4173](http://localhost:4173) in Chrome or Edge.

## Record Landsväg

1. Use **Open music tab** to launch the prepared `LAND-ONUDY2` seed.
2. Select **Choose output file** and approve the suggested file in Downloads.
3. Select **Select tab & record**. In the browser picker, choose the Landsväg tab and enable **Share tab audio**.
4. In Landsväg, choose **Börja köra**. Return to the recorder when you want to pause or stop.
5. Stop to finalize the file on disk. You can then preview it or save another copy.

The app never uploads audio. Recording, preview, and export all happen locally in the browser. In browsers with the File System Access API, one-second encoded chunks are written to a temporary on-disk file during capture and committed to the chosen filename when you stop. Other browsers fall back to holding the take in memory until download. Tab-audio capture requires a secure context, which includes `localhost`; opening `index.html` directly from disk is not supported by browsers.
