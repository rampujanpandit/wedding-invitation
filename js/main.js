/**
 * Main Wedding Invitation Interactivity
 * Handles config binding, scroll-unroll cover, temple door reveal,
 * event cards, floating petals, RSVP form, hashtag copy, sharing & QR code.
 */
(function () {
  const cfg = window.WEDDING_CONFIG || {};

  // --------------------------------------------------------------------------
  // Toast helper
  // --------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  // --------------------------------------------------------------------------
  // 1. Bind Config Values into DOM
  // --------------------------------------------------------------------------
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    const val = getByPath(cfg, key);
    if (typeof val === "string" && val.length) {
      if (val.includes("\n")) {
        el.innerHTML = val.split("\n").map((line) => line.replace(/</g, "&lt;")).join("<br/>");
      } else {
        el.textContent = val;
      }
    }
  });

  if (cfg.groom && cfg.bride) {
    document.title = `${cfg.groom.firstName} & ${cfg.bride.firstName} — Royal Wedding Invitation`;
  }

  // Personalized Guest Greeting via URL query (?to=Sharma+Family or ?guest=...)
  const params = new URLSearchParams(window.location.search);
  const rawGuest = (params.get("to") || params.get("guest") || "").trim().slice(0, 48);
  if (rawGuest) {
    const coverGreeting = document.getElementById("guestGreetingCover");
    const heroGreeting = document.getElementById("guestGreetingHero");
    const label = `Dear ${rawGuest}, you are cordially invited`;
    if (coverGreeting) {
      coverGreeting.textContent = label;
      coverGreeting.hidden = false;
    }
    if (heroGreeting) {
      heroGreeting.textContent = label;
      heroGreeting.hidden = false;
    }
  }

  // Phase B: Data-saver / reduced-motion guard for optional looping videos
  const saveDataEnabled = Boolean(navigator.connection && navigator.connection.saveData);
  const allowLoopingVideos = !saveDataEnabled && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Custom optional image + optional looping video slots
  function applyImageSlot(slotId, src, alt, videoSrc) {
    if (!src) return;
    const slot = document.getElementById(slotId);
    if (!slot) return;
    const videoMarkup =
      videoSrc && allowLoopingVideos
        ? `<video class="living-video" autoplay muted loop playsinline preload="metadata" poster="${src}" aria-hidden="true" data-lazy-video><source src="${videoSrc}" type="video/mp4" /></video>`
        : "";
    slot.innerHTML = `<img src="${src}" alt="${alt}" />${videoMarkup}`;
    if (slotId === "heroImageSlot") {
      const vec = document.querySelector(".hero-vector-scene");
      if (vec) vec.style.opacity = "0";
    }
  }

  if (cfg.assets) {
    applyImageSlot("heroImageSlot", cfg.assets.heroImage, "Wedding Palace", cfg.assets.heroVideo);
    applyImageSlot("ganeshSlot", cfg.assets.ganeshImage, "Lord Ganesha");
    applyImageSlot("peacockSlot", cfg.assets.peacockImage, "Royal Peacock Garden");
    applyImageSlot("footerArtSlot", cfg.assets.footerImage, "Royal Elephants");
    const footerSlot = document.getElementById("footerArtSlot");
    if (footerSlot && cfg.assets.footerImage) {
      footerSlot.insertAdjacentHTML(
        "beforeend",
        `<div class="footer-living-fx" aria-hidden="true"><span class="fx-lotus-halo"></span><span class="fx-water-shimmer"></span></div>`
      );
    }
  }

  // Main venue map link
  const mainVenueMap = document.getElementById("mainVenueMap");
  if (mainVenueMap && cfg.venueMapUrl) {
    mainVenueMap.href = cfg.venueMapUrl;
  }

  // Elders list
  const eldersList = document.getElementById("eldersList");
  if (eldersList && Array.isArray(cfg.elders)) {
    eldersList.innerHTML = cfg.elders
      .map(
        (elder) => `
        <div class="elder-item">
          <strong>${elder.names}</strong>
          <span>${elder.relation}</span>
        </div>`
      )
      .join("");
  }

  // Story paragraphs
  const storyContainer = document.getElementById("storyParagraphs");
  if (storyContainer && Array.isArray(cfg.storyParagraphs)) {
    storyContainer.innerHTML = cfg.storyParagraphs.map((p) => `<p>${p}</p>`).join("");
  }

  // --------------------------------------------------------------------------
  // 2. Render Wedding Event Cards (with custom artwork or ornate SVG scenes)
  // --------------------------------------------------------------------------
  function fallbackEventArt(theme) {
    if (theme === "mehndi") {
      return `<svg viewBox="0 0 420 230" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f9d8a7"/><stop offset="100%" stop-color="#eb9f67"/></linearGradient></defs>
        <rect width="420" height="230" fill="url(#mSky)"/>
        <path d="M0,180 Q210,120 420,180 L420,230 L0,230 Z" fill="#9e3952"/>
        <path d="M40,230 L40,70 Q210,10 380,70 L380,230" fill="none" stroke="#f6c153" stroke-width="10" stroke-dasharray="3 12" stroke-linecap="round"/>
        <circle cx="155" cy="145" r="24" fill="#d9c42e"/>
        <circle cx="265" cy="145" r="24" fill="#e87a58"/>
        <circle cx="210" cy="70" r="14" fill="#ffcf4a"/>
      </svg>`;
    }
    if (theme === "sangeet") {
      return `<svg viewBox="0 0 420 230" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d2247"/><stop offset="100%" stop-color="#5c2842"/></linearGradient></defs>
        <rect width="420" height="230" fill="url(#sSky)"/>
        <g fill="#ffda85">${[40, 95, 150, 210, 270, 325, 380]
          .map((x, i) => `<rect x="${x - 6}" y="${36 + (i % 2) * 18}" width="12" height="18" rx="4" opacity="0.9"/>`)
          .join("")}</g>
        <path d="M120,230 L120,160 Q210,110 300,160 L300,230 Z" fill="#c9804c" opacity="0.45"/>
        <circle cx="192" cy="150" r="18" fill="#c92e33"/>
        <circle cx="232" cy="146" r="18" fill="#1e315c"/>
      </svg>`;
    }
    if (theme === "wedding") {
      return `<svg viewBox="0 0 420 230" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="wSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f7b97c"/><stop offset="100%" stop-color="#c4512e"/></linearGradient></defs>
        <rect width="420" height="230" fill="url(#wSky)"/>
        <rect x="64" y="42" width="12" height="188" fill="#e69d3b"/>
        <rect x="344" y="42" width="12" height="188" fill="#e69d3b"/>
        <path d="M40,48 L380,48" stroke="#f7cf6c" stroke-width="10" stroke-dasharray="4 10"/>
        <polygon points="210,165 198,200 222,200" fill="#ffb84d"/>
        <circle cx="182" cy="148" r="20" fill="#b31d22"/>
        <circle cx="238" cy="148" r="20" fill="#f7e8d0"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 420 230" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="rSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#191936"/><stop offset="100%" stop-color="#4e2339"/></linearGradient></defs>
      <rect width="420" height="230" fill="url(#rSky)"/>
      <circle cx="120" cy="66" r="32" fill="none" stroke="#ffd885" stroke-width="1.6" stroke-dasharray="3 6"/>
      <circle cx="300" cy="58" r="38" fill="none" stroke="#f7b39f" stroke-width="1.6" stroke-dasharray="3 6"/>
      <circle cx="195" cy="150" r="18" fill="#e8b8a8"/>
      <circle cx="228" cy="146" r="18" fill="#1b1c26"/>
    </svg>`;
  }

  // Helper to download a single event .ics calendar invite
  function downloadEventIcs(ev) {
    const start = new Date(ev.dateISO || cfg.weddingDateISO);
    const hours = ev.durationHours || 4;
    const end = new Date(start.getTime() + hours * 60 * 60 * 1000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const summary = `${cfg.groom.firstName} & ${cfg.bride.firstName} — ${ev.title}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Royal Wedding Invitation//EN",
      "BEGIN:VEVENT",
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${summary}`,
      `LOCATION:${ev.venue}${ev.address ? ", " + ev.address : ""}`,
      `DESCRIPTION:${ev.note || "Join us to celebrate!"}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${ev.id || "wedding-event"}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`${ev.title} added to calendar!`);
  }

  // Helper: subtle scene-specific Phase A "living image" overlays (0 extra media KB)
  function eventLivingFx(theme) {
    if (theme === "mehndi" || theme === "matkor" || theme === "haldi-mehndi") {
      return `<div class="event-living-fx" aria-hidden="true"><span class="fx-mehndi-glow"></span></div>`;
    }
    if (theme === "sangeet") {
      return `<div class="event-living-fx" aria-hidden="true">
        <span class="fx-lantern-dot" style="--x:18%;--y:15%;--s:18px;--d:3.1s;--delay:0s;"></span>
        <span class="fx-lantern-dot" style="--x:40%;--y:22%;--s:14px;--d:2.7s;--delay:0.9s;"></span>
        <span class="fx-lantern-dot" style="--x:60%;--y:20%;--s:16px;--d:3.5s;--delay:1.5s;"></span>
        <span class="fx-lantern-dot" style="--x:82%;--y:14%;--s:18px;--d:2.9s;--delay:0.4s;"></span>
        <span class="fx-lantern-dot" style="--x:29%;--y:28%;--s:12px;--d:3.8s;--delay:2.1s;"></span>
        <span class="fx-lantern-dot" style="--x:71%;--y:27%;--s:12px;--d:3.3s;--delay:1.1s;"></span>
      </div>`;
    }
    if (theme === "wedding") {
      return `<div class="event-living-fx" aria-hidden="true"><span class="fx-agni-glow"></span></div>`;
    }
    if (theme === "reception") {
      return `<div class="event-living-fx" aria-hidden="true">
        <span class="fx-firework" style="--x:36%;--y:14%;--s:68px;--d:5.2s;--delay:0.4s;"></span>
        <span class="fx-firework" style="--x:60%;--y:18%;--s:82px;--d:6.1s;--delay:2.2s;"></span>
        <span class="fx-firework" style="--x:49%;--y:25%;--s:56px;--d:4.8s;--delay:3.8s;"></span>
      </div>`;
    }
    return "";
  }

  const eventsContainer = document.getElementById("eventsContainer");
  if (eventsContainer && Array.isArray(cfg.events)) {
    eventsContainer.innerHTML = cfg.events
      .map(
        (ev, idx) => `
        <article class="event-card reveal-up" data-theme="${ev.theme}">
          <div class="event-art">
            ${ev.image ? `<img src="${ev.image}" alt="${ev.title} ceremony illustration" loading="lazy" />` : fallbackEventArt(ev.theme)}
            ${
              ev.video && allowLoopingVideos
                ? `<video class="living-video" muted loop playsinline preload="none" poster="${ev.image || ""}" aria-hidden="true" data-lazy-video><source src="${ev.video}" type="video/mp4" /></video>`
                : ""
            }
            ${eventLivingFx(ev.theme)}
          </div>
          <div class="event-body">
            <p class="event-date">${ev.date}</p>
            <h3 class="event-title">${ev.title}</h3>
            <div class="event-meta">
              <div class="event-meta-row">
                <span class="event-meta-label">Time</span>
                <div class="event-meta-val"><strong>${ev.time}</strong></div>
              </div>
              <div class="event-meta-row">
                <span class="event-meta-label">Venue</span>
                <div class="event-meta-val">
                  <strong>${ev.venue}</strong>
                  <small>${ev.address || ""}</small>
                </div>
              </div>
              <div class="event-meta-row">
                <span class="event-meta-label">Attire</span>
                <div class="event-meta-val">
                  <strong>${ev.attire}</strong>
                  ${
                    Array.isArray(ev.dressColors) && ev.dressColors.length
                      ? `<div class="dress-swatches" aria-label="Suggested dress code colors">
                          ${ev.dressColors.map((c) => `<span class="dress-swatch" style="background:${c};" title="${c}"></span>`).join("")}
                        </div>`
                      : ""
                  }
                </div>
              </div>
            </div>
            ${
              Array.isArray(ev.timings) && ev.timings.length
                ? `<div class="event-timings">
                    ${ev.timings
                      .map(
                        (t) => `<div class="event-timing-row"><span>${t.time}</span><span>${t.label}</span></div>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
            <p class="event-note">${ev.note}</p>
            <div class="event-actions">
              <a href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer" class="event-map-btn">
                VIEW LOCATION →
              </a>
              <button type="button" class="event-cal-btn" data-cal-index="${idx}">
                + CALENDAR
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");

    eventsContainer.querySelectorAll("[data-cal-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ev = cfg.events[Number(btn.dataset.calIndex)];
        if (ev) downloadEventIcs(ev);
      });
    });
  }

  // Render Travel, Stay & Quick Host Contacts
  const travelGrid = document.getElementById("travelGrid");
  const contactsRow = document.getElementById("contactsRow");
  if (cfg.travelStay) {
    if (travelGrid && Array.isArray(cfg.travelStay.items)) {
      travelGrid.innerHTML = cfg.travelStay.items
        .map(
          (item) => `
          <article class="travel-card">
            <span class="travel-icon" aria-hidden="true">${item.icon}</span>
            <h3>${item.title}</h3>
            <strong>${item.detail}</strong>
            <p>${item.note}</p>
          </article>`
        )
        .join("");
    }
    if (contactsRow && Array.isArray(cfg.travelStay.contacts)) {
      contactsRow.innerHTML = cfg.travelStay.contacts
        .map((c) => {
          const clean = c.phone.replace(/[^\d]/g, "");
          return `
            <div class="contact-card">
              <div>
                <strong>${c.name}</strong>
                <small>${c.role} · ${c.display}</small>
              </div>
              <div class="contact-actions">
                <a href="tel:${c.phone}" class="contact-pill" aria-label="Call ${c.name}">📞 Call</a>
                <a href="https://wa.me/${clean}" target="_blank" rel="noopener noreferrer" class="contact-pill contact-wa" aria-label="WhatsApp ${c.name}">💬 WhatsApp</a>
              </div>
            </div>`;
        })
        .join("");
    }
  }

  // --------------------------------------------------------------------------
  // 3. Cover Screen Smooth Curtain & Scroll Unroll Interaction
  // --------------------------------------------------------------------------
  const cover = document.getElementById("coverOverlay");
  let opened = false;

  function openInvitation() {
    if (opened || !cover) return;
    opened = true;
    cover.classList.add("unrolling");

    // Start music SYNCHRONOUSLY inside user tap gesture (required by mobile Safari/Chrome!)
    if (window.weddingMusic) {
      window.weddingMusic.start();
      window.weddingMusic.playBell();
    }

    // Gold sparkle burst from the Ganesha wax seal
    if (window.triggerSealBurst) {
      window.triggerSealBurst();
    }

    // Gracefully reveal Hero headline & settle palace image as curtains part
    setTimeout(() => {
      document.body.classList.add("hero-entered");
      document.querySelectorAll(".hero-overlay-text").forEach((el) => el.classList.add("is-visible"));
    }, 260);

    // Unlock scrolling & hide cover ONLY after both maroon curtains have completely exited
    setTimeout(() => {
      cover.classList.add("is-hidden");
      document.body.classList.remove("locked");
    }, 980);
  }

  if (cover) {
    cover.addEventListener("click", openInvitation);
    cover.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openInvitation();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. Floating Navigation Drawer
  // --------------------------------------------------------------------------
  const menuToggle = document.getElementById("menuToggle");
  const navDrawer = document.getElementById("navDrawer");
  const navBackdrop = document.getElementById("navBackdrop");
  const navClose = document.getElementById("navClose");

  function setMenu(open) {
    navDrawer.classList.toggle("is-open", open);
    navBackdrop.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  if (menuToggle) menuToggle.addEventListener("click", () => setMenu(true));
  if (navClose) navClose.addEventListener("click", () => setMenu(false));
  if (navBackdrop) navBackdrop.addEventListener("click", () => setMenu(false));
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  // --------------------------------------------------------------------------
  // 5. Scroll Reveal Observer
  // --------------------------------------------------------------------------
  const revealItems = document.querySelectorAll(".reveal-up, .reveal-fade");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // --------------------------------------------------------------------------
  // 6. Interactive + Scroll-Linked Carved Temple Doors ("Our Story")
  // --------------------------------------------------------------------------
  const templeDoors = document.getElementById("templeDoors");
  const doorStage = document.getElementById("doorStage");
  const doorHint = document.getElementById("doorHint");
  const leftDoor = document.querySelector(".door-left");
  const rightDoor = document.querySelector(".door-right");
  const doorPlaque = document.querySelector(".door-center-plaque");
  let manualDoorOverride = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyDoorProgress(progress) {
    if (!leftDoor || !rightDoor || !doorStage || !templeDoors) return;
    const clamped = Math.max(0, Math.min(1, progress));
    templeDoors.classList.add("is-scroll-driven");
    const angle = clamped * 108;
    leftDoor.style.transform = `rotateY(-${angle.toFixed(2)}deg)`;
    rightDoor.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
    if (doorPlaque) {
      doorPlaque.style.opacity = String(Math.max(0, 1 - clamped * 2.2).toFixed(2));
      doorPlaque.style.transform = `translate(-50%, -50%) scale(${(1 - clamped * 0.14).toFixed(2)})`;
    }
    const isMostlyOpen = clamped > 0.72;
    templeDoors.classList.toggle("is-open", isMostlyOpen);
    doorStage.classList.toggle("doors-opening", clamped > 0.18);
    if (doorHint) {
      doorHint.textContent = isMostlyOpen ? "Tap anywhere inside to close doors" : "Scroll or tap doors to open";
    }
  }

  function toggleDoors(forceOpen) {
    if (!templeDoors || !doorStage) return;
    manualDoorOverride = true;
    templeDoors.classList.remove("is-scroll-driven");
    if (leftDoor) leftDoor.style.transform = "";
    if (rightDoor) rightDoor.style.transform = "";
    if (doorPlaque) {
      doorPlaque.style.opacity = "";
      doorPlaque.style.transform = "";
    }
    const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !templeDoors.classList.contains("is-open");
    templeDoors.classList.toggle("is-open", shouldOpen);
    doorStage.classList.toggle("doors-opening", shouldOpen);
    if (shouldOpen && window.weddingMusic && window.weddingMusic.playBell) {
      window.weddingMusic.playBell(0.35);
    }
    if (doorHint) {
      doorHint.textContent = shouldOpen ? "Tap anywhere inside to close doors" : "Tap doors to open";
    }
  }

  if (templeDoors && doorStage) {
    templeDoors.addEventListener("click", () => toggleDoors(true));
    templeDoors.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleDoors(true);
      }
    });
    document.querySelector(".story-inner-card")?.addEventListener("click", () => {
      if (templeDoors.classList.contains("is-open")) toggleDoors(false);
    });
  }

  // --------------------------------------------------------------------------
  // 6b. rAF-Batched Scroll Choreography (Progress fallback, Hero Parallax,
  //     Scroll-linked Temple Doors, Scroll-to-Top button)
  // --------------------------------------------------------------------------
  const progressBar = document.getElementById("scrollProgressBar");
  const supportsCssScrollTimeline =
    typeof CSS !== "undefined" && CSS.supports && CSS.supports("animation-timeline", "scroll()");
  const heroSection = document.getElementById("hero");
  const heroArtLayer = document.getElementById("heroImageSlot");
  const heroText = document.querySelector(".hero-overlay-text");
  const heroToran = document.querySelector(".hero-toran");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  let scrollTicking = false;
  function updateScrollEffects() {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Fallback gold progress bar for browsers without CSS scroll-driven animations
    if (progressBar && !supportsCssScrollTimeline && docHeight > 0) {
      const pct = Math.max(0, Math.min(1, scrollY / docHeight));
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    }

    // Floating scroll-to-top button
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-visible", scrollY > 560);
    }

    if (reducedMotion) return;

    // Gentle Hero Parallax Depth (GPU translate3d only — only once user actually scrolls)
    if (heroSection && scrollY > 0) {
      const heroH = heroSection.offsetHeight || 760;
      if (scrollY <= heroH * 1.15) {
        if (heroArtLayer) heroArtLayer.style.transform = `translate3d(0, ${(scrollY * 0.14).toFixed(1)}px, 0)`;
        if (heroText) heroText.style.transform = `translate3d(0, ${(scrollY * 0.28).toFixed(1)}px, 0)`;
        if (heroToran) heroToran.style.transform = `translate3d(0, ${(scrollY * -0.06).toFixed(1)}px, 0)`;
      }
    } else if (heroSection && scrollY === 0 && heroText && heroArtLayer && heroToran) {
      heroArtLayer.style.transform = "";
      heroText.style.transform = "";
      heroToran.style.transform = "";
    }

    // Scroll-linked Carved Temple Doors opening
    if (doorStage && !manualDoorOverride) {
      const rect = doorStage.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.92;
      const end = vh * 0.28;
      const progress = (start - rect.top) / (start - end);
      applyDoorProgress(progress);
    }
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateScrollEffects();

  // --------------------------------------------------------------------------
  // 7. Add to Calendar (.ics download)
  // --------------------------------------------------------------------------
  const addCalBtn = document.getElementById("addToCalendarBtn");
  if (addCalBtn && cfg.weddingDateISO) {
    addCalBtn.addEventListener("click", () => {
      const start = new Date(cfg.weddingDateISO);
      const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
      const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const title = `${cfg.groom.firstName} & ${cfg.bride.firstName} Wedding`;
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Royal Wedding Invitation//EN",
        "BEGIN:VEVENT",
        `DTSTART:${fmt(start)}`,
        `DTEND:${fmt(end)}`,
        `SUMMARY:${title}`,
        `LOCATION:${cfg.venueShort}, ${cfg.venueFullAddress}`,
        `DESCRIPTION:Join us to celebrate the wedding of ${cfg.groom.firstName} & ${cfg.bride.firstName}!`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${cfg.groom.firstName}-${cfg.bride.firstName}-Wedding.ics`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Calendar invite downloaded!");
    });
  }

  // --------------------------------------------------------------------------
  // 8. Copy Hashtag
  // --------------------------------------------------------------------------
  const copyHashtagBtn = document.getElementById("copyHashtagBtn");
  if (copyHashtagBtn) {
    copyHashtagBtn.addEventListener("click", async () => {
      const tag = cfg.hashtag || "#RamPujanWedsRakhi";
      try {
        await navigator.clipboard.writeText(tag);
        showToast(`Copied ${tag}!`);
      } catch (_) {
        showToast(tag);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 10. Share Buttons & QR Code Modal
  // --------------------------------------------------------------------------
  const qrModal = document.getElementById("qrModal");
  const qrContainer = document.getElementById("qrContainer");
  const qrClose = document.getElementById("qrClose");

  function openQrModal() {
    const shareUrl = window.location.href;
    const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&color=641d2d&bgcolor=ffffff&data=${encodeURIComponent(shareUrl)}`;
    qrContainer.innerHTML = `<img src="${qrApi}" alt="QR Code to open wedding invitation" onerror="this.parentElement.innerHTML='<p style=&quot;font-size:0.78rem;color:#641d2d;padding:12px;&quot;>QR code requires internet access.<br/><br/>Copy the link to share!</p>'" />`;
    qrModal.classList.add("is-open");
    qrModal.setAttribute("aria-hidden", "false");
  }

  function closeQrModal() {
    qrModal.classList.remove("is-open");
    qrModal.setAttribute("aria-hidden", "true");
  }

  if (qrClose) qrClose.addEventListener("click", closeQrModal);
  if (qrModal) {
    qrModal.addEventListener("click", (e) => {
      if (e.target === qrModal) closeQrModal();
    });
  }

  document.querySelectorAll("[data-share]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const type = btn.getAttribute("data-share");
      const url = window.location.href;
      const msg = `You are cordially invited to the wedding of ${cfg.groom.firstName} & ${cfg.bride.firstName} on ${cfg.weddingDateDisplay} at ${cfg.venueShort}!`;

      if (type === "copy") {
        try {
          await navigator.clipboard.writeText(url);
          showToast("Invitation link copied!");
        } catch (_) {
          showToast("Copy link from your browser address bar");
        }
      } else if (type === "whatsapp") {
        window.open(`https://wa.me/?text=${encodeURIComponent(`${msg}\n\n${url}`)}`, "_blank", "noopener");
      } else if (type === "email") {
        window.location.href = `mailto:?subject=${encodeURIComponent(`${cfg.groom.firstName} & ${cfg.bride.firstName} — Wedding Invitation`)}&body=${encodeURIComponent(`${msg}\n\n${url}`)}`;
      } else if (type === "sms") {
        window.location.href = `sms:?body=${encodeURIComponent(`${msg} ${url}`)}`;
      } else if (type === "native") {
        if (navigator.share) {
          try {
            await navigator.share({ title: document.title, text: msg, url });
          } catch (_) {}
        } else {
          showToast("Use WhatsApp or Copy Link to share!");
        }
      } else if (type === "qr") {
        openQrModal();
      }
    });
  });

  // --------------------------------------------------------------------------
  // 10b. EN | हिंदी Language Toggle
  // --------------------------------------------------------------------------
  const langToggle = document.getElementById("langToggle");
  const groomName = (cfg.groom && cfg.groom.firstName) || "Ram Pujan";
  const brideName = (cfg.bride && cfg.bride.firstName) || "Rakhi";
  const translations = {
    en: {
      btn: "हिंदी",
      coverLabel: "WEDDING INVITATION",
      weds: "weds",
      viewInviteBtn: "VIEW INVITATION ↓",
      countdownEyebrow: "until we meet",
      countdownTitle: "Counting the days",
      countdownSub: "to The Wedding",
      cdDays: "DAYS",
      cdHours: "HOURS",
      cdMinutes: "MINUTES",
      cdSeconds: "SECONDS",
      gtkHeading: "Good to know",
      unionEyebrow: "the auspicious union of",
      eventsEyebrow: "the auspicious events",
      eventsTitle: "Wedding Celebrations",
      eventsLead: "Save the dates and join us for every ceremony",
      travelEyebrow: "guest logistics",
      travelTitle: "Travel & Stay",
      galleryEyebrow: "moments we keep",
      galleryTitle: "Our Gallery",
      hashtagEyebrow: "OUR WEDDING HASHTAG",
      hashtagCopy: "Tag every photo you take with us, so we see them all.",
      thanksEyebrow: "with love and gratitude",
      thanksTitle: "Thank you",
      thanksCopy: "Your gracious presence and blessings will make this celebration truly special.",
      andWord: "and",
      shareEyebrow: "SHARE THIS INVITATION",
      diyaPrompt: `Tap to light a Diya & bless ${groomName} & ${brideName}`,
    },
    hi: {
      btn: "EN",
      coverLabel: "विवाह निमंत्रण",
      weds: "संग",
      viewInviteBtn: "निमंत्रण देखें ↓",
      countdownEyebrow: "शुभ घड़ी की प्रतीक्षा",
      countdownTitle: "शेष समय",
      countdownSub: "शुभ विवाह तक",
      cdDays: "दिन",
      cdHours: "घंटे",
      cdMinutes: "मिनट",
      cdSeconds: "सेकंड",
      gtkHeading: "महत्वपूर्ण जानकारी",
      unionEyebrow: "शुभ मिलन",
      eventsEyebrow: "शुभ विवाह कार्यक्रम",
      eventsTitle: "विवाह समारोह",
      eventsLead: "सभी मांगलिक कार्यक्रमों में पधारकर वर-वधू को आशीर्वाद दें",
      travelEyebrow: "मेहमान सुविधा",
      travelTitle: "आवास एवं यात्रा",
      galleryEyebrow: "हमारी सुनहरी यादें",
      galleryTitle: "फोटो गैलरी",
      hashtagEyebrow: "हमारा विवाह हैशटैग",
      hashtagCopy: "अपनी हर तस्वीर के साथ हमें टैग करें।",
      thanksEyebrow: "सप्रेम एवं सादर",
      thanksTitle: "धन्यवाद",
      thanksCopy: "इस पावन अवसर पर आपके स्वागत की प्रतीक्षा है।",
      andWord: "एवं",
      shareEyebrow: "यह निमंत्रण साझा करें",
      diyaPrompt: "राम पूजन एवं राखी को आशीर्वाद देने के लिए दीया जलाएं",
    },
  };
  let currentLang = "en";
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "hi" : "en";
      const dict = translations[currentLang];
      langToggle.textContent = dict.btn;
      document.documentElement.lang = currentLang;
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
      });
      showToast(currentLang === "hi" ? "हिंदी में बदला गया" : "Switched to English");
    });
  }

  // --------------------------------------------------------------------------
  // 10c. Phase B: Smart Lazy-Play Video Controller (auto-pause offscreen)
  // --------------------------------------------------------------------------
  const lazyVideos = document.querySelectorAll("video[data-lazy-video]");
  if (lazyVideos.length) {
    lazyVideos.forEach((vid) => {
      vid.addEventListener("canplay", () => vid.classList.add("is-ready"), { once: true });
      vid.addEventListener("error", () => vid.remove());
      const srcEl = vid.querySelector("source");
      if (srcEl) {
        srcEl.addEventListener("error", () => vid.remove());
      }
    });

    if ("IntersectionObserver" in window) {
      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const v = entry.target;
            if (entry.isIntersecting) {
              v.play().catch(() => {});
            } else {
              v.pause();
            }
          });
        },
        { threshold: 0.2 }
      );
      lazyVideos.forEach((v) => videoObserver.observe(v));
    }
  }

  // --------------------------------------------------------------------------
  // 10d. Interactive Hanging Bells + Light a Diya Blessing + 3D Subtle Tilt
  // --------------------------------------------------------------------------
  document.querySelectorAll(".interactive-bell").forEach((bell) => {
    bell.addEventListener("click", (e) => {
      e.stopPropagation();
      bell.classList.remove("is-ringing");
      void bell.offsetWidth;
      bell.classList.add("is-ringing");
      if (window.weddingMusic && window.weddingMusic.playBell) {
        window.weddingMusic.playBell(0.45);
      }
    });
  });

  // Light a Diya Blessing
  const diyaBtn = document.getElementById("lightDiyaBtn");
  const diyaCountEl = document.getElementById("diyaCount");
  const diyaLabelEl = document.getElementById("diyaLabel");
  if (diyaBtn && diyaCountEl) {
    let baseCount = Number(localStorage.getItem("wedding_diya_count") || 108);
    let hasLit = localStorage.getItem("wedding_diya_lit") === "1";

    function syncDiyaUi() {
      diyaBtn.classList.toggle("is-lit", hasLit);
      diyaBtn.setAttribute("aria-pressed", String(hasLit));
      diyaCountEl.textContent = String(baseCount);
      if (diyaLabelEl) {
        diyaLabelEl.textContent = hasLit
          ? "Diya lit with your blessings ✨"
          : `Tap to light a Diya & bless ${groomName} & ${brideName}`;
      }
    }
    syncDiyaUi();

    diyaBtn.addEventListener("click", () => {
      if (!hasLit) {
        hasLit = true;
        baseCount += 1;
        try {
          localStorage.setItem("wedding_diya_lit", "1");
          localStorage.setItem("wedding_diya_count", String(baseCount));
        } catch (_) {}
        syncDiyaUi();
        if (window.weddingMusic && window.weddingMusic.playBell) {
          window.weddingMusic.playBell(0.32);
        }
        showToast(`Shubh Ashirwad! Diya lit for ${groomName} & ${brideName} 🪔`);
      } else {
        showToast("Your Diya is glowing brightly ✨");
      }
    });
  }

  // Subtle 3D Parallax Tilt (desktop pointermove + mobile gyroscope)
  if (!reducedMotion && heroSection && heroArtLayer) {
    let tiltRaf = null;
    let targetRx = 0;
    let targetRy = 0;

    function applyTilt() {
      tiltRaf = null;
      if ((window.scrollY || 0) < 220) {
        heroArtLayer.style.transform = `perspective(900px) rotateX(${targetRx.toFixed(2)}deg) rotateY(${targetRy.toFixed(2)}deg)`;
      }
    }

    heroSection.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRy = nx * 3.2;
        targetRx = -ny * 2.4;
        if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
      },
      { passive: true }
    );

    heroSection.addEventListener("pointerleave", () => {
      targetRx = 0;
      targetRy = 0;
      if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
    });

    if (window.DeviceOrientationEvent) {
      window.addEventListener(
        "deviceorientation",
        (ev) => {
          if (ev.gamma == null || ev.beta == null) return;
          targetRy = Math.max(-2.2, Math.min(2.2, ev.gamma * 0.08));
          targetRx = Math.max(-1.8, Math.min(1.8, (ev.beta - 45) * 0.05));
          if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
        },
        { passive: true }
      );
    }
  }

  // --------------------------------------------------------------------------
  // 11. Subtle Floating Marigold & Rose Petals Canvas
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("petalsCanvas");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    const colors = ["#e87a58", "#f3b05a", "#d95b52", "#f6c9a8"];
    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const petals = Array.from({ length: 18 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 3.5 + Math.random() * 4.5,
      speedY: 0.45 + Math.random() * 0.65,
      drift: (Math.random() - 0.5) * 0.6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.28 + Math.random() * 0.34,
    }));

    // Celebratory burst particles (gold shimmer + rose petals for RSVP)
    const burstParticles = [];
    const burstColors = ["#f4c668", "#ffe6a6", "#e87a58", "#d94f4a", "#f8c9a8"];
    window.triggerSealBurst = function () {
      const originX = width / 2;
      const originY = height * 0.53;
      for (let i = 0; i < 48; i++) {
        const a = Math.random() * Math.PI * 2;
        const speed = 2.8 + Math.random() * 6.0;
        burstParticles.push({
          x: originX + (Math.random() - 0.5) * 16,
          y: originY + (Math.random() - 0.5) * 16,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - 1.4,
          r: 2.2 + Math.random() * 3.8,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.18,
          life: 1,
          decay: 0.014 + Math.random() * 0.012,
          color: i % 3 === 0 ? "#ffe7a3" : "#f4b95a",
          isGold: true,
        });
      }
    };

    window.triggerAkshatBurst = function () {
      const originX = width / 2;
      const originY = height * 0.45;
      for (let i = 0; i < 42; i++) {
        const a = Math.random() * Math.PI * 2;
        const speed = 2.6 + Math.random() * 5.2;
        burstParticles.push({
          x: originX + (Math.random() - 0.5) * 40,
          y: originY + (Math.random() - 0.5) * 24,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - 2.8,
          r: 2.8 + Math.random() * 4.2,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.16,
          life: 1,
          decay: 0.01 + Math.random() * 0.01,
          color: burstColors[Math.floor(Math.random() * burstColors.length)],
          isGold: i % 2 === 0,
        });
      }
    };

    function drawPetals() {
      ctx.clearRect(0, 0, width, height);
      petals.forEach((p) => {
        p.y += p.speedY;
        p.x += p.drift + Math.sin(p.angle) * 0.35;
        p.angle += p.spin;
        if (p.y > height + 16) {
          p.y = -16;
          p.x = Math.random() * width;
        }
        if (p.x > width + 16) p.x = -16;
        if (p.x < -16) p.x = width + 16;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const b = burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.12;
        b.vx *= 0.99;
        b.angle += b.spin;
        b.life -= b.decay;
        if (b.life <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.fillStyle = b.color;
        ctx.beginPath();
        if (b.isGold) {
          ctx.arc(0, 0, b.r * 0.65, 0, Math.PI * 2);
        } else {
          ctx.ellipse(0, 0, b.r, b.r * 0.52, 0, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(drawPetals);
    }
    drawPetals();
  }
})();
