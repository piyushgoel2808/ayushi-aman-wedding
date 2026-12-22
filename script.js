/**
 * Ayushi & Aman — Print-Luxury Digital Wedding Invitation
 * Hydrates all content from window.INVITE_CONFIG, manages inert cover state,
 * plays reveal video once & holds last frame, pauses video/audio offscreen,
 * hides menu during cover & video screen, and runs quiet countdown + calendar.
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
  const revealSec = $("#reveal");
  const coupleVideo = $("#coupleVideo");
  const muteBtn = $("#mute");
  const dock = $("#dock");
  const progressBar = $("#progressBar");

  // ------------------------------------------------------------------
  // 1. HYDRATE FROM config.js (single source of truth)
  // ------------------------------------------------------------------
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), obj);
  }

  $$("[data-cfg]").forEach((el) => {
    const val = getByPath(CFG, el.dataset.cfg);
    if (typeof val === "string" && val.length > 0) {
      el.textContent = val;
    }
  });

  if (CFG.media) {
    const poster = $("#couplePoster");
    if (poster && CFG.media.couplePoster) poster.src = CFG.media.couplePoster;
    if (coupleVideo && CFG.media.couplePoster) coupleVideo.poster = CFG.media.couplePoster;
    if (coupleVideo && CFG.media.coupleVideo) coupleVideo.src = CFG.media.coupleVideo;
    const g = $("#blessingEmblem");
    if (g && CFG.media.ganesh) g.src = CFG.media.ganesh;
  }

  // Hydrate Programme items dynamically
  const progList = $("#programmeList");
  const PROG_ICONS = ["#prog-arch", "#prog-lotus", "#prog-moon"];
  if (progList && Array.isArray(CFG.programme) && CFG.programme.length) {
    progList.replaceChildren();
    CFG.programme.forEach((item, i) => {
      const li = document.createElement("li");
      li.className = "prog-item rv";
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "prog-icon");
      svg.setAttribute("aria-hidden", "true");
      const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      use.setAttribute("href", PROG_ICONS[i % PROG_ICONS.length]);
      svg.appendChild(use);
      li.appendChild(svg);

      const time = document.createElement("time");
      time.className = "prog-time";
      time.textContent = item.time;
      li.appendChild(time);

      const h3 = document.createElement("h3");
      h3.className = "prog-title";
      h3.textContent = item.title;
      li.appendChild(h3);

      if (item.note) {
        const p = document.createElement("p");
        p.className = "prog-note";
        p.textContent = item.note;
        li.appendChild(p);
      }
      progList.appendChild(li);
    });
  }

  // Hydrate Venue map & directions
  if (CFG.venue) {
    const mapFrame = $("#venueMap");
    if (mapFrame && CFG.venue.embedUrl) mapFrame.src = CFG.venue.embedUrl;
    const dirBtn = $("#directionsBtn");
    if (dirBtn && CFG.venue.directionsUrl) dirBtn.href = CFG.venue.directionsUrl;
  }

  // Hydrate Contacts (with optional relation slot)
  const contactList = $("#contactList");
  if (contactList && Array.isArray(CFG.contacts) && CFG.contacts.length) {
    contactList.replaceChildren();
    CFG.contacts.forEach((person, idx) => {
      if (idx > 0) {
        const rule = document.createElement("div");
        rule.className = "contact-rule";
        rule.setAttribute("aria-hidden", "true");
        contactList.appendChild(rule);
      }
      const box = document.createElement("div");
      box.className = "contact-item";

      const name = document.createElement("h3");
      name.className = "contact-name";
      name.textContent = person.name;
      box.appendChild(name);

      if (person.relation) {
        const rel = document.createElement("p");
        rel.className = "contact-rel";
        rel.textContent = person.relation;
        box.appendChild(rel);
      }

      const phone = document.createElement("p");
      phone.className = "contact-phone";
      phone.textContent = person.phoneDisplay;
      box.appendChild(phone);

      const a = document.createElement("a");
      a.className = "btn btn-outline btn-sm";
      a.href = person.phoneHref;
      a.setAttribute("aria-label", `Call ${person.name} at ${person.phoneDisplay}`);
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("aria-hidden", "true");
      const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      use.setAttribute("href", "#ico-phone");
      svg.appendChild(use);
      a.appendChild(svg);
      a.appendChild(document.createTextNode("Call"));
      box.appendChild(a);

      contactList.appendChild(box);
    });
  }

  // ------------------------------------------------------------------
  // 2. TOAST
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
  // 3. SOUND TOGGLE (hidden until opening completes)
  // ------------------------------------------------------------------
  let muted = false;
  function setMute(m) {
    muted = m;
    if (coupleVideo) coupleVideo.muted = m;
    muteBtn.setAttribute("aria-label", m ? "Unmute sound" : "Mute sound");
    muteBtn.innerHTML = `<svg aria-hidden="true"><use href="#${m ? "ico-sound-off" : "ico-sound-on"}" /></svg>`;
  }
  muteBtn.addEventListener("click", () => {
    setMute(!muted);
    if (!muted && coupleVideo && coupleVideo.paused && !coupleVideo.ended && videoInView) {
      coupleVideo.play().catch(() => {});
    }
  });

  // ------------------------------------------------------------------
  // 4. OPENING: DOORS OPEN STRAIGHT TO VIDEO (PLAYS ONCE, HOLDS LAST FRAME)
  // ------------------------------------------------------------------
  let opened = false;
  let videoInView = true;
  let videoEnded = false;

  if (coupleVideo) {
    coupleVideo.addEventListener("ended", () => {
      videoEnded = true;
      coupleVideo.pause();
    });
  }

  function finishOpening() {
    cover.hidden = true;
    cover.setAttribute("inert", "");
    card.removeAttribute("inert");
    muteBtn.hidden = false;
  }

  seal.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    cover.classList.add("break");

    if (RM) {
      revealSec.classList.add("rm");
      finishOpening();
      return;
    }

    setTimeout(() => {
      cover.classList.add("open");
      if (coupleVideo) {
        coupleVideo.muted = muted;
        coupleVideo.currentTime = 0;
        const p = coupleVideo.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            setMute(true);
            coupleVideo.play().catch(() => {});
          });
        }
      }
    }, 180);

    setTimeout(finishOpening, 1650);
  });

  // Pause video & audio when video screen leaves view; hide dock on video screen
  if ("IntersectionObserver" in window && revealSec) {
    const revObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        videoInView = entry.isIntersecting && entry.intersectionRatio > 0.25;

        if (!videoInView && coupleVideo && !coupleVideo.paused) {
          coupleVideo.pause();
        } else if (videoInView && opened && !RM && coupleVideo && coupleVideo.paused && !videoEnded) {
          coupleVideo.play().catch(() => {});
        }

        // Hide navigation menu while on the video screen or cover
        dock.hidden = !opened || videoInView;
      },
      { root: card, threshold: [0, 0.25, 0.6] }
    );
    revObs.observe(revealSec);
  }

  document.addEventListener("visibilitychange", () => {
    if (!coupleVideo || !opened) return;
    if (document.hidden) {
      coupleVideo.pause();
    } else if (videoInView && !videoEnded && !RM) {
      coupleVideo.play().catch(() => {});
    }
  });

  // ------------------------------------------------------------------
  // 5. QUIET SINGLE-LINE COUNTDOWN (IST +05:30)
  // ------------------------------------------------------------------
  const countdownLine = $("#countdownLine");
  const startISO = (CFG.date && CFG.date.eventStartISO) || "2027-01-27T20:00:00+05:30";
  const endISO = (CFG.date && CFG.date.eventEndISO) || "2027-01-28T05:30:00+05:30";
  const targetMs = new Date(startISO).getTime();

  function updateCountdown() {
    if (!countdownLine) return;
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      countdownLine.textContent = "Celebrating together today";
      return;
    }
    const totalMin = Math.floor(diff / 60000);
    const days = Math.floor(totalMin / 1440);
    const hours = Math.floor((totalMin % 1440) / 60);
    const mins = totalMin % 60;
    const dLabel = days === 1 ? "day" : "days";
    const hLabel = hours === 1 ? "hour" : "hours";
    const mLabel = mins === 1 ? "minute" : "minutes";
    countdownLine.textContent = `${days} ${dLabel} · ${hours} ${hLabel} · ${mins} ${mLabel} to go`;
  }
  updateCountdown();
  setInterval(updateCountdown, 30000);

  // ------------------------------------------------------------------
  // 6. GOOGLE CALENDAR & PHONE CALENDAR (.ics)
  // ------------------------------------------------------------------
  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");
  function toICSUTC(iso) {
    const d = new Date(iso);
    return (
      d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
      "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z"
    );
  }
  const calTitle = (CFG.calendar && CFG.calendar.title) || "Wedding of Ayushi & Aman";
  const calDetails = (CFG.calendar && CFG.calendar.details) || "Ayushi & Aman Wedding";
  const calLoc = (CFG.venue && CFG.venue.fullText) ||
    "Seven Seas Hotel, 12, Mangalam Place, Sector 3, Rohini, New Delhi – 110085";
  const sUTC = toICSUTC(startISO);
  const eUTC = toICSUTC(endISO);

  const googleCalBtn = $("#googleCalBtn");
  if (googleCalBtn) {
    const qp = new URLSearchParams({
      action: "TEMPLATE",
      text: calTitle,
      dates: `${sUTC}/${eUTC}`,
      ctz: "Asia/Kolkata",
      location: calLoc,
      details: calDetails
    });
    googleCalBtn.href = `https://calendar.google.com/calendar/render?${qp.toString()}`;
  }

  $("#phoneCalBtn").addEventListener("click", () => {
    const esc = (s) =>
      String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0",
      "PRODID:-//Ayushi and Aman//Wedding Invitation//EN",
      "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:ayushi-aman-wedding-${sUTC}@invite`,
      `DTSTAMP:${toICSUTC(new Date().toISOString())}`,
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
  // 7. COPY ADDRESS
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
  // 8. SCROLL REVEAL, PROGRESS BAR & ACTIVE DOCK LINK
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
      { root: card, threshold: 0.1 }
    );
    rvs.forEach((el) => obs.observe(el));
  }

  const dockLinks = $$(".dock a");
  const sections = dockLinks.map((a) => $("#" + a.dataset.sec)).filter(Boolean);

  function onScroll() {
    const y = card.scrollTop;
    const maxY = Math.max(1, card.scrollHeight - card.clientHeight);
    progressBar.style.transform = `scaleX(${Math.min(1, y / maxY).toFixed(4)})`;

    let activeId = "home";
    const mid = card.getBoundingClientRect().top + card.clientHeight * 0.35;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= mid) activeId = sec.id;
    }
    dockLinks.forEach((a) => a.classList.toggle("on", a.dataset.sec === activeId));
  }

  card.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  $("#backTopBtn").addEventListener("click", () => {
    card.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
  });
})();
