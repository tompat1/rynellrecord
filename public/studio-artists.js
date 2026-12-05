// Recorder — Artist & Band Persona Studio (Identity, Portrait, Anchor Audio DNA & Voice Lock)

function initArtistPersonasStudio() {
  const selectEl = document.querySelector("#activeArtistSelect");
  const thumbWrap = document.querySelector("#activeArtistThumbWrap");
  const thumbImg = document.querySelector("#activeArtistThumb");
  const lockPill = document.querySelector("#activeArtistLockPill");
  const nameEl = document.querySelector("#activeArtistName");
  const summaryEl = document.querySelector("#activeArtistSummary");
  const editBtn = document.querySelector("#editArtistButton");
  const clearBtn = document.querySelector("#clearArtistButton");
  const openCreateBtn = document.querySelector("#openCreateArtistButton");
  const saveTakeAsArtistBtn = document.querySelector("#saveTakeAsArtistButton");

  const dialog = document.querySelector("#artistStudioDialog");
  const modalTitle = document.querySelector("#artistModalTitle");
  const closeBtn = document.querySelector("#closeArtistModalButton");
  const cancelBtn = document.querySelector("#cancelArtistButton");
  const saveBtn = document.querySelector("#saveArtistButton");
  const deleteBtn = document.querySelector("#deleteArtistButton");
  const draftIdentityBtn = document.querySelector("#artistDraftIdentityButton");
  const genThumbBtn = document.querySelector("#artistGenThumbButton");
  const uploadThumbBtn = document.querySelector("#artistUploadThumbButton");
  const thumbFileInput = document.querySelector("#artistThumbFileInput");
  const modalThumbImg = document.querySelector("#artistModalThumb");
  const modalThumbPlaceholder = document.querySelector("#artistModalThumbPlaceholder");
  const dnaSummaryText = document.querySelector("#artistDnaSummaryText");

  const nameInput = document.querySelector("#artistNameInput");
  const taglineInput = document.querySelector("#artistTaglineInput");
  const backgroundInput = document.querySelector("#artistBackgroundInput");
  const voiceSigInput = document.querySelector("#artistVoiceSignatureInput");
  const anchorStartInput = document.querySelector("#artistAnchorStartInput");
  const anchorEndInput = document.querySelector("#artistAnchorEndInput");
  const matchStrengthSelect = document.querySelector("#artistMatchStrengthSelect");

  if (!dialog || !selectEl) return;

  let artists = [];
  let editingArtistId = null;
  let draftThumbMediaId = null;
  let draftThumbUrl = "";
  let draftAnchorMediaId = null;
  let draftAnchorSongId = "";

  const detectBestChorusWindow = () => {
    let cursor = 0;
    for (const sec of studioState.sections || []) {
      const dur = Math.max(3, Number(sec.duration) || 15);
      if (sec.role === "chorus" || /chorus/i.test(sec.name || "")) {
        const start = Math.round(cursor);
        const end = Math.round(Math.min(cursor + Math.min(30, Math.max(15, dur)), cursor + 30));
        return { startSec: start, endSec: Math.max(start + 10, end) };
      }
      cursor += dur;
    }
    const selLen = Math.round((studioState.selectionEnd || 0) - (studioState.selectionStart || 0));
    if (selLen >= 5) {
      return { startSec: 0, endSec: Math.min(30, selLen) };
    }
    const firstNonIntro = (studioState.sections || []).findIndex((s) => s.role !== "intro");
    if (firstNonIntro > 0) {
      const offset = studioState.sections.slice(0, firstNonIntro).reduce((sum, s) => sum + (Number(s.duration) || 15), 0);
      return { startSec: Math.round(offset), endSec: Math.round(offset + 28) };
    }
    return { startSec: 0, endSec: 28 };
  };

  const renderRosterBar = () => {
    const active = studioState.activeArtist;
    if (selectEl) {
      selectEl.replaceChildren(
        Object.assign(document.createElement("option"), { value: "", textContent: "Standalone track (no band)" }),
        ...artists.map((a) => Object.assign(document.createElement("option"), {
          value: a.id,
          textContent: a.name,
        })),
      );
      selectEl.value = active?.id || "";
    }

    if (active) {
      if (thumbWrap && thumbImg) {
        thumbWrap.hidden = !active.thumbUrl;
        if (active.thumbUrl) thumbImg.src = active.thumbUrl;
      }
      if (lockPill) lockPill.hidden = false;
      if (nameEl) nameEl.textContent = active.name;
      if (summaryEl) {
        const parts = [
          active.tagline,
          `${active.voiceGender} · ${active.voiceTone} · ${active.voiceManner}`,
          active.instruments?.length ? `${active.instruments.length} band instruments` : "",
          active.anchorMediaId || active.anchorSongId ? "Anchor audio locked" : "",
        ].filter(Boolean);
        summaryEl.textContent = parts.join(" · ");
      }
      if (editBtn) editBtn.hidden = false;
      if (clearBtn) clearBtn.hidden = false;
    } else {
      if (thumbWrap) thumbWrap.hidden = true;
      if (lockPill) lockPill.hidden = true;
      if (nameEl) nameEl.textContent = "No artist selected — standalone track";
      if (summaryEl) {
        summaryEl.textContent = artists.length
          ? `Select one of your ${artists.length} saved artists to lock their voice & band sound, or save this track as a new artist.`
          : "Save your current track’s voice, instruments & FX as a reusable band to build an album in the same sound.";
      }
      if (editBtn) editBtn.hidden = true;
      if (clearBtn) clearBtn.hidden = true;
    }
  };

  const applyArtistPersona = (artist, { silent = false } = {}) => {
    studioState.activeArtist = artist || null;
    if (!artist) {
      studioState.referenceMediaId = "";
      renderRosterBar();
      updatePromptPreview();
      return;
    }

    window.setComposeStarterVisible?.(false);

    // 1. Lock Voice, Tone, Manner & Language across all blocks
    if (artist.language && typeof setSelectLanguageValue === "function") {
      setSelectLanguageValue(artist.language);
    }
    if (typeof window.applySceneVocalDirection === "function") {
      window.applySceneVocalDirection({
        gender: artist.voiceGender || "any",
        tone: artist.voiceTone || "balanced",
        manner: artist.voiceManner || "calm",
        personaName: artist.name,
      }, { applyToAll: true });
    }

    // 2. Lock Band Instruments & Full-Track Bed Layer
    if (Array.isArray(artist.instruments) && artist.instruments.length) {
      const pool = [...studioState.availableInstruments];
      const known = new Set(pool.map((i) => i.value));
      artist.instruments.forEach((val) => {
        if (!known.has(val)) {
          pool.push({ label: titleCaseChip(val), value: val });
          known.add(val);
        }
      });
      renderInstrumentGrid(pool, artist.instruments);
    }
    if (Array.isArray(artist.bedInstruments) && artist.bedInstruments.length) {
      studioState.bedLayerEnabled = true;
      studioState.bedInstruments = [...artist.bedInstruments];
      window.renderBedLayerUi?.();
    }

    // 3. Lock Deep FX Fingerprint & Anchor Audio Reference DNA
    if (artist.fxFingerprint) {
      studioState.fxFingerprint = artist.fxFingerprint;
    }
    studioState.referenceSongId = artist.anchorSongId || "";
    studioState.referenceMediaId = artist.anchorMediaId || "";
    studioState.referenceStartMs = Number(artist.anchorStartMs) || 0;
    studioState.referenceEndMs = Number(artist.anchorEndMs) || 30000;
    studioState.referenceMatchStrength = artist.matchStrength || "high";

    // Sync Audio-Ref Strength pills UI
    document.querySelectorAll("#audioRefStrengthPills [data-ref-strength]").forEach((btn) => {
      const on = btn.dataset.refStrength === studioState.referenceMatchStrength;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    if (typeof renderFxFingerprintUi === "function") renderFxFingerprintUi();

    renderRosterBar();
    updatePromptPreview();
    if (!silent) {
      studioToast(`Locked in "${artist.name}" — voice, band instruments, FX & anchor audio are ready for your next song.`);
    }
  };
  window.applyArtistPersona = applyArtistPersona;

  const setModalThumb = (url) => {
    draftThumbUrl = url || "";
    if (modalThumbImg && modalThumbPlaceholder) {
      modalThumbImg.hidden = !url;
      modalThumbPlaceholder.hidden = Boolean(url);
      if (url) modalThumbImg.src = url;
    }
  };

  const openArtistModal = (artistToEdit = null) => {
    editingArtistId = artistToEdit?.id || null;
    draftThumbMediaId = artistToEdit?.thumbMediaId || null;
    setModalThumb(artistToEdit?.thumbUrl || "");
    if (modalTitle) modalTitle.textContent = artistToEdit ? `Edit ${artistToEdit.name}` : "Create Artist / Band";
    if (deleteBtn) deleteBtn.hidden = !artistToEdit;

    const voiceDir = normalizeVocalDirection(studioState.defaultVocalDirection);
    const defaultVoiceSig = `${voiceDir.gender === "any" ? "expressive" : voiceDir.gender} ${voiceDir.tone} voice with ${voiceDir.manner} delivery, consistent close-mic studio timbre across releases`;
    const bestWin = detectBestChorusWindow();

    draftAnchorMediaId = artistToEdit
      ? (artistToEdit.anchorMediaId || null)
      : (studioState.latestMediaId || studioState.sourceMediaId || null);
    draftAnchorSongId = artistToEdit
      ? (artistToEdit.anchorSongId || "")
      : (studioState.latestSongId || studioState.referenceSongId || "");

    if (nameInput) nameInput.value = artistToEdit?.name || "";
    if (taglineInput) {
      taglineInput.value = artistToEdit?.tagline
        || (studioState.studyProfile?.genreLabel ? `${titleCaseChip(studioState.studyProfile.genreLabel)} · original band sound` : "");
    }
    if (backgroundInput) backgroundInput.value = artistToEdit?.background || "";
    if (voiceSigInput) voiceSigInput.value = artistToEdit?.voiceSignature || defaultVoiceSig;
    if (anchorStartInput) {
      anchorStartInput.value = String(artistToEdit ? Math.round((artistToEdit.anchorStartMs || 0) / 1000) : bestWin.startSec);
    }
    if (anchorEndInput) {
      anchorEndInput.value = String(artistToEdit ? Math.round((artistToEdit.anchorEndMs || 30000) / 1000) : bestWin.endSec);
    }
    if (matchStrengthSelect) matchStrengthSelect.value = artistToEdit?.matchStrength || "high";

    const instList = artistToEdit?.instruments?.length ? artistToEdit.instruments : selectedInstruments();
    const bedList = artistToEdit?.bedInstruments?.length
      ? artistToEdit.bedInstruments
      : (studioState.bedLayerEnabled ? studioState.bedInstruments : []);
    const fxCount = (artistToEdit?.fxFingerprint?.fxTags || studioState.fxFingerprint?.fxTags || []).length;
    if (dnaSummaryText) {
      const hasAnchor = Boolean(draftAnchorMediaId || draftAnchorSongId);
      dnaSummaryText.textContent = [
        hasAnchor ? "✓ Anchor audio linked" : "Text + voice profile (render a song to attach anchor audio)",
        instList.length ? `${instList.length} band instruments` : "",
        bedList.length ? `${bedList.length} full-track layer` : "",
        fxCount ? `${fxCount} Deep FX tags` : "",
      ].filter(Boolean).join(" · ");
    }

    if (!dialog.open) dialog.showModal();
    nameInput?.focus();
  };

  draftIdentityBtn?.addEventListener("click", async () => {
    const orig = draftIdentityBtn.textContent;
    draftIdentityBtn.disabled = true;
    draftIdentityBtn.textContent = "Drafting…";
    try {
      const voiceDir = normalizeVocalDirection(studioState.defaultVocalDirection);
      const res = await fetch("/api/artists/draft-bio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameInput?.value.trim() || "",
          genre: studioState.studyProfile?.genreLabel || taglineInput?.value.trim() || "atmospheric modern band",
          instruments: selectedInstruments(),
          voiceDesc: `${voiceDir.gender} ${voiceDir.tone} ${voiceDir.manner} vocals`,
          language: studio.language?.value || "English",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not draft artist identity.");
      if (nameInput && !nameInput.value.trim() && data.name) nameInput.value = data.name;
      if (taglineInput && data.tagline) taglineInput.value = data.tagline;
      if (backgroundInput && data.background) backgroundInput.value = data.background;
      if (voiceSigInput && data.voiceSignature) voiceSigInput.value = data.voiceSignature;
      studioToast("Drafted artist identity & vocal signature.");
    } catch (err) {
      studioToast(err.message || "Could not draft artist identity.");
    } finally {
      draftIdentityBtn.disabled = false;
      draftIdentityBtn.textContent = orig;
    }
  });

  genThumbBtn?.addEventListener("click", async () => {
    const orig = genThumbBtn.textContent;
    genThumbBtn.disabled = true;
    genThumbBtn.textContent = "Generating…";
    try {
      const targetId = editingArtistId || `draft-${Date.now()}`;
      const res = await fetch(`/api/artists/${encodeURIComponent(targetId)}/thumb`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameInput?.value.trim() || "Independent band",
          tagline: taglineInput?.value.trim() || "atmospheric studio artist",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.thumbUrl) throw new Error(data.error || "Could not generate portrait.");
      draftThumbMediaId = data.thumbMediaId;
      setModalThumb(data.thumbUrl);
      studioToast("Generated AI artist portrait.");
    } catch (err) {
      studioToast(err.message || "Could not generate portrait.");
    } finally {
      genThumbBtn.disabled = false;
      genThumbBtn.textContent = orig;
    }
  });

  uploadThumbBtn?.addEventListener("click", () => thumbFileInput?.click());
  thumbFileInput?.addEventListener("change", async () => {
    const file = thumbFileInput.files?.[0];
    thumbFileInput.value = "";
    if (!file) return;
    uploadThumbBtn.disabled = true;
    try {
      const form = new FormData();
      form.append("file", file);
      const targetId = editingArtistId || `draft-${Date.now()}`;
      const res = await fetch(`/api/artists/${encodeURIComponent(targetId)}/thumb`, {
        method: "POST",
        body: form,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.thumbUrl) throw new Error(data.error || "Could not upload portrait.");
      draftThumbMediaId = data.thumbMediaId;
      setModalThumb(data.thumbUrl);
      studioToast("Uploaded custom artist portrait.");
    } catch (err) {
      studioToast(err.message || "Could not upload portrait.");
    } finally {
      uploadThumbBtn.disabled = false;
    }
  });

  saveBtn?.addEventListener("click", async () => {
    const name = nameInput?.value.trim() || "";
    if (!name) {
      nameInput?.focus();
      studioToast("Enter an Artist or Band name first.");
      return;
    }
    const orig = saveBtn.textContent;
    saveBtn.disabled = true;
    saveBtn.textContent = "Saving artist…";
    try {
      const voiceDir = normalizeVocalDirection(studioState.defaultVocalDirection);
      const startSec = Math.max(0, Number(anchorStartInput?.value) || 0);
      const endSec = Math.max(startSec + 5, Math.min(startSec + 30, Number(anchorEndInput?.value) || startSec + 25));
      const existingArtist = editingArtistId ? artists.find((a) => a.id === editingArtistId) : null;

      const res = await fetch("/api/artists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingArtistId || undefined,
          name,
          tagline: taglineInput?.value.trim() || "",
          background: backgroundInput?.value.trim() || "",
          thumbMediaId: draftThumbMediaId,
          generateThumb: !draftThumbMediaId,
          anchorMediaId: draftAnchorMediaId,
          anchorSongId: draftAnchorSongId,
          anchorStartMs: startSec * 1000,
          anchorEndMs: endSec * 1000,
          matchStrength: matchStrengthSelect?.value || "high",
          voiceGender: existingArtist ? existingArtist.voiceGender : voiceDir.gender,
          voiceTone: existingArtist ? existingArtist.voiceTone : voiceDir.tone,
          voiceManner: existingArtist ? existingArtist.voiceManner : voiceDir.manner,
          voiceSignature: voiceSigInput?.value.trim() || "",
          styleTags: existingArtist?.styleTags?.length
            ? existingArtist.styleTags
            : (studioState.studyProfile?.analyzedTags || []).slice(0, 10),
          instruments: existingArtist?.instruments?.length ? existingArtist.instruments : selectedInstruments(),
          bedInstruments: existingArtist?.bedInstruments?.length
            ? existingArtist.bedInstruments
            : (studioState.bedLayerEnabled ? studioState.bedInstruments : []),
          fxFingerprint: existingArtist?.fxFingerprint || studioState.fxFingerprint || null,
          language: studio.language?.value || existingArtist?.language || "English",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.artist) throw new Error(data.error || "Could not save artist persona.");

      artists = [data.artist, ...artists.filter((a) => a.id !== data.artist.id)];
      if (dialog.open) dialog.close();
      applyArtistPersona(data.artist, { silent: true });
      studioToast(`Saved "${data.artist.name}" — voice, portrait & band DNA are now locked in.`);
    } catch (err) {
      studioToast(err.message || "Could not save artist persona.");
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = orig;
    }
  });

  deleteBtn?.addEventListener("click", async () => {
    if (!editingArtistId) return;
    const target = artists.find((a) => a.id === editingArtistId);
    if (!window.confirm(`Delete artist "${target?.name || "this artist"}"?`)) return;
    try {
      const res = await fetch(`/api/artists/${encodeURIComponent(editingArtistId)}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete artist.");
      artists = artists.filter((a) => a.id !== editingArtistId);
      if (studioState.activeArtist?.id === editingArtistId) {
        applyArtistPersona(null, { silent: true });
      } else {
        renderRosterBar();
      }
      if (dialog.open) dialog.close();
      studioToast(`Deleted "${target?.name || "artist"}".`);
    } catch (err) {
      studioToast(err.message || "Could not delete artist.");
    }
  });

  selectEl.addEventListener("change", () => {
    const chosen = artists.find((a) => a.id === selectEl.value) || null;
    applyArtistPersona(chosen);
  });
  editBtn?.addEventListener("click", () => {
    if (studioState.activeArtist) openArtistModal(studioState.activeArtist);
  });
  clearBtn?.addEventListener("click", () => {
    applyArtistPersona(null, { silent: true });
    studioToast("Switched back to standalone track mode.");
  });
  openCreateBtn?.addEventListener("click", () => openArtistModal(null));
  saveTakeAsArtistBtn?.addEventListener("click", () => openArtistModal(null));
  closeBtn?.addEventListener("click", () => dialog.close());
  cancelBtn?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog) dialog.close();
  });

  const loadArtists = async () => {
    try {
      const res = await fetch("/api/artists");
      if (!res.ok) return;
      const data = await res.json().catch(() => ({}));
      if (Array.isArray(data.artists)) {
        artists = data.artists;
        renderRosterBar();
      }
    } catch {}
  };
  window.refreshArtistPersonas = loadArtists;
  loadArtists();
}

initArtistPersonasStudio();
