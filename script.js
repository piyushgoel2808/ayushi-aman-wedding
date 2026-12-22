/**
 * Ayushi & Aman — Wedding Invitation (exact reference experience)
 * Doors -> Gold Seal Spark Burst -> Film -> Curtain Reveal -> Looping Couple
 * -> Hero -> Families -> Scratch Date & Countdown -> Diya Timeline
 * -> Venue -> Wishes (WhatsApp) -> Contact -> Closing + Rani/Panna/Ivory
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
  const film = $("#film");
  const filmv = $("#filmv");
  const cap1 = $("#cap1");
  const cap2 = $("#cap2");
  const skipBtn = $("#skip");
  const unmuteBtn = $("#unmute");
  const nextBtn = $("#next");
  const muteBtn = $("#mute");
  const revealSec = $("#reveal");
  const rvA = $("#rvA");
  const rvB = $("#rvB");
  const dock = $("#dock");
  const progressBar = $("#progressBar");

  // ------------------------------------------------------------------
  // 1. THEME SWITCH (rani | emerald | ivory)
  // ------------------------------------------------------------------
  const THEME_COLORS = { rani: "#3b0a1d", emerald: "#0b2e22", ivory: "#3b0b17" };
  const themeBtns = $$("[data-theme-set]");
  const metaTheme = $("#metaThemeColor");

  function setTheme(name, save = false) {
    const t = ["rani", "emerald", "ivory"].includes(name) ? name : "rani";
    document.documentElement.setAttribute("data-theme", t);
    if (metaTheme) metaTheme.setAttribute("content", THEME_COLORS[t]);
    themeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeSet === t)));
    if (save) {
      try { localStorage.setItem("aa-theme", t); } catch (_) {}
    }
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem("aa-theme"); } catch (_) {}
  setTheme(savedTheme || CFG.theme || "rani", false);
  themeBtns.forEach((b) => b.addEventListener("click", () => setTheme(b.dataset.themeSet, true)));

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
    toastT = setTimeout(() => toastEl.classList.remove("on"), 2300);
  }

  // ------------------------------------------------------------------
  // 4. SPARKS & PETALS CANVAS (bursts on seal open & scratch reveal)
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

  function petal(x, y, vx, vy) {
    return {
      k: 0,
      x,
      y,
      vx,
      vy,
      r: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.16,
      s: 4 + Math.random() * 4.5,
      c: PCOL[Math.floor(Math.random() * PCOL.length)],
      life: 0,
      ttl: 95 + Math.random() * 60
    };
  }

  function sparks(x, y, n = 90) {
    if (RM) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283;
      const sp = 2 + Math.random() * 9.5;
      P.push({
        k: 1,
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.5,
        life: 0,
        ttl: 44 + Math.random() * 52,
        s: 1.5 + Math.random() * 3,
        c: Math.random() < 0.65 ? "255,206,110" : "255,247,220"
      });
    }
    P = P.slice(-340);
    runPetals();
  }

  function burst(x, y, n = 56) {
    if (RM) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283;
      const sp = 2 + Math.random() * 5.6;
      P.push(petal(x, y, Math.cos(a) * sp, Math.sin(a) * sp - 3));
    }
    P = P.slice(-260);
    runPetals();
  }

  function runPetals() {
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
      if (p.k === 1) {
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + 0.08;
        const a = Math.max(0, 1 - p.life / p.ttl);
        px.fillStyle = `rgba(${p.c},${a.toFixed(3)})`;
        px.beginPath();
        px.arc(p.x, p.y, p.s * (0.4 + 0.6 * a), 0, Math.PI * 2);
        px.fill();
      } else {
        p.vy += 0.085;
        p.vx *= 0.99;
        p.r += p.vr;
        const a = Math.max(0, 1 - p.life / p.ttl);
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
  // 5. MUTE / AUDIO TOGGLE
  // ------------------------------------------------------------------
  let muted = false;
  function setMute(m) {
    muted = m;
    if (filmv) filmv.muted = m;
    muteBtn.setAttribute("aria-label", m ? "Unmute sound" : "Mute sound");
    muteBtn.innerHTML = m
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4zM22 9l-6 6M16 9l6 6"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  }
  muteBtn.addEventListener("click", () => setMute(!muted));

  // ------------------------------------------------------------------
  // 6. OPENING SEQUENCE: SEAL -> 3D DOORS -> FILM -> CURTAIN REVEAL
  // ------------------------------------------------------------------
  let opened = false;
  let cardShown = false;

  function showCardReveal() {
    if (cardShown) return;
    cardShown = true;
    film.classList.add("out");
    setTimeout(() => {
      film.hidden = true;
      filmv.pause();
    }, 700);
    dock.hidden = false;

    if (RM) {
      revealSec.classList.add("rm", "on");
      return;
    }

    revealSec.classList.add("on");
    // Play parting silk curtains video -> crossfade smoothly into looping couple video
    rvA.currentTime = 0;
    const p = rvA.play();
    const goLoop = () => {
      revealSec.classList.add("looping");
      rvB.play().catch(() => {});
    };
    rvA.addEventListener("ended", goLoop, { once: true });
    rvA.addEventListener("error", () => {
      revealSec.classList.add("photo");
      requestAnimationFrame(() => revealSec.classList.add("open"));
    }, { once: true });
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        revealSec.classList.add("rm");
      });
    }
    // Safety fallback so looping video always starts
    setTimeout(goLoop, 5400);
  }

  function startFilm() {
    if (RM) {
      showCardReveal();
      return;
    }
    film.hidden = false;
    muteBtn.hidden = false;
    cap1.classList.add("on");
    setTimeout(() => {
      cap1.classList.remove("on");
      cap2.classList.add("on");
    }, 4200);

    filmv.muted = muted;
    filmv.currentTime = 0;
    const playPromise = filmv.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Fallback: autoplay with sound blocked -> play muted with tap-for-sound button
        filmv.muted = true;
        unmuteBtn.hidden = false;
        filmv.play().catch(() => {
          nextBtn.hidden = false;
        });
      });
    }
    filmv.addEventListener("ended", showCardReveal, { once: true });
  }

  unmuteBtn.addEventListener("click", () => {
    setMute(false);
    unmuteBtn.hidden = true;
    filmv.play().catch(() => {});
  });
  skipBtn.addEventListener("click", showCardReveal);
  nextBtn.addEventListener("click", showCardReveal);

  seal.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    const appRect = $("#app").getBoundingClientRect();
    const sRect = seal.getBoundingClientRect();
    sparks(sRect.left - appRect.left + sRect.width / 2, sRect.top - appRect.top + sRect.height / 2, 100);

    cover.classList.add("break");
    setTimeout(() => {
      cover.classList.add("open");
      startFilm();
    }, 260);
    setTimeout(() => {
      cover.hidden = true;
    }, 2150);
  });

  // ------------------------------------------------------------------
  // 7. SCRATCH-TO-REVEAL DATE CANVAS (touch, mouse, tap & keyboard)
  // ------------------------------------------------------------------
  const scratchBox = $("#scratch");
  const scv = $("#scv");
  const countBox = $("#count");
  const dHint = $("#dHint");
  let scratchDone = false;

  function drawGoldFoil() {
    const rect = scratchBox.getBoundingClientRect();
    const w = Math.max(240, rect.width || 300);
    const h = Math.max(180, rect.height || 226);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    scv.width = Math.floor(w * dpr);
    scv.height = Math.floor(h * dpr);
    const ctx = scv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#a97723");
    g.addColorStop(0.28, "#f3da91");
    g.addColorStop(0.55, "#c48f32");
    g.addColorStop(0.8, "#f7e6b2");
    g.addColorStop(1, "#9c6d1f");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic grain
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = `rgba(255,255,255,${(Math.random() * 0.14).toFixed(2)})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }

    // Inner border
    ctx.strokeStyle = "rgba(85,50,8,.38)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Prompt text
    ctx.fillStyle = "#4d2c07";
    ctx.textAlign = "center";
    ctx.font = "italic 600 18px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText("✦  Shubh Tareekh  ✦", w / 2, h / 2 - 12);
    ctx.font = "600 12.5px Cinzel, serif";
    ctx.fillText("SCRATCH TO REVEAL", w / 2, h / 2 + 16);
    ctx.font = "500 11px Inter, sans-serif";
    ctx.fillStyle = "rgba(77,44,7,.78)";
    ctx.fillText("(or tap / press Enter)", w / 2, h / 2 + 38);
  }

  function finishScratch() {
    if (scratchDone) return;
    scratchDone = true;
    scratchBox.classList.add("done");
    countBox.classList.add("on");
    if (dHint) dHint.textContent = "We look forward to celebrating with you";
    const appRect = $("#app").getBoundingClientRect();
    const bRect = scratchBox.getBoundingClientRect();
    burst(bRect.left - appRect.left + bRect.width / 2, bRect.top - appRect.top + bRect.height / 2, 52);
  }

  drawGoldFoil();
  let scratching = false;
  let scratchedPts = 0;

  function scratchAt(e) {
    if (scratchDone) return;
    const rect = scv.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = scv.getContext("2d");
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    scratchedPts++;
    if (scratchedPts >= 22) finishScratch();
  }

  let downAt = null;
  scv.addEventListener("pointerdown", (e) => {
    if (scratchDone) return;
    scratching = true;
    downAt = { x: e.clientX, y: e.clientY };
    try { scv.setPointerCapture(e.pointerId); } catch (_) {}
    scratchAt(e);
  });
  scv.addEventListener("pointermove", (e) => {
    if (scratching) scratchAt(e);
  });
  scv.addEventListener("pointerup", (e) => {
    if (!scratching) return;
    scratching = false;
    // Quick tap reveals cleanly as fallback
    if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 10) {
      finishScratch();
    }
  });
  scv.addEventListener("pointercancel", () => { scratching = false; });

  scratchBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      finishScratch();
    }
  });

  // ------------------------------------------------------------------
  // 8. LIVE COUNTDOWN (27 Jan 2027, 8:00 PM IST)
  // ------------------------------------------------------------------
  const targetMs = new Date(CFG.eventStartISO || "2027-01-27T20:00:00+05:30").getTime();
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
  const calLoc = (CFG.venue && CFG.venue.fullText) || "Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085";
  const sUTC = toICSDateUTC(CFG.eventStartISO || "2027-01-27T20:00:00+05:30");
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

  const icsBtn = $("#icsBtn");
  if (icsBtn) {
    icsBtn.addEventListener("click", () => {
      const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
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
  }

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
  // 11. WISHES & BLESSINGS (Message box only -> WhatsApp to Amit Garg)
  // ------------------------------------------------------------------
  const wishForm = $("#wishForm");
  const wName = $("#wName");
  const wText = $("#wText");
  const wErr = $("#wErr");
  const wishThanks = $("#wishThanks");
  const wishWaAgain = $("#wishWaAgain");
  const wishResetBtn = $("#wishResetBtn");

  wText.addEventListener("input", () => {
    if (!wErr.hidden && wText.value.trim()) wErr.hidden = true;
  });

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = wName.value.trim();
    const msg = wText.value.trim();
    if (!msg) {
      wErr.textContent = "Please write a short blessing or message before sending.";
      wErr.hidden = false;
      wText.focus();
      return;
    }
    wErr.hidden = true;
    const waNum = (CFG.wishes && CFG.wishes.whatsappNumber) || "919899196991";
    const text = [
      "Wishes & Blessings for Ayushi & Aman",
      "",
      msg,
      name ? `\n— ${name}` : ""
    ].filter(Boolean).join("\n");
    const url = `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;
    wishWaAgain.href = url;
    wishForm.hidden = true;
    wishThanks.hidden = false;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  wishResetBtn.addEventListener("click", () => {
    wishForm.reset();
    wishThanks.hidden = true;
    wishForm.hidden = false;
    wText.focus();
  });

  // ------------------------------------------------------------------
  // 12. SCROLL REVEAL, DIYA LIGHTING, PROGRESS BAR & AUTO-HIDING DOCK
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

    // Light diya lamps & fill golden line as user scrolls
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

    // Auto-hide dock on scroll down, show on scroll up
    const dy = y - lastY;
    if (y < 80 || dy < -6) {
      dock.classList.remove("hide");
    } else if (dy > 10) {
      dock.classList.add("hide");
    }
    lastY = y;

    // Highlight active section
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
