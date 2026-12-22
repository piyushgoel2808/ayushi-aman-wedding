/**
 * Ayushi & Aman — Digital Wedding Invitation
 * Clean, lightweight vanilla JS (no heavy dependencies) for 60fps mobile UX.
 */
(function () {
  "use strict";

  const CFG = window.INVITE_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORAGE_MUSIC_KEY = "aa-wedding-music";
  const STORAGE_THEME_KEY = "aa-wedding-theme";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // =========================================================================
  // 1. THEME (default from config.js; one-line switch: "wine" | "emerald")
  // =========================================================================
  const metaTheme = $("#metaThemeColor");
  const themeButtons = $$("[data-theme-option]");

  function applyTheme(theme, persist = false) {
    const valid = theme === "emerald" ? "emerald" : "wine";
    document.documentElement.setAttribute("data-theme", valid);
    if (metaTheme) {
      metaTheme.setAttribute("content", valid === "emerald" ? "#123026" : "#3b0a1d");
    }
    themeButtons.forEach((btn) => {
      const isMatch = btn.dataset.themeOption === valid;
      btn.setAttribute("aria-pressed", String(isMatch));
    });
    if (persist) {
      try { localStorage.setItem(STORAGE_THEME_KEY, valid); } catch (_) {}
    }
  }

  (function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_THEME_KEY); } catch (_) {}
    applyTheme(saved || CFG.theme || "wine", false);
    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.themeOption, true));
    });
  })();

  // =========================================================================
  // 2. TOAST NOTIFICATION
  // =========================================================================
  const toastEl = $("#toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  // =========================================================================
  // 3. MUSIC PLAYER (assets/music.mp3 first; serene Web Audio fallback)
  // =========================================================================
  const musicToggle = $("#musicToggle");
  let audioEl = null;
  let audioReady = false;
  let audioFailed = false;
  let isPlaying = false;

  // Web Audio gentle tanpura + sparse harmonic chimes fallback (zero copyright risk)
  let audioCtx = null;
  let masterGain = null;
  let ambientNodes = [];
  let chimeInterval = null;

  function getSavedMusicPref() {
    try { return localStorage.getItem(STORAGE_MUSIC_KEY); } catch (_) { return null; }
  }

  function saveMusicPref(state) {
    try { localStorage.setItem(STORAGE_MUSIC_KEY, state ? "on" : "off"); } catch (_) {}
  }

  function updateMusicUI() {
    if (!musicToggle) return;
    musicToggle.classList.toggle("is-playing", isPlaying);
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    musicToggle.setAttribute(
      "aria-label",
      isPlaying ? "Pause background music" : "Play background music"
    );
  }

  function startAmbientFallback() {
    if (!CFG.music || CFG.music.useAmbientFallback === false) return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!audioCtx) {
      audioCtx = new AudioCtx();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    // Soft drone inspired by Raag Yaman tanpura (Sa - Pa - Sa, low & warm)
    if (ambientNodes.length === 0) {
      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 390;
      filter.Q.value = 0.7;
      filter.connect(masterGain);

      const freqs = [146.83, 220.0, 293.66]; // D3, A3, D4
      freqs.forEach((hz, idx) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = idx === 1 ? "triangle" : "sine";
        osc.frequency.value = hz;
        osc.detune.value = idx === 2 ? 3 : -2;
        g.gain.value = idx === 0 ? 0.28 : 0.14;
        osc.connect(g);
        g.connect(filter);
        osc.start();
        ambientNodes.push(osc);
      });

      // Sparse soft bell-like Raag Yaman notes (D4, F#4, G#4/A4, B4, D5)
      const notes = [293.66, 369.99, 440.0, 493.88, 587.33];
      chimeInterval = window.setInterval(() => {
        if (!isPlaying || !audioCtx || audioCtx.state !== "running") return;
        const note = notes[Math.floor(Math.random() * notes.length)];
        const now = audioCtx.currentTime;
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = "sine";
        o.frequency.value = note;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.08, now + 0.18);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);
        o.connect(g);
        g.connect(masterGain);
        o.start(now);
        o.stop(now + 4.0);
      }, 3600);
    }

    const targetGain = 0.16;
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.45);
    return true;
  }

  function stopAmbientFallback() {
    if (!audioCtx || !masterGain) return;
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.22);
  }

  function initAudioFile() {
    if (audioEl || audioFailed || !CFG.music || !CFG.music.src) return;
    audioEl = new Audio(CFG.music.src);
    audioEl.loop = true;
    audioEl.preload = "none";
    audioEl.volume = typeof CFG.music.volume === "number" ? CFG.music.volume : 0.38;
    audioEl.addEventListener("canplaythrough", () => { audioReady = true; });
    audioEl.addEventListener("error", () => {
      audioFailed = true;
      audioEl = null;
      if (isPlaying) {
        startAmbientFallback();
      }
    });
  }

  async function playMusic(userTriggered = false) {
    initAudioFile();
    isPlaying = true;
    updateMusicUI();
    if (userTriggered) saveMusicPref(true);

    if (audioEl && !audioFailed) {
      try {
        await audioEl.play();
        stopAmbientFallback();
        return;
      } catch (_) {
        // Fallback if file missing or unavailable
        if (audioReady === false) {
          audioFailed = true;
          startAmbientFallback();
        }
      }
    } else {
      const ok = startAmbientFallback();
      if (!ok) {
        isPlaying = false;
        updateMusicUI();
      }
    }
  }

  function pauseMusic(userTriggered = false) {
    isPlaying = false;
    updateMusicUI();
    if (userTriggered) saveMusicPref(false);
    if (audioEl) audioEl.pause();
    stopAmbientFallback();
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", () => {
      if (isPlaying) {
        pauseMusic(true);
      } else {
        playMusic(true);
      }
    });
  }

  // Pause gently when tab goes hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isPlaying) {
      if (audioEl) audioEl.pause();
      stopAmbientFallback();
    } else if (!document.hidden && isPlaying) {
      if (audioEl && !audioFailed) {
        audioEl.play().catch(() => {});
      } else {
        startAmbientFallback();
      }
    }
  });

  // =========================================================================
  // 4. OPENING SEQUENCE — WAX SEAL CRACK + CURTAIN PART
  // =========================================================================
  const opening = $("#opening");
  const waxSealBtn = $("#waxSealBtn");
  const sealBurstCanvas = $("#sealBurstCanvas");
  let isOpened = false;

  function fireSealBurst() {
    if (prefersReducedMotion || !sealBurstCanvas) return;
    const ctx = sealBurstCanvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    sealBurstCanvas.width = Math.floor(w * dpr);
    sealBurstCanvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rect = waxSealBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const particles = Array.from({ length: 28 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.25;
      const speed = 1.6 + Math.random() * 3.4;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        r: 1.4 + Math.random() * 2.2,
        life: 1,
        decay: 0.016 + Math.random() * 0.014
      };
    });

    function tick() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.life -= p.decay;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.r > 2.6 ? "#f2e0b6" : "#d9b56c";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (alive) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }
    requestAnimationFrame(tick);
  }

  function openInvitation() {
    if (isOpened) return;
    isOpened = true;

    const savedMusic = getSavedMusicPref();
    if (musicToggle) musicToggle.hidden = false;

    // Start music only after explicit user tap (respects autoplay & saved mute choice)
    if (savedMusic !== "off") {
      playMusic(false);
    }

    if (prefersReducedMotion) {
      opening.classList.add("is-done");
      document.body.classList.remove("is-locked");
      document.body.classList.add("is-opened");
      return;
    }

    // Step A: Seal crack + subtle spark burst
    opening.classList.add("is-cracking");
    fireSealBurst();

    // Step B: Part velvet curtains smoothly
    window.setTimeout(() => {
      opening.classList.add("is-parting");
      document.body.classList.add("is-opened");
    }, 340);

    // Step C: Unlock scroll & remove overlay from hit-testing
    window.setTimeout(() => {
      opening.classList.add("is-done");
      document.body.classList.remove("is-locked");
    }, 1580);
  }

  if (waxSealBtn) {
    waxSealBtn.addEventListener("click", openInvitation);
  }

  // =========================================================================
  // 5. SPARSE AMBIENT GOLD DUST BACKGROUND (low-opacity, behind text)
  // =========================================================================
  (function initAmbientDust() {
    const canvas = $("#ambientCanvas");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const count = w < 600 ? 18 : 28;
    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 1.9,
      vy: 0.14 + Math.random() * 0.24,
      vx: (Math.random() - 0.5) * 0.16,
      alpha: 0.12 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2
    }));

    function draw() {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= m.vy;
        m.phase += 0.012;
        m.x += m.vx + Math.sin(m.phase) * 0.12;
        if (m.y < -12) {
          m.y = h + 12;
          m.x = Math.random() * w;
        }
        if (m.x < -12) m.x = w + 12;
        if (m.x > w + 12) m.x = -12;

        ctx.globalAlpha = m.alpha * (0.65 + 0.35 * Math.sin(m.phase * 1.4));
        ctx.fillStyle = "#edd7a7";
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });
  })();

  // =========================================================================
  // 6. SCROLL REVEAL OBSERVER
  // =========================================================================
  const revealItems = $$(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    revealItems.forEach((el) => revealObs.observe(el));
  }

  // =========================================================================
  // 7. SCROLL PROGRESS LINE + TIMELINE FILL + AUTO-HIDING DOCK
  // =========================================================================
  const progressBar = $("#scrollProgressBar");
  const timeline = $("#programmeTimeline");
  const timelineFill = $("#timelineFill");
  const glassDock = $("#glassDock");
  let lastScrollY = window.scrollY;
  let scrollRaf = false;

  function onScrollFrame() {
    scrollRaf = false;
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    // Draw vertical timeline gold connecting line on scroll
    if (timeline && timelineFill) {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.78;
      const total = rect.height + vh * 0.2;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / total));
      timelineFill.style.transform = `scaleY(${progress.toFixed(4)})`;
    }

    // Auto-hide dock on scroll down, reveal on scroll up
    if (glassDock) {
      const delta = scrollY - lastScrollY;
      if (scrollY < 100 || delta < -6) {
        glassDock.classList.remove("is-hidden");
      } else if (delta > 10) {
        glassDock.classList.add("is-hidden");
      }
    }
    lastScrollY = scrollY;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollRaf) {
        scrollRaf = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );
  onScrollFrame();

  // Active section highlight in dock
  const dockLinks = $$(".glass-dock__link");
  const sectionIds = dockLinks.map((l) => l.dataset.section).filter(Boolean);
  const trackedSections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            dockLinks.forEach((link) => {
              const active = link.dataset.section === id;
              link.classList.toggle("is-active", active);
              if (active) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: 0.01 }
    );
    trackedSections.forEach((sec) => navObs.observe(sec));
  }

  // =========================================================================
  // 8. SWIPE-TO-REVEAL DATE (Pointer events + Tap & Keyboard fallback)
  // =========================================================================
  const swipeTrack = $("#swipeTrack");
  const swipeVeil = $("#swipeVeil");
  const swipeHandle = $("#swipeHandle");
  const swipeHint = $("#swipeHint");

  if (swipeTrack && swipeVeil && swipeHandle) {
    let dragging = false;
    let startX = 0;
    let currentProgress = 0;
    let maxTravel = 1;
    let revealed = false;

    function measure() {
      maxTravel = Math.max(1, swipeTrack.clientWidth - swipeHandle.offsetWidth - 14);
    }

    function setProgress(p) {
      currentProgress = Math.min(1, Math.max(0, p));
      const tx = currentProgress * maxTravel;
      swipeHandle.style.transform = `translate3d(${tx}px, 0, 0)`;
      swipeVeil.style.transform = `translate3d(${tx}px, 0, 0)`;
      swipeTrack.setAttribute("aria-valuenow", String(Math.round(currentProgress * 100)));
    }

    function revealDate() {
      if (revealed) return;
      revealed = true;
      measure();
      swipeTrack.classList.add("is-animating");
      setProgress(1);
      swipeTrack.classList.add("is-revealed");
      swipeTrack.setAttribute(
        "aria-valuetext",
        "Revealed: Wednesday, 27th January 2027"
      );
      if (swipeHint) {
        swipeHint.textContent = "We look forward to celebrating with you";
      }
    }

    function resetTrack() {
      swipeTrack.classList.add("is-animating");
      setProgress(0);
    }

    swipeTrack.addEventListener("pointerdown", (e) => {
      if (revealed) return;
      measure();
      dragging = true;
      startX = e.clientX - currentProgress * maxTravel;
      swipeTrack.classList.remove("is-animating");
      try { swipeTrack.setPointerCapture(e.pointerId); } catch (_) {}
    });

    swipeTrack.addEventListener("pointermove", (e) => {
      if (!dragging || revealed) return;
      const deltaX = e.clientX - startX;
      setProgress(deltaX / maxTravel);
    });

    function endDrag(e) {
      if (!dragging || revealed) return;
      dragging = false;
      try { swipeTrack.releasePointerCapture(e.pointerId); } catch (_) {}
      // Quick tap (< 8px drag) on handle or track also reveals for effortless accessibility
      const movedDistance = Math.abs(e.clientX - startX);
      if (currentProgress >= 0.58 || movedDistance < 10) {
        revealDate();
      } else {
        resetTrack();
      }
    }

    swipeTrack.addEventListener("pointerup", endDrag);
    swipeTrack.addEventListener("pointercancel", () => {
      if (!dragging || revealed) return;
      dragging = false;
      if (currentProgress >= 0.58) {
        revealDate();
      } else {
        resetTrack();
      }
    });

    // Keyboard support: Enter / Space reveals instantly, Right Arrow steps
    swipeTrack.addEventListener("keydown", (e) => {
      if (revealed) return;
      measure();
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        revealDate();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = Math.min(1, currentProgress + 0.25);
        setProgress(next);
        if (next >= 0.95) revealDate();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setProgress(currentProgress - 0.25);
      }
    });

    window.addEventListener("resize", () => {
      if (!revealed) {
        measure();
        setProgress(currentProgress);
      }
    }, { passive: true });
  }

  // =========================================================================
  // 9. LIVE COUNTDOWN (27 Jan 2027, 8:00 PM IST)
  // =========================================================================
  const cdDays = $("#cdDays");
  const cdHours = $("#cdHours");
  const cdMinutes = $("#cdMinutes");
  const cdSeconds = $("#cdSeconds");
  const countdownCaption = $("#countdownCaption");
  const targetMs = new Date(CFG.eventStartISO || "2027-01-27T20:00:00+05:30").getTime();

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (cdDays) cdDays.textContent = "00";
      if (cdHours) cdHours.textContent = "00";
      if (cdMinutes) cdMinutes.textContent = "00";
      if (cdSeconds) cdSeconds.textContent = "00";
      if (countdownCaption) {
        countdownCaption.textContent = "Celebrating Ayushi & Aman together";
      }
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    if (cdDays) cdDays.textContent = String(days).padStart(2, "0");
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(mins);
    if (cdSeconds) cdSeconds.textContent = pad(secs);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // =========================================================================
  // 10. ADD TO CALENDAR (Google Calendar + RFC 5545 .ics download)
  // =========================================================================
  const calendarBtn = $("#calendarBtn");
  const calendarMenu = $("#calendarMenu");
  const googleCalLink = $("#googleCalendarLink");
  const downloadIcsBtn = $("#downloadIcsBtn");

  function toICSDateUTC(iso) {
    const d = new Date(iso);
    return (
      d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) +
      pad(d.getUTCDate()) +
      "T" +
      pad(d.getUTCHours()) +
      pad(d.getUTCMinutes()) +
      pad(d.getUTCSeconds()) +
      "Z"
    );
  }

  const calTitle = (CFG.calendar && CFG.calendar.title) || "Wedding of Ayushi & Aman";
  const calDetails = (CFG.calendar && CFG.calendar.details) || "Ayushi & Aman Wedding";
  const calLocation = (CFG.venue && CFG.venue.fullText) || "Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085";
  const calStartUTC = toICSDateUTC(CFG.eventStartISO || "2027-01-27T20:00:00+05:30");
  const calEndUTC = toICSDateUTC(CFG.eventEndISO || "2027-01-28T05:30:00+05:30");

  if (googleCalLink) {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: calTitle,
      dates: `${calStartUTC}/${calEndUTC}`,
      ctz: "Asia/Kolkata",
      location: calLocation,
      details: calDetails
    });
    googleCalLink.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function downloadICS() {
    const escapeICS = (s) =>
      String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Ayushi and Aman//Wedding Invitation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:ayushi-aman-wedding-${calStartUTC}@invite`,
      `DTSTAMP:${toICSDateUTC(new Date().toISOString())}`,
      `DTSTART:${calStartUTC}`,
      `DTEND:${calEndUTC}`,
      `SUMMARY:${escapeICS(calTitle)}`,
      `LOCATION:${escapeICS(calLocation)}`,
      `DESCRIPTION:${escapeICS(calDetails)}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ayushi-aman-wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Calendar invite downloaded");
  }

  if (calendarBtn && calendarMenu) {
    function setMenuOpen(open) {
      calendarBtn.setAttribute("aria-expanded", String(open));
      calendarMenu.hidden = !open;
    }

    calendarBtn.addEventListener("click", () => {
      setMenuOpen(calendarMenu.hidden);
    });

    if (downloadIcsBtn) {
      downloadIcsBtn.addEventListener("click", () => {
        downloadICS();
        setMenuOpen(false);
      });
    }

    document.addEventListener("click", (e) => {
      if (!calendarMenu.hidden && !calendarMenu.contains(e.target) && !calendarBtn.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !calendarMenu.hidden) {
        setMenuOpen(false);
        calendarBtn.focus();
      }
    });
  }

  // =========================================================================
  // 11. COPY ADDRESS
  // =========================================================================
  const copyAddressBtn = $("#copyAddressBtn");
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener("click", async () => {
      const address = (CFG.venue && CFG.venue.fullText) ||
        "Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085";
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(address);
        } else {
          const ta = document.createElement("textarea");
          ta.value = address;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        showToast("Address copied to clipboard");
      } catch (_) {
        showToast("Please copy the address manually");
      }
    });
  }

  // =========================================================================
  // 12. WISHES & BLESSINGS FORM (Name optional + Message only)
  // =========================================================================
  const wishesForm = $("#wishesForm");
  const wishName = $("#wishName");
  const wishMessage = $("#wishMessage");
  const wishError = $("#wishError");
  const wishesThanks = $("#wishesThanks");
  const wishesThanksText = $("#wishesThanksText");
  const wishesReopenLink = $("#wishesReopenLink");
  const wishesAgainBtn = $("#wishesAgainBtn");
  const wishSubmitLabel = $("#wishSubmitLabel");
  const wishesNote = $("#wishesNote");

  const wishesCfg = CFG.wishes || {};
  const isWeb3Forms =
    wishesCfg.mode === "web3forms" && Boolean(wishesCfg.web3formsAccessKey);

  if (isWeb3Forms) {
    if (wishSubmitLabel) wishSubmitLabel.textContent = "Send Wishes & Blessings";
    if (wishesNote) {
      wishesNote.textContent = "Your message is sent privately to the family by email via Web3Forms.";
    }
  }

  if (wishMessage && wishError) {
    wishMessage.addEventListener("input", () => {
      if (!wishError.hidden && wishMessage.value.trim().length > 0) {
        wishError.hidden = true;
      }
    });
  }

  if (wishesForm) {
    wishesForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (wishName && wishName.value.trim()) || "";
      const message = (wishMessage && wishMessage.value.trim()) || "";

      if (!message) {
        if (wishError) {
          wishError.textContent = "Please write a short blessing or message before sending.";
          wishError.hidden = false;
        }
        if (wishMessage) wishMessage.focus();
        return;
      }

      if (wishError) wishError.hidden = true;

      if (isWeb3Forms) {
        const submitBtn = $("#wishSubmitBtn");
        if (submitBtn) submitBtn.disabled = true;
        try {
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: wishesCfg.web3formsAccessKey,
              subject: `Wedding Wishes for Ayushi & Aman${name ? ` from ${name}` : ""}`,
              from_name: name || "Wedding Guest",
              message
            })
          });
          if (!res.ok) throw new Error("Network response was not ok");
          if (wishesReopenLink) wishesReopenLink.hidden = true;
          if (wishesThanksText) {
            wishesThanksText.textContent =
              "Your warm wishes have been shared with Ayushi & Aman’s family.";
          }
          wishesForm.hidden = true;
          if (wishesThanks) wishesThanks.hidden = false;
        } catch (_) {
          if (wishError) {
            wishError.textContent = "Could not send right now. Please try again shortly.";
            wishError.hidden = false;
          }
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      // Default reliable option: prefilled WhatsApp message to Amit Garg
      const waNumber = wishesCfg.whatsappNumber || "919899196991";
      const lines = [
        "Wishes & Blessings for Ayushi & Aman",
        "",
        message,
        name ? `\n— ${name}` : ""
      ].filter(Boolean).join("\n");
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines)}`;

      if (wishesReopenLink) {
        wishesReopenLink.href = waUrl;
        wishesReopenLink.hidden = false;
      }
      if (wishesThanksText) {
        wishesThanksText.textContent =
          "Your warm wishes for Ayushi & Aman are ready to send on WhatsApp to " +
          (wishesCfg.recipientName || "Amit Garg") + ".";
      }

      wishesForm.hidden = true;
      if (wishesThanks) wishesThanks.hidden = false;

      // Open WhatsApp in a new tab/app window
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  if (wishesAgainBtn && wishesForm && wishesThanks) {
    wishesAgainBtn.addEventListener("click", () => {
      wishesForm.reset();
      wishesThanks.hidden = true;
      wishesForm.hidden = false;
      if (wishMessage) wishMessage.focus();
    });
  }

  // =========================================================================
  // 13. BACK TO TOP
  // =========================================================================
  const backToTopBtn = $("#backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();
