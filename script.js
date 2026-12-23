/**
 * Ayushi & Aman — Wedding Invitation (streamlined, zero duplication)
 * Flow: 3D Doors + Seal -> Parting Silk Curtains -> Personalized Couple Video
 *       -> Blessing Hero -> Families -> Auto-Reveal Date & Countdown
 *       -> Diya Timeline -> Venue -> Call-Only Contact -> Closing
 */
(function () {
  "use strict";

  const CFG = window.INVITE_CONFIG || {};
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const card = $("#card");
  const cover = $("#cover");
  const seal = $("#seal");
  const muteBtn = $("#mute");
  const revealSec = $("#reveal");
  const coupleVideo = $("#coupleVideo");
  const coupleVideo2 = $("#coupleVideo2");
  const vidDots = $$(".vid-dot");
  const closingVideo = $("#closingVideo");
  const keepsakeEl = $("#keepsake");
  const keepsakeReplay = $("#keepsakeReplay");
  const bgMusic = $("#bgMusic");
  const dock = $("#dock");
  const progressBar = $("#progressBar");

  // ------------------------------------------------------------------
  // 1. STATIC THEME LOCK (deep wine & antique gold)
  // ------------------------------------------------------------------
  document.documentElement.setAttribute("data-theme", "rani");

  // ------------------------------------------------------------------
  // 2. SCALLOP DIVIDERS & DIYA LAMPS
  // ------------------------------------------------------------------
  (function buildScallops() {
    let p = "M0 0H400V8";
    const n = 20;
    const w = 400 / n;
    for (let i = n; i > 0; i--) {
      const x = i * w;
      p += `Q${x - w / 2} 24 ${x - w} 8`;
    }
    p += "Z";
    $$(".scallop").forEach((s) => { s.innerHTML = `<path d="${p}"/>`; });
  })();

  const DIYA =
    '<svg class="diya" viewBox="0 0 56 56" aria-hidden="true">' +
    '<circle class="gl" cx="28" cy="24" r="24" fill="url(#dglow)"/>' +
    '<path class="fl" d="M28 10c3.6 6 7.2 11 7.2 15.8a7.2 7.2 0 0 1-14.4 0C20.8 21 24.4 16 28 10z" fill="url(#dflame)"/>' +
    '<path d="M7 33h42c-2 10-10.5 15-21 15S9 43 7 33z" fill="#c4612f"/>' +
    '<ellipse cx="28" cy="33" rx="21" ry="3.4" fill="#7c3416"/>' +
    '<path d="M13 39.5c4.4 3.2 9.6 4.4 15 4.4s10.6-1.2 15-4.4" stroke="#f2c38b" stroke-width="1.4" fill="none" opacity=".75"/>' +
    "</svg>";

  $$("#tl li").forEach((li) => li.insertAdjacentHTML("afterbegin", DIYA));

  // ------------------------------------------------------------------
  // 3. TOAST
  // ------------------------------------------------------------------
  const toastEl = $("#toast");
  let toastT = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("on"), 2200);
  }

  // ------------------------------------------------------------------
  // 4. SPARKS & PETALS CANVAS (bursts on seal open & date auto-reveal)
  // ------------------------------------------------------------------
  const pc = $("#petals");
  const px = pc.getContext("2d");
  const PCOL = ["#f28c28", "#f6b21a", "#ffcf3f", "#e8590c", "#d6336c", "#f3c3d4", "#e9c46a"];
  let P = [];
  let raf = 0;

  function sizePetals() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const app = $("#app");
    pc.width = Math.floor(app.clientWidth * dpr);
    pc.height = Math.floor(app.clientHeight * dpr);
    px.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  sizePetals();
  window.addEventListener("resize", sizePetals, { passive: true });

  function sparks(x, y, n = 90) {
    if (RM) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283;
      const sp = 2 + Math.random() * 9.5;
      P.push({
        k: 1, x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.5,
        life: 0,
        ttl: 44 + Math.random() * 52,
        s: 1.5 + Math.random() * 3,
        c: Math.random() < 0.65 ? "255,206,110" : "255,247,220"
      });
    }
    P = P.slice(-300);
    if (!raf) raf = requestAnimationFrame(tickPetals);
  }

  function burst(x, y, n = 44) {
    if (RM) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283;
      const sp = 1.8 + Math.random() * 5.2;
      P.push({
        k: 0, x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 2.6,
        r: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.16,
        s: 4 + Math.random() * 4.5,
        c: PCOL[Math.floor(Math.random() * PCOL.length)],
        life: 0,
        ttl: 90 + Math.random() * 50
      });
    }
    P = P.slice(-240);
    if (!raf) raf = requestAnimationFrame(tickPetals);
  }

  function tickPetals() {
    const app = $("#app");
    const W = app.clientWidth;
    const H = app.clientHeight;
    px.clearRect(0, 0, W, H);
    const next = [];
    for (const p of P) {
      p.life++;
      if (p.life >= p.ttl) continue;
      p.x += p.vx;
      p.y += p.vy;
      const a = Math.max(0, 1 - p.life / p.ttl);
      if (p.k === 1) {
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + 0.08;
        px.fillStyle = `rgba(${p.c},${a.toFixed(3)})`;
        px.beginPath();
        px.arc(p.x, p.y, p.s * (0.4 + 0.6 * a), 0, Math.PI * 2);
        px.fill();
      } else {
        p.vy += 0.085;
        p.vx *= 0.99;
        p.r += p.vr;
        px.save();
        px.globalAlpha = a;
        px.translate(p.x, p.y);
        px.rotate(p.r);
        px.fillStyle = p.c;
        px.beginPath();
        px.ellipse(0, 0, p.s, p.s * 0.56, 0, 0, Math.PI * 2);
        px.fill();
        px.restore();
      }
      next.push(p);
    }
    P = next;
    if (P.length) {
      raf = requestAnimationFrame(tickPetals);
    } else {
      raf = 0;
      px.clearRect(0, 0, W, H);
    }
  }

  // ------------------------------------------------------------------
  // 5. BACKGROUND SONG MUTE TOGGLE (videos stay muted to avoid clash)
  // ------------------------------------------------------------------
  if (bgMusic) bgMusic.volume = 0.55;
  const heroVideos = [coupleVideo, coupleVideo2].filter(Boolean);
  heroVideos.forEach((v) => { v.muted = true; });
  if (closingVideo) closingVideo.muted = true;

  let activeVidIdx = 0;
  let heroInView = true;
  let heroV2Loaded = false;

  function ensureHeroV2Loaded() {
    if (heroV2Loaded || !coupleVideo2) return;
    heroV2Loaded = true;
    const ds = coupleVideo2.getAttribute("data-src");
    if (ds && !coupleVideo2.src) {
      coupleVideo2.src = ds;
      coupleVideo2.load();
    }
  }

  function showHeroVideo(idx) {
    if (!heroVideos.length) return;
    const nextIdx = (idx + heroVideos.length) % heroVideos.length;
    if (nextIdx === 1) ensureHeroV2Loaded();
    activeVidIdx = nextIdx;
    heroVideos.forEach((v, i) => {
      const isActive = i === nextIdx;
      v.classList.toggle("active", isActive);
      if (isActive) {
        v.muted = true;
        v.currentTime = 0;
        if (opened && heroInView && !document.hidden && !RM) {
          v.play().catch(() => {});
        }
      } else {
        setTimeout(() => {
          if (activeVidIdx !== i) v.pause();
        }, 1000);
      }
    });
    vidDots.forEach((d, i) => {
      const isActive = i === nextIdx;
      d.classList.toggle("active", isActive);
      d.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  heroVideos.forEach((v, i) => {
    v.addEventListener("ended", () => {
      if (i === activeVidIdx && opened && heroInView && !RM) {
        showHeroVideo(i + 1);
      }
    });
  });

  vidDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.idx);
      if (!Number.isNaN(idx)) showHeroVideo(idx);
    });
  });

  let muted = false;
  function setMute(m) {
    muted = m;
    if (bgMusic) bgMusic.muted = m;
    muteBtn.setAttribute("aria-label", m ? "Unmute sound" : "Mute sound");
    muteBtn.innerHTML = m
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  }

  function startMusic() {
    if (!bgMusic || muted) return;
    bgMusic.muted = false;
    const p = bgMusic.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        setMute(true);
      });
    }
  }

  muteBtn.addEventListener("click", () => {
    setMute(!muted);
    if (!muted && bgMusic && bgMusic.paused) {
      startMusic();
    }
  });

  // Pause audio & videos when tab is hidden
  document.addEventListener("visibilitychange", () => {
    if (!opened) return;
    if (document.hidden) {
      if (bgMusic) bgMusic.pause();
      heroVideos.forEach((v) => v.pause());
      if (closingVideo) closingVideo.pause();
    } else {
      if (bgMusic && !muted) bgMusic.play().catch(() => {});
      const cur = heroVideos[activeVidIdx];
      if (cur && heroInView && !RM) cur.play().catch(() => {});
    }
  });

  // Pause hero video rotation when scrolled out of view (battery + smoothness)
  if ("IntersectionObserver" in window && revealSec) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        heroInView = entries.some((e) => e.isIntersecting);
        const cur = heroVideos[activeVidIdx];
        if (!opened || !cur || RM) return;
        if (heroInView && !document.hidden) {
          cur.play().catch(() => {});
        } else {
          heroVideos.forEach((v) => v.pause());
        }
      },
      { root: card, threshold: 0.2 }
    );
    heroObs.observe(revealSec);
  }

  // Lazy-load & play Closing heirloom keepsake video ONCE when scrolled into view
  let closingLoaded = false;
  let closingPlayed = false;

  function loadAndPlayClosing(forceReplay = false) {
    if (!closingVideo || RM) return;
    if (!closingLoaded) {
      closingLoaded = true;
      const ds = closingVideo.getAttribute("data-src");
      if (ds && !closingVideo.src) {
        closingVideo.src = ds;
        closingVideo.load();
      }
    }
    if (closingPlayed && !forceReplay) return;
    closingPlayed = true;
    closingVideo.muted = true;
    closingVideo.currentTime = 0;
    if (keepsakeReplay) keepsakeReplay.hidden = true;
    closingVideo.play().catch(() => {
      if (keepsakeReplay) keepsakeReplay.hidden = false;
    });
  }

  if (closingVideo) {
    closingVideo.addEventListener("ended", () => {
      if (keepsakeReplay) keepsakeReplay.hidden = false;
    });
  }

  if (keepsakeReplay) {
    keepsakeReplay.addEventListener("click", () => loadAndPlayClosing(true));
  }

  if ("IntersectionObserver" in window && keepsakeEl && closingVideo && !RM) {
    const closeObs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadAndPlayClosing(false);
          closeObs.disconnect();
        }
      },
      { root: card, threshold: 0.35 }
    );
    closeObs.observe(keepsakeEl);
  }

  // ------------------------------------------------------------------
  // 6. OPENING: SEAL -> 3D DOORS -> PARTING SILK CURTAINS -> VIDEO
  // ------------------------------------------------------------------
  let opened = false;

  function startCoupleReveal() {
    dock.hidden = false;
    muteBtn.hidden = false;

    if (RM) {
      revealSec.classList.add("rm", "open", "on");
      return;
    }

    revealSec.classList.add("on");
    // Play rotating hero film starting with couple-reveal.mp4, silently prefetch v2 after 1.5s
    showHeroVideo(0);
    setTimeout(ensureHeroV2Loaded, 1500);

    // Smoothly part the silk curtains once the outer doors have swung wide
    setTimeout(() => {
      revealSec.classList.add("open");
    }, 360);
  }

  seal.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    startMusic();
    const appRect = $("#app").getBoundingClientRect();
    const sRect = seal.getBoundingClientRect();
    sparks(
      sRect.left - appRect.left + sRect.width / 2,
      sRect.top - appRect.top + sRect.height / 2,
      96
    );

    cover.classList.add("break");
    setTimeout(() => {
      cover.classList.add("open");
      startCoupleReveal();
    }, 260);
    setTimeout(() => {
      cover.hidden = true;
    }, 2150);
  });

  // ------------------------------------------------------------------
  // 7. AUTO-REVEAL DATE CARD & COUNTDOWN (no manual scratching)
  // ------------------------------------------------------------------
  const dateCard = $("#dateCard");
  const countBox = $("#count");
  let dateRevealed = false;

  function autoRevealDate() {
    if (dateRevealed) return;
    dateRevealed = true;
    dateCard.classList.add("revealed");
    countBox.classList.add("on");
    const appRect = $("#app").getBoundingClientRect();
    const dRect = dateCard.getBoundingClientRect();
    if (dRect.width > 0 && dRect.bottom > appRect.top && dRect.top < appRect.bottom) {
      burst(
        dRect.left - appRect.left + dRect.width / 2,
        dRect.top - appRect.top + dRect.height / 2,
        42
      );
    }
  }

  if (RM || !("IntersectionObserver" in window)) {
    autoRevealDate();
  } else {
    const dateObs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          dateObs.disconnect();
          setTimeout(autoRevealDate, 220);
        }
      },
      { root: card, threshold: 0.35 }
    );
    dateObs.observe(dateCard);
  }

  // ------------------------------------------------------------------
  // 8. LIVE COUNTDOWN (27 Jan 2027, 8:30 PM IST)
  // ------------------------------------------------------------------
  const targetMs = new Date(CFG.eventStartISO || "2027-01-27T20:30:00+05:30").getTime();
  const cD = $("#cD");
  const cH = $("#cH");
  const cM = $("#cM");
  const cS = $("#cS");
  const countCap = $("#countCap");
  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  function tickCountdown() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      cD.textContent = "00"; cH.textContent = "00"; cM.textContent = "00"; cS.textContent = "00";
      if (countCap) countCap.textContent = "Celebrating Ayushi & Aman together";
      return;
    }
    const sec = Math.floor(diff / 1000);
    cD.textContent = pad(Math.floor(sec / 86400));
    cH.textContent = pad(Math.floor((sec % 86400) / 3600));
    cM.textContent = pad(Math.floor((sec % 3600) / 60));
    cS.textContent = pad(sec % 60);
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  // ------------------------------------------------------------------
  // 9. GOOGLE CALENDAR + .ICS DOWNLOAD
  // ------------------------------------------------------------------
  function toICSDateUTC(iso) {
    const d = new Date(iso);
    return (
      d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
      "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z"
    );
  }
  const calTitle = (CFG.calendar && CFG.calendar.title) || "Wedding of Ayushi & Aman";
  const calDetails = (CFG.calendar && CFG.calendar.details) || "Ayushi & Aman Wedding";
  const calLoc = (CFG.venue && CFG.venue.fullText) ||
    "Seven Seas Banquet & Lawn, B-28, Lawrence Road Industrial Area, Near Britannia Chowk, New Delhi – 110035";
  const sUTC = toICSDateUTC(CFG.eventStartISO || "2027-01-27T20:30:00+05:30");
  const eUTC = toICSDateUTC(CFG.eventEndISO || "2027-01-28T05:30:00+05:30");

  const vCal = $("#vCal");
  if (vCal) {
    const qp = new URLSearchParams({
      action: "TEMPLATE",
      text: calTitle,
      dates: `${sUTC}/${eUTC}`,
      ctz: "Asia/Kolkata",
      location: calLoc,
      details: calDetails
    });
    vCal.href = `https://calendar.google.com/calendar/render?${qp.toString()}`;
  }

  $("#icsBtn").addEventListener("click", () => {
    const esc = (s) =>
      String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0",
      "PRODID:-//Ayushi and Aman//Wedding Invitation//EN",
      "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:ayushi-aman-wedding-${sUTC}@invite`,
      `DTSTAMP:${toICSDateUTC(new Date().toISOString())}`,
      `DTSTART:${sUTC}`, `DTEND:${eUTC}`,
      `SUMMARY:${esc(calTitle)}`,
      `LOCATION:${esc(calLoc)}`,
      `DESCRIPTION:${esc(calDetails)}`,
      "STATUS:CONFIRMED",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ayushi-aman-wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Calendar invite downloaded");
  });

  // ------------------------------------------------------------------
  // 10. COPY ADDRESS
  // ------------------------------------------------------------------
  $("#copyAddrBtn").addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(calLoc);
      } else {
        const ta = document.createElement("textarea");
        ta.value = calLoc;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      toast("Address copied");
    } catch (_) {
      toast("Please copy manually");
    }
  });

  // ------------------------------------------------------------------
  // 10b. VENUE PHOTO AUTO-FLIPPING GALLERY
  // ------------------------------------------------------------------
  const venueSlider = $("#venueSlider");
  const venueSlides = $$(".v-slide", venueSlider || document);
  const venueDots = $$(".venue-dot", venueSlider || document);
  const venueCap = $("#venueCap");
  const venueLabels = ["Lawn & Pavilion", "Main Entrance"];
  let venueIdx = 0;
  let venueInView = false;
  let venueTimer = null;

  function showVenueSlide(idx) {
    if (!venueSlides.length) return;
    venueIdx = (idx + venueSlides.length) % venueSlides.length;
    venueSlides.forEach((img, i) => img.classList.toggle("active", i === venueIdx));
    venueDots.forEach((dot, i) => {
      const on = i === venueIdx;
      dot.classList.toggle("active", on);
      dot.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (venueCap && venueLabels[venueIdx]) {
      venueCap.textContent = venueLabels[venueIdx];
    }
  }

  function startVenueTimer() {
    if (RM || venueSlides.length < 2 || venueTimer) return;
    venueTimer = setInterval(() => {
      if (venueInView && !document.hidden) {
        showVenueSlide(venueIdx + 1);
      }
    }, 4500);
  }

  function stopVenueTimer() {
    if (venueTimer) {
      clearInterval(venueTimer);
      venueTimer = null;
    }
  }

  venueDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.idx);
      if (!Number.isNaN(idx)) {
        showVenueSlide(idx);
        stopVenueTimer();
        startVenueTimer();
      }
    });
  });

  if (venueSlider && venueSlides.length > 1 && "IntersectionObserver" in window) {
    const vObs = new IntersectionObserver(
      (entries) => {
        venueInView = entries.some((e) => e.isIntersecting);
        if (venueInView) startVenueTimer();
        else stopVenueTimer();
      },
      { root: card, threshold: 0.25 }
    );
    vObs.observe(venueSlider);
  }

  // ------------------------------------------------------------------
  // 11. SCROLL REVEAL, DIYA LIGHTING, PROGRESS BAR & AUTO-HIDING DOCK
  // ------------------------------------------------------------------
  const rvs = $$(".rv");
  if (RM || !("IntersectionObserver" in window)) {
    rvs.forEach((el) => el.classList.add("in"));
  } else {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            obs.unobserve(en.target);
          }
        });
      },
      { root: card, threshold: 0.12 }
    );
    rvs.forEach((el) => obs.observe(el));
  }

  const tlItems = $$("#tl li");
  const tlFill = $("#tlFill");
  const tlw = $(".tlw");
  const dockLinks = $$(".dock a");
  const sections = dockLinks.map((a) => $("#" + a.dataset.sec)).filter(Boolean);
  let lastY = 0;

  function onCardScroll() {
    const y = card.scrollTop;
    const maxY = Math.max(1, card.scrollHeight - card.clientHeight);
    progressBar.style.transform = `scaleX(${Math.min(1, y / maxY).toFixed(4)})`;

    if (tlw && tlFill) {
      const cRect = card.getBoundingClientRect();
      const tRect = tlw.getBoundingClientRect();
      const lineMid = cRect.top + cRect.height * 0.72;
      const pct = Math.max(0, Math.min(1, (lineMid - tRect.top) / Math.max(1, tRect.height)));
      tlFill.style.height = (pct * 100).toFixed(1) + "%";
      tlItems.forEach((li) => {
        const lr = li.getBoundingClientRect();
        li.classList.toggle("lit", lr.top < lineMid + 10);
      });
    }

    const dy = y - lastY;
    if (y < 80 || dy < -6) {
      dock.classList.remove("hide");
    } else if (dy > 10) {
      dock.classList.add("hide");
    }
    lastY = y;

    let activeId = "home";
    const cTop = card.getBoundingClientRect().top + card.clientHeight * 0.35;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= cTop) activeId = sec.id;
    }
    dockLinks.forEach((a) => a.classList.toggle("on", a.dataset.sec === activeId));
  }

  card.addEventListener("scroll", onCardScroll, { passive: true });
  onCardScroll();

  $("#backTopBtn").addEventListener("click", () => {
    card.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
  });
})();
