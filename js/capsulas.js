/* ==========================================================================
   Ruta Armónica · Motor de cápsulas animadas nativas
   Reproduce escenas HTML/SVG con audio sintetizado (Sound), partituras (Staff)
   y narración pregrabada (audio/capsulas/*.mp3). Sin dependencias externas.
   API: window.Capsules = { has(id), mountAll(root), destroyAll(), get(id) }
   ========================================================================== */
(function () {
  "use strict";

  const data = window.COURSE_CAPSULES || {};
  const manifest = window.COURSE_CAPSULAS_AUDIO || {};
  const resolved = {};
  const mounted = new Set();
  const VOICE_KEY = "ruta-capsula-voz";
  const ICONS = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8Z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>',
    replay: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    voiceOn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    voiceOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="m16 9 5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    full: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
    collapse: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/></svg>'
  };

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const pad2 = (n) => String(n).padStart(2, "0");
  const fmtTime = (sec) => {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return Math.floor(s / 60) + ":" + pad2(s % 60);
  };
  const stripTags = (html) => String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  function getCapsule(id) {
    if (resolved[id]) return resolved[id];
    const raw = data[id];
    if (!raw || !Array.isArray(raw.scenes) || !raw.scenes.length) return null;
    const scenes = raw.scenes.map(s => {
      const m = manifest[s.id] || {};
      const dur = Number(s.dur || m.dur || 8);
      return Object.assign({}, s, { dur: isFinite(dur) && dur > 0 ? dur : 8, audio: s.audio || m.src || null });
    });
    const duration = scenes.reduce((a, s) => a + s.dur, 0);
    resolved[id] = Object.assign({}, raw, { scenes, duration });
    return resolved[id];
  }

  function has(id) { return !!getCapsule(id); }
  function get(id) { return getCapsule(id); }

  function loadVoicePref() {
    try { return localStorage.getItem(VOICE_KEY) !== "0"; } catch (e) { return true; }
  }
  function saveVoicePref(v) {
    try { localStorage.setItem(VOICE_KEY, v ? "1" : "0"); } catch (e) {}
  }

  function mount(host, cap) {
    const total = cap.duration;
    host.innerHTML = `<section class="capsule ${cap.destacada ? "capsule-featured" : ""}" data-capsule="${esc(cap.id)}" aria-label="Cápsula animada: ${esc(cap.title)}">
      <div class="capsule-head">
        <div class="capsule-title">
          <div class="capsule-eyebrow">Cápsula animada · ${esc(cap.kicker || "Módulo 00")}</div>
          <h3>${esc(cap.title)}</h3>
          ${cap.subtitle ? `<p>${esc(cap.subtitle)}</p>` : ""}
        </div>
        <div class="capsule-meta">
          <span class="chip">${cap.scenes.length} escenas</span>
          <span class="chip">≈ ${fmtTime(total)}</span>
          ${cap.destacada ? `<span class="chip gold">Animación especial</span>` : ""}
          <span class="chip">Voz + música</span>
        </div>
      </div>
      <div class="capsule-frame">
        <div class="capsule-stage" data-capsule-stage></div>
        <div class="capsule-caption-row">
          <span class="capsule-count" data-capsule-count>01 / ${pad2(cap.scenes.length)}</span>
          <p class="capsule-caption" data-capsule-caption aria-live="polite"></p>
        </div>
        <div class="capsule-controls">
          <button type="button" class="capsule-btn primary capsule-play" data-capsule-play aria-label="Reproducir cápsula">${ICONS.play}<span>Reproducir</span></button>
          <button type="button" class="capsule-btn icon capsule-replay" data-capsule-replay aria-label="Reiniciar cápsula" title="Reiniciar">${ICONS.replay}</button>
          <input type="range" class="capsule-seek" data-capsule-seek min="0" max="${total.toFixed(2)}" step="0.05" value="0" aria-label="Progreso de la cápsula">
          <span class="capsule-time" data-capsule-time>0:00 / ${fmtTime(total)}</span>
          <button type="button" class="capsule-btn capsule-voice" data-capsule-voice aria-pressed="true" aria-label="Narración: activada">${ICONS.voiceOn}<span>Narración</span></button>
          ${document.fullscreenEnabled ? `<button type="button" class="capsule-btn icon capsule-full" data-capsule-full aria-label="Pantalla completa" title="Pantalla completa">${ICONS.full}</button>` : ""}
        </div>
      </div>
      <audio class="capsule-audio" data-capsule-audio preload="auto"></audio>
    </section>`;

    const root = host.querySelector(".capsule");
    const stage = host.querySelector("[data-capsule-stage]");
    const captionEl = host.querySelector("[data-capsule-caption]");
    const countEl = host.querySelector("[data-capsule-count]");
    const playBtn = host.querySelector("[data-capsule-play]");
    const replayBtn = host.querySelector("[data-capsule-replay]");
    const seekEl = host.querySelector("[data-capsule-seek]");
    const timeEl = host.querySelector("[data-capsule-time]");
    const voiceBtn = host.querySelector("[data-capsule-voice]");
    const fullBtn = host.querySelector("[data-capsule-full]");
    const frameEl = host.querySelector(".capsule-frame");
    const audioEl = host.querySelector("[data-capsule-audio]");

    const T = window.Theory, Sound = window.Sound, Staff = window.Staff;

    let sceneIdx = -1;
    let currentTime = 0;
    let playing = false;
    let ended = false;
    let voiceOn = loadVoicePref();
    let raf = null;
    let lastTick = 0;
    let cueTimers = [];
    let stepTimers = [];
    let scrubActive = false;
    let resumeAfterScrub = false;
    let destroyed = false;
    let fsHandler = null;

    function locate(t) {
      let acc = 0;
      for (let i = 0; i < cap.scenes.length; i++) {
        const d = cap.scenes[i].dur;
        if (t < acc + d || i === cap.scenes.length - 1) {
          return { index: i, offset: Math.max(0, Math.min(d, t - acc)), start: acc, end: acc + d };
        }
        acc += d;
      }
      return { index: 0, offset: 0, start: 0, end: cap.scenes[0].dur };
    }

    function clearCueTimers() {
      cueTimers.forEach(id => clearTimeout(id));
      cueTimers = [];
    }

    function clearStepTimers() {
      stepTimers.forEach(id => clearTimeout(id));
      stepTimers = [];
    }

    function applySteps(scene, offset, schedule) {
      clearStepTimers();
      const sceneEl = stage.querySelector(".capsule-scene");
      if (!sceneEl) return;
      const steps = (scene.steps || []).slice().sort((a, b) => (Number(a.at) || 0) - (Number(b.at) || 0));
      steps.forEach(st => {
        const at = Number(st.at) || 0;
        const run = () => {
          if (!sceneEl) return;
          if (st.add) String(st.add).split(/\s+/).filter(Boolean).forEach(c => sceneEl.classList.add(c));
          if (st.remove) String(st.remove).split(/\s+/).filter(Boolean).forEach(c => sceneEl.classList.remove(c));
        };
        if (at <= offset + 0.03) run();
        else if (schedule) stepTimers.push(setTimeout(() => { if (playing && !destroyed) run(); }, (at - offset) * 1000));
      });
    }

    function stopNarration() {
      if (!audioEl) return;
      try {
        audioEl.onloadedmetadata = null;
        audioEl.pause();
      } catch (e) {}
    }

    function stopAudioAll() {
      clearCueTimers();
      stopNarration();
      if (Sound && Sound.stop) { try { Sound.stop(); } catch (e) {} }
    }

    function startNarration(scene, offset) {
      if (!voiceOn || !scene.audio || !audioEl) return;
      try {
        stopNarration();
        audioEl.src = scene.audio;
        const start = Math.max(0, Number(offset) || 0);
        const kick = () => {
          if (!playing || destroyed) return;
          try {
            const dur = audioEl.duration;
            if (start > 0.05 && isFinite(dur) && start < dur - 0.1) audioEl.currentTime = start;
          } catch (e) {}
          try {
            const p = audioEl.play();
            if (p && p.catch) p.catch(() => {});
          } catch (e) {}
        };
        if (start > 0.05) {
          audioEl.addEventListener("loadedmetadata", kick, { once: true });
          audioEl.load();
        } else {
          kick();
        }
      } catch (e) {}
    }

    function midisOf(notes) {
      return (notes || []).map(n => (typeof n === "number" ? n : T.midiOf(n)));
    }

    function playStaffSpec(spec, cue) {
      if (!spec || !Staff || !Sound) return;
      if (Staff.isRhythmSpec(spec)) {
        const timed = Staff.timedItems(spec);
        Sound.playTimed(timed.items, { beat: cue.beat || 0.42, vel: cue.vel || 0.55 });
      } else {
        const events = (spec.events || []).map(ev => (Array.isArray(ev) ? { n: ev } : ev));
        if (cue.each) Sound.playEvents(events, { each: cue.each, dur: cue.dur || 1.0, vel: cue.vel || 0.55 });
        else Sound.playEvents(events, { step: cue.step || 0.36, dur: cue.dur || 0.8, vel: cue.vel || 0.55 });
      }
    }

    function fireCue(cue, sceneIdxAtSchedule) {
      if (!playing || destroyed) return;
      const scene = cap.scenes[sceneIdxAtSchedule];
      if (!scene) return;
      try {
        if (cue.kind === "seq") Sound.seq(midisOf(cue.notes), { step: cue.step || 0.32, dur: cue.dur || 0.5, vel: cue.vel == null ? 0.55 : cue.vel });
        else if (cue.kind === "chord") Sound.chord(midisOf(cue.notes), { dur: cue.dur || 1.6, vel: cue.vel == null ? 0.55 : cue.vel });
        else if (cue.kind === "progress") Sound.progression((cue.chords || []).map(midisOf), { each: cue.each || 1.2, dur: cue.dur || 1.0, vel: cue.vel == null ? 0.5 : cue.vel });
        else if (cue.kind === "staff") playStaffSpec((scene.staff || [])[cue.slot || 0], cue);
      } catch (e) { /* el audio no debe detener la cápsula */ }
    }

    function startCues(scene, index, offset) {
      clearCueTimers();
      if (Sound && Sound.stop) { try { Sound.stop(); } catch (e) {} }
      const cues = Array.isArray(scene.cues) ? scene.cues : [];
      cues.forEach(cue => {
        const at = Number(cue.at) || 0;
        if (at < offset - 0.03) return;
        const delay = Math.max(0, (at - offset) * 1000);
        cueTimers.push(setTimeout(() => fireCue(cue, index), delay));
      });
    }

    function fillStaff(scene) {
      const slots = stage.querySelectorAll("[data-cap-staff]");
      if (!slots.length) return;
      const specs = Array.isArray(scene.staff) ? scene.staff : [];
      slots.forEach(slot => {
        const idx = Number(slot.getAttribute("data-cap-staff"));
        const spec = specs[idx];
        if (!spec || !Staff) return;
        try { slot.appendChild(Staff.render(spec)); } catch (e) { slot.textContent = ""; }
      });
    }

    function enterScene(index, offset, opts) {
      opts = opts || {};
      if (destroyed) return;
      sceneIdx = index;
      clearCueTimers();
      stopNarration();
      if (opts.startCues && Sound && Sound.stop) { try { Sound.stop(); } catch (e) {} }
      const scene = cap.scenes[index];
      stage.innerHTML = `<div class="capsule-scene" data-cap-scene="${index}">${scene.html || ""}</div>`;
      fillStaff(scene);
      applySteps(scene, offset, !!opts.startCues);
      captionEl.textContent = scene.caption || stripTags(scene.html || "");
      countEl.textContent = pad2(index + 1) + " / " + pad2(cap.scenes.length);
      if (opts.startAudio) startNarration(scene, offset);
      if (opts.startCues) startCues(scene, index, offset);
    }

    function updateTransport() {
      const shownTime = scrubActive ? Number(seekEl.value) || 0 : currentTime;
      seekEl.value = String(Math.min(total, Math.max(0, shownTime)));
      const pct = total > 0 ? Math.min(100, Math.max(0, shownTime / total * 100)) : 0;
      seekEl.style.setProperty("--seek", pct.toFixed(2) + "%");
      timeEl.textContent = fmtTime(shownTime) + " / " + fmtTime(total);
      seekEl.setAttribute("aria-valuetext", fmtTime(shownTime) + " de " + fmtTime(total));
    }

    function updatePlayButton() {
      root.classList.toggle("capsule-playing", playing);
      let label, aria, ico;
      if (playing) { label = "Pausar"; aria = "Pausar cápsula"; ico = ICONS.pause; }
      else if (ended) { label = "Reproducir de nuevo"; aria = "Reproducir cápsula de nuevo"; ico = ICONS.play; }
      else if (currentTime > 0.05) { label = "Continuar"; aria = "Continuar cápsula"; ico = ICONS.play; }
      else { label = "Reproducir"; aria = "Reproducir cápsula"; ico = ICONS.play; }
      playBtn.innerHTML = ico + "<span>" + label + "</span>";
      playBtn.setAttribute("aria-label", aria);
    }

    function updateVoiceButton() {
      voiceBtn.setAttribute("aria-pressed", voiceOn ? "true" : "false");
      voiceBtn.setAttribute("aria-label", voiceOn ? "Narración: activada. Pulsar para desactivar" : "Narración: desactivada. Pulsar para activar");
      voiceBtn.innerHTML = (voiceOn ? ICONS.voiceOn : ICONS.voiceOff) + "<span>Narración</span>";
      root.classList.toggle("capsule-muted", !voiceOn);
    }

    function tick(now) {
      if (!playing || destroyed) return;
      const dt = Math.min(0.25, Math.max(0, (now - lastTick) / 1000));
      lastTick = now;
      currentTime += dt;
      if (currentTime >= total) { finish(); return; }
      const loc = locate(currentTime);
      if (loc.index !== sceneIdx) {
        enterScene(loc.index, loc.offset, { startAudio: true, startCues: true });
      }
      if (!scrubActive) updateTransport();
      raf = requestAnimationFrame(tick);
    }

    function finish() {
      playing = false;
      ended = true;
      currentTime = total;
      if (raf) cancelAnimationFrame(raf); raf = null;
      stopAudioAll();
      clearStepTimers();
      updateTransport();
      updatePlayButton();
    }

    function play() {
      if (playing || destroyed) return;
      if (ended || currentTime >= total - 0.02) {
        currentTime = 0; ended = false; sceneIdx = -1;
      }
      if (Sound && Sound.ensure) { try { Sound.ensure(); } catch (e) {} }
      playing = true;
      const loc = locate(currentTime);
      if (sceneIdx !== loc.index) {
        enterScene(loc.index, loc.offset, { startAudio: true, startCues: true });
      } else {
        startNarration(cap.scenes[loc.index], loc.offset);
        startCues(cap.scenes[loc.index], loc.index, loc.offset);
        applySteps(cap.scenes[loc.index], loc.offset, true);
      }
      lastTick = performance.now();
      updatePlayButton();
      raf = requestAnimationFrame(tick);
    }

    function pause() {
      if (!playing) return;
      playing = false;
      if (raf) cancelAnimationFrame(raf); raf = null;
      clearCueTimers();
      clearStepTimers();
      stopNarration();
      if (Sound && Sound.stop) { try { Sound.stop(); } catch (e) {} }
      updateTransport();
      updatePlayButton();
    }

    function jumpTo(target) {
      target = Math.max(0, Math.min(total, Number(target) || 0));
      if (playing) pause();
      ended = false;
      currentTime = target;
      if (target >= total - 0.01) {
        currentTime = total; ended = true;
        const last = cap.scenes.length - 1;
        enterScene(last, cap.scenes[last].dur, {});
      } else {
        const loc = locate(target);
        enterScene(loc.index, loc.offset, {});
      }
      updateTransport();
      updatePlayButton();
    }

    function restart(autoplay) {
      if (playing) pause();
      clearCueTimers();
      clearStepTimers();
      stopNarration();
      if (Sound && Sound.stop) { try { Sound.stop(); } catch (e) {} }
      if (raf) cancelAnimationFrame(raf); raf = null;
      currentTime = 0; ended = false; sceneIdx = -1;
      enterScene(0, 0, {});
      updateTransport();
      updatePlayButton();
      if (autoplay) play();
    }

    playBtn.addEventListener("click", () => { if (playing) pause(); else play(); });
    replayBtn.addEventListener("click", () => restart(true));

    const firstInteractive = () => {
      if (window.Sound && window.Sound.ensure) { try { window.Sound.ensure(); } catch (e) {} }
    };
    root.addEventListener("pointerdown", firstInteractive, { once: true });
    root.addEventListener("keydown", firstInteractive, { once: true });

    seekEl.addEventListener("pointerdown", () => { resumeAfterScrub = playing; if (playing) pause(); });
    seekEl.addEventListener("input", () => {
      if (!scrubActive) {
        scrubActive = true;
        if (playing) { resumeAfterScrub = true; pause(); }
      }
      const v = Number(seekEl.value) || 0;
      const pct = total > 0 ? v / total * 100 : 0;
      seekEl.style.setProperty("--seek", pct.toFixed(2) + "%");
      timeEl.textContent = fmtTime(v) + " / " + fmtTime(total);
    });
    seekEl.addEventListener("change", () => {
      scrubActive = false;
      const v = Number(seekEl.value) || 0;
      const shouldResume = resumeAfterScrub;
      resumeAfterScrub = false;
      jumpTo(v);
      if (shouldResume && v < total - 0.02) play();
    });
    seekEl.addEventListener("pointerup", () => { /* el evento change cierra el scrub */ });

    voiceBtn.addEventListener("click", () => {
      voiceOn = !voiceOn;
      saveVoicePref(voiceOn);
      updateVoiceButton();
      if (!voiceOn) {
        stopNarration();
      } else if (playing) {
        const loc = locate(currentTime);
        startNarration(cap.scenes[loc.index], loc.offset);
      }
    });

    audioEl.addEventListener("error", () => { /* sin narración: quedan subtítulos y música */ });

    if (fullBtn && frameEl && frameEl.requestFullscreen) {
      const syncFull = () => {
        const on = document.fullscreenElement === frameEl;
        fullBtn.innerHTML = on ? ICONS.collapse : ICONS.full;
        const lbl = on ? "Salir de pantalla completa" : "Pantalla completa";
        fullBtn.setAttribute("aria-label", lbl); fullBtn.title = lbl;
      };
      fullBtn.addEventListener("click", () => {
        if (document.fullscreenElement === frameEl) {
          if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        } else {
          const p = frameEl.requestFullscreen();
          if (p && p.catch) p.catch(() => {});
        }
      });
      fsHandler = syncFull;
      document.addEventListener("fullscreenchange", fsHandler);
    }

    updateVoiceButton();
    enterScene(0, 0, {});
    updateTransport();
    updatePlayButton();

    return {
      destroy() {
        destroyed = true;
        playing = false;
        if (raf) cancelAnimationFrame(raf); raf = null;
        clearCueTimers();
        clearStepTimers();
        stopNarration();
        if (Sound && Sound.stop) { try { Sound.stop(); } catch (e) {} }
        if (fsHandler) document.removeEventListener("fullscreenchange", fsHandler);
        if (frameEl && document.fullscreenElement === frameEl && document.exitFullscreen) { try { document.exitFullscreen().catch(() => {}); } catch (e) {} }
        host.innerHTML = "";
      }
    };
  }

  function mountAll(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll(".capsule-host[data-capsule]").forEach(host => {
      if (host.dataset.capsuleMounted === "1") return;
      const cap = getCapsule(host.dataset.capsule);
      if (!cap) return;
      host.dataset.capsuleMounted = "1";
      try { mounted.add(mount(host, cap)); } catch (e) { host.dataset.capsuleMounted = ""; }
    });
  }

  function destroyAll() {
    mounted.forEach(ctrl => { try { ctrl.destroy(); } catch (e) {} });
    mounted.clear();
  }

  window.Capsules = { has, get, mountAll, destroyAll };
})();
