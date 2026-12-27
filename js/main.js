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
    document.title = `${cfg.groom.firstName} & ${cfg.bride.firstName} — Wedding Invitation`;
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
    const ganeshSlot = document.getElementById("ganeshSlot");
    if (ganeshSlot && cfg.assets.ganeshImage) {
      ganeshSlot.insertAdjacentHTML(
        "afterbegin",
        `<span class="ganesh-chakra-glow" aria-hidden="true"></span>
         <svg class="ganesh-spin-chakra-outer" viewBox="0 0 280 280" fill="none" aria-hidden="true">
           <g stroke="#c99247" stroke-width="1" fill="rgba(228, 182, 104, 0.1)" opacity="0.82">
             ${Array.from({ length: 32 }, (_, i) => `<path d="M140 8 Q146 16 140 22 Q134 16 140 8 Z" transform="rotate(${i * 11.25} 140 140)"/>`).join("")}
           </g>
           <g fill="rgba(201, 146, 71, 0.28)" stroke="#a86d28" stroke-width="1" opacity="0.92">
             ${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45} 140 140)"><path d="M140 2 L145 10 L140 15 L135 10 Z"/><circle cx="140" cy="18" r="2.2" fill="#d96b38"/></g>`).join("")}
           </g>
           <circle cx="140" cy="140" r="120" stroke="#c99247" stroke-width="0.9" stroke-dasharray="2 5" opacity="0.68"/>
           <circle cx="140" cy="140" r="133" stroke="#c99247" stroke-width="0.7" opacity="0.35"/>
         </svg>
         <svg class="ganesh-spin-chakra" viewBox="0 0 240 240" fill="none" aria-hidden="true">
           <g fill="rgba(201, 146, 71, 0.16)" stroke="#c99247" stroke-width="0.95" opacity="0.88">
             ${Array.from({ length: 24 }, (_, i) => `<path d="M120 3 Q125 9 120 14 Q115 9 120 3 Z" transform="rotate(${i * 15} 120 120)"/>`).join("")}
           </g>
           <circle cx="120" cy="120" r="108" stroke="#c99247" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.88"/>
           <circle cx="120" cy="120" r="103" stroke="#c99247" stroke-width="0.8" opacity="0.45"/>
           <g stroke="#c99247" stroke-width="1.25" stroke-linecap="round" opacity="0.82">
             ${Array.from({ length: 24 }, (_, i) => `<line x1="120" y1="18" x2="120" y2="29" transform="rotate(${i * 15} 120 120)"/>`).join("")}
           </g>
           <g fill="#c99247" opacity="0.92">
             ${Array.from({ length: 24 }, (_, i) => `<circle cx="120" cy="23.5" r="1.8" transform="rotate(${i * 15 + 7.5} 120 120)"/>`).join("")}
           </g>
           <g fill="rgba(228, 182, 104, 0.35)" stroke="#c99247" stroke-width="0.9" opacity="0.85">
             ${Array.from({ length: 12 }, (_, i) => `<polygon points="120,28 123,32 120,36 117,32" transform="rotate(${i * 30} 120 120)"/>`).join("")}
           </g>
           <circle cx="120" cy="120" r="88" stroke="#c99247" stroke-width="1.15" opacity="0.65"/>
           <circle cx="120" cy="120" r="84" stroke="#c99247" stroke-width="0.7" stroke-dasharray="2 3" opacity="0.5"/>
         </svg>`
      );
    }
    applyImageSlot("peacockSlot", cfg.assets.peacockImage, "Royal Peacock Garden");
    const peacockSlot = document.getElementById("peacockSlot");
    if (peacockSlot && cfg.assets.peacockImage) {
      peacockSlot.insertAdjacentHTML(
        "beforeend",
        `<div class="peacock-living-fx" aria-hidden="true">
          <span class="peacock-perch-shadow peacock-shadow-left"></span>
          <span class="peacock-perch-shadow peacock-shadow-right"></span>
          <div class="peacock-actor peacock-actor-left">
            <div class="peacock-flight-y">
              <svg class="peacock-flap-wings" viewBox="0 0 120 80" fill="none">
                <defs>
                  <linearGradient id="pwWingBack" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#22557d" stop-opacity="0.72"/>
                    <stop offset="60%" stop-color="#2f7e6e" stop-opacity="0.68"/>
                    <stop offset="100%" stop-color="#d4be96" stop-opacity="0.45"/>
                  </linearGradient>
                  <linearGradient id="pwWingFront" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#1e4b73" stop-opacity="0.88"/>
                    <stop offset="48%" stop-color="#2f856e" stop-opacity="0.82"/>
                    <stop offset="82%" stop-color="#cfb484" stop-opacity="0.75"/>
                    <stop offset="100%" stop-color="#f2dec0" stop-opacity="0.5"/>
                  </linearGradient>
                </defs>
                <path class="pw-wing-b" d="M74 48 Q56 16 20 12 L27 20 L16 21 L26 28 L18 32 Q36 44 74 48 Z" fill="url(#pwWingBack)"/>
                <path class="pw-wing-f" d="M72 50 Q50 20 12 22 L22 29 L11 32 L24 38 L16 42 Q40 50 72 50 Z" fill="url(#pwWingFront)"/>
                <path d="M68 48 Q46 30 22 30 M66 49 Q44 37 24 38" stroke="#e9d2aa" stroke-width="0.8" opacity="0.65"/>
              </svg>
              <img class="peacock-sprite-flying" src="assets/images/peacock-flying.webp" alt="" />
              <img class="peacock-sprite-perched" src="assets/images/peacock-cutout.png" alt="" />
            </div>
          </div>
          <div class="peacock-actor peacock-actor-right">
            <div class="peacock-flight-y">
              <svg class="peacock-flap-wings" viewBox="0 0 120 80" fill="none">
                <path class="pw-wing-b" d="M74 48 Q56 16 20 12 L27 20 L16 21 L26 28 L18 32 Q36 44 74 48 Z" fill="url(#pwWingBack)"/>
                <path class="pw-wing-f" d="M72 50 Q50 20 12 22 L22 29 L11 32 L24 38 L16 42 Q40 50 72 50 Z" fill="url(#pwWingFront)"/>
                <path d="M68 48 Q46 30 22 30 M66 49 Q44 37 24 38" stroke="#e9d2aa" stroke-width="0.8" opacity="0.65"/>
              </svg>
              <img class="peacock-sprite-flying" src="assets/images/peacock-flying.webp" alt="" />
              <img class="peacock-sprite-perched" src="assets/images/peacock-cutout.png" alt="" />
            </div>
          </div>
          <span class="peacock-sparkle" style="--x:28%;--y:62%;--d:3.2s;--delay:0s;"></span>
          <span class="peacock-sparkle" style="--x:33%;--y:72%;--d:3.8s;--delay:1.1s;"></span>
          <span class="peacock-sparkle" style="--x:67%;--y:60%;--d:3.5s;--delay:0.6s;"></span>
          <span class="peacock-sparkle" style="--x:72%;--y:74%;--d:4.1s;--delay:1.7s;"></span>
          <svg class="flying-bird flying-bird-1" viewBox="0 0 64 36" fill="none">
            <path class="bird-wing-back" d="M30 18 Q18 2 4 10 Q16 14 26 20 Z" fill="#1f6e62" opacity="0.82"/>
            <path d="M22 20 Q34 15 44 19 Q50 14 55 15 Q51 19 46 21 Q36 25 22 23 L10 28 L16 22 Z" fill="#1f4e78"/>
            <path class="bird-wing-front" d="M28 19 Q16 4 2 14 Q16 18 26 21 Z" fill="#2d8f72"/>
            <circle cx="51" cy="15.5" r="0.9" fill="#fdf4e8"/>
          </svg>
          <svg class="flying-bird flying-bird-2" viewBox="0 0 64 36" fill="none">
            <path class="bird-wing-back" d="M30 18 Q18 2 4 10 Q16 14 26 20 Z" fill="#1f6e62" opacity="0.82"/>
            <path d="M22 20 Q34 15 44 19 Q50 14 55 15 Q51 19 46 21 Q36 25 22 23 L10 28 L16 22 Z" fill="#1f4e78"/>
            <path class="bird-wing-front" d="M28 19 Q16 4 2 14 Q16 18 26 21 Z" fill="#2d8f72"/>
            <circle cx="51" cy="15.5" r="0.9" fill="#fdf4e8"/>
          </svg>
          <div class="bird-flock-wrap bird-flock-left">
            ${[
              { x: 0, y: 18, s: 23, d: 0 },
              { x: -24, y: 8, s: 20, d: 0.2 },
              { x: -22, y: 30, s: 20, d: 0.45 },
              { x: -46, y: 2, s: 18, d: 0.1 },
              { x: -44, y: 40, s: 18, d: 0.6 },
              { x: -68, y: -4, s: 16, d: 0.35 },
              { x: -66, y: 48, s: 16, d: 0.75 },
              { x: -90, y: 4, s: 15, d: 0.5 },
              { x: -88, y: 54, s: 15, d: 0.25 },
              { x: -110, y: 12, s: 14, d: 0.65 },
              { x: -108, y: 60, s: 14, d: 0.4 },
            ]
              .map(
                (b, i) => `<svg class="flock-bird" style="--fx:${b.x}px;--fy:${b.y}px;--fs:${b.s}px;--fd:${b.d}s;" viewBox="0 0 36 20" fill="none">
                  <path class="flock-wing" d="M2 13 Q9 2 18 11 Q27 2 34 13 Q26 10 18 14 Q10 10 2 13 Z" fill="${i % 2 === 0 ? "#0d3b66" : "#1b6b54"}" stroke="#e8a838" stroke-width="0.7"/>
                  <ellipse cx="18" cy="13" rx="3.2" ry="1.6" fill="#0b2d4d"/>
                </svg>`
              )
              .join("")}
          </div>
          <div class="bird-flock-wrap bird-flock-right">
            ${[
              { x: 0, y: 22, s: 21, d: 0.15 },
              { x: -22, y: 12, s: 18, d: 0.35 },
              { x: -20, y: 32, s: 18, d: 0.55 },
              { x: -42, y: 4, s: 16, d: 0.2 },
              { x: -40, y: 42, s: 16, d: 0.7 },
              { x: -64, y: -2, s: 15, d: 0.4 },
              { x: -62, y: 50, s: 15, d: 0.1 },
              { x: -84, y: 6, s: 14, d: 0.6 },
              { x: -82, y: 56, s: 14, d: 0.3 },
              { x: -104, y: 14, s: 13, d: 0.5 },
            ]
              .map(
                (b, i) => `<svg class="flock-bird" style="--fx:${b.x}px;--fy:${b.y}px;--fs:${b.s}px;--fd:${b.d}s;" viewBox="0 0 36 20" fill="none">
                  <path class="flock-wing" d="M2 13 Q9 2 18 11 Q27 2 34 13 Q26 10 18 14 Q10 10 2 13 Z" fill="${i % 2 === 0 ? "#641d2d" : "#b54524"}" stroke="#f2b84b" stroke-width="0.7"/>
                  <ellipse cx="18" cy="13" rx="3.2" ry="1.6" fill="#4e141f"/>
                </svg>`
              )
              .join("")}
          </div>
        </div>`
      );

      // Idea 1 + 2: Scroll-replay, tap-to-fly, and alternate gentle flutter every ~12s
      const leftActor = peacockSlot.querySelector(".peacock-actor-left");
      const rightActor = peacockSlot.querySelector(".peacock-actor-right");
      let peacockInView = false;
      let flutterToggle = false;
      let flutterTimer = null;
      let flutterEndTimer = null;

      function triggerPeacockFlyIn() {
        clearTimeout(flutterTimer);
        clearTimeout(flutterEndTimer);
        peacockSlot.classList.remove("is-flying-in");
        if (leftActor) leftActor.classList.remove("is-fluttering");
        if (rightActor) rightActor.classList.remove("is-fluttering");
        void peacockSlot.offsetWidth;
        peacockSlot.classList.add("is-flying-in");
        scheduleNextFlutter(9500);
      }

      function scheduleNextFlutter(delayMs = 7500) {
        clearTimeout(flutterTimer);
        flutterTimer = setTimeout(() => {
          if (peacockInView && !document.hidden) {
            const actor = flutterToggle ? rightActor : leftActor;
            flutterToggle = !flutterToggle;
            if (actor) {
              actor.classList.remove("is-fluttering");
              void actor.offsetWidth;
              actor.classList.add("is-fluttering");
              clearTimeout(flutterEndTimer);
              flutterEndTimer = setTimeout(() => actor.classList.remove("is-fluttering"), 3400);
            }
          }
          scheduleNextFlutter(7500);
        }, delayMs);
      }

      if ("IntersectionObserver" in window) {
        const pkObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !peacockInView) {
                peacockInView = true;
                triggerPeacockFlyIn();
              } else if (!entry.isIntersecting && peacockInView) {
                peacockInView = false;
                peacockSlot.classList.remove("is-flying-in");
              }
            });
          },
          { threshold: 0.25 }
        );
        pkObs.observe(peacockSlot);
      } else {
        peacockInView = true;
        triggerPeacockFlyIn();
      }

      peacockSlot.addEventListener("click", triggerPeacockFlyIn);
    }
    applyImageSlot("footerArtSlot", cfg.assets.footerImage, "Royal Elephants");
    const footerSlot = document.getElementById("footerArtSlot");
    if (footerSlot && cfg.assets.footerImage) {
      footerSlot.insertAdjacentHTML(
        "beforeend",
        `<div class="footer-living-fx" aria-hidden="true">
          <span class="fx-lotus-halo"></span>
          <span class="fx-water-shimmer"></span>
          <svg class="lake-swan lake-swan-1" viewBox="0 0 90 68" fill="none">
            <defs>
              <linearGradient id="swanRealBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fffdf8"/>
                <stop offset="52%" stop-color="#f5e7d3"/>
                <stop offset="100%" stop-color="#cfa984"/>
              </linearGradient>
              <linearGradient id="swanWingShade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fffbf2"/>
                <stop offset="70%" stop-color="#ecd4b7"/>
                <stop offset="100%" stop-color="#b98f68"/>
              </linearGradient>
              <linearGradient id="swanReflect" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#f5e7d3" stop-opacity="0.38"/>
                <stop offset="100%" stop-color="#f5e7d3" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <path d="M18 46 Q28 54 46 53 Q55 53 56 61 Q54 65 50 61 Q48 56 44 55 Q30 55 18 46 Z" fill="url(#swanReflect)"/>
            <ellipse cx="42" cy="45" rx="26" ry="2.8" stroke="#fff7e2" stroke-width="0.7" opacity="0.5"/>
            <ellipse cx="42" cy="45" rx="33" ry="3.8" stroke="#f7dfc0" stroke-width="0.5" opacity="0.32"/>
            <path d="M14 41 Q20 26 35 27 Q49 26 54 36 Q55 43 42 44 L18 44 Z" fill="url(#swanRealBody)"/>
            <path d="M18 37 Q27 23 43 29 Q48 34 40 39 Q28 41 18 37 Z" fill="url(#swanWingShade)"/>
            <path d="M22 33 Q31 26 41 31" stroke="#b98f68" stroke-width="0.6" opacity="0.55"/>
            <path d="M24 36 Q32 31 40 35" stroke="#b98f68" stroke-width="0.5" opacity="0.45"/>
            <path d="M49 38 Q54 27 52 17 Q51 10 57 9 Q62 9 62 13 Q60 14.5 57 14 Q55.5 19 57 29 Q57 39 50 42 Z" fill="url(#swanRealBody)"/>
            <path d="M52 17 Q54 25 53 35" stroke="#cfa984" stroke-width="1" opacity="0.45"/>
            <path d="M62 11.5 L68.5 13 L62 14.2 Z" fill="#d96a38"/>
            <path d="M61 11.5 Q62.5 11 63.5 12" stroke="#5a2614" stroke-width="0.8"/>
            <circle cx="59.2" cy="11.6" r="0.9" fill="#2c1714"/>
          </svg>
          <svg class="lake-swan lake-swan-2" viewBox="0 0 90 68" fill="none">
            <path d="M18 46 Q28 54 46 53 Q55 53 56 61 Q54 65 50 61 Q48 56 44 55 Q30 55 18 46 Z" fill="url(#swanReflect)"/>
            <ellipse cx="42" cy="45" rx="24" ry="2.5" stroke="#fff7e2" stroke-width="0.65" opacity="0.45"/>
            <path d="M14 41 Q20 26 35 27 Q49 26 54 36 Q55 43 42 44 L18 44 Z" fill="url(#swanRealBody)"/>
            <path d="M18 37 Q27 23 43 29 Q48 34 40 39 Q28 41 18 37 Z" fill="url(#swanWingShade)"/>
            <path d="M49 38 Q54 27 52 17 Q51 10 57 9 Q62 9 62 13 Q60 14.5 57 14 Q55.5 19 57 29 Q57 39 50 42 Z" fill="url(#swanRealBody)"/>
            <path d="M62 11.5 L68.5 13 L62 14.2 Z" fill="#d96a38"/>
            <circle cx="59.2" cy="11.6" r="0.9" fill="#2c1714"/>
          </svg>
          <svg class="lake-sub-fish lake-sub-fish-1" viewBox="0 0 60 28" fill="none">
            <path d="M16 14 Q28 6 46 13 Q51 14 46 15 Q28 22 16 14 Z" fill="url(#koiReal)"/>
            <path class="sub-fish-tail" d="M17 14 L5 7 L9 14 L5 21 Z" fill="#e56b38" opacity="0.85"/>
            <circle cx="42" cy="13" r="1" fill="#2c1714" opacity="0.7"/>
          </svg>
          <svg class="lake-sub-fish lake-sub-fish-2" viewBox="0 0 60 28" fill="none">
            <path d="M16 14 Q28 6 46 13 Q51 14 46 15 Q28 22 16 14 Z" fill="url(#koiReal)"/>
            <path class="sub-fish-tail" d="M17 14 L5 7 L9 14 L5 21 Z" fill="#e56b38" opacity="0.85"/>
            <circle cx="42" cy="13" r="1" fill="#2c1714" opacity="0.7"/>
          </svg>
          <svg class="lake-sub-fish lake-sub-fish-3" viewBox="0 0 60 28" fill="none">
            <path d="M16 14 Q28 7 45 13 Q50 14 45 15 Q28 21 16 14 Z" fill="#d99a48"/>
            <path class="sub-fish-tail" d="M17 14 L6 8 L10 14 L6 20 Z" fill="#c98032" opacity="0.85"/>
          </svg>
          <svg class="lake-sub-fish lake-sub-fish-4" viewBox="0 0 60 28" fill="none">
            <path d="M16 14 Q28 7 45 13 Q50 14 45 15 Q28 21 16 14 Z" fill="#e57a48"/>
            <path class="sub-fish-tail" d="M17 14 L6 8 L10 14 L6 20 Z" fill="#c95a2b" opacity="0.85"/>
          </svg>
          <svg class="lake-fish lake-fish-1" viewBox="0 0 60 30" fill="none">
            <defs>
              <linearGradient id="koiReal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ffd573"/>
                <stop offset="50%" stop-color="#e56b38"/>
                <stop offset="100%" stop-color="#a82a24"/>
              </linearGradient>
            </defs>
            <path d="M14 15 Q28 5 46 13 Q52 15 46 17 Q28 25 14 15 Z" fill="url(#koiReal)"/>
            <path d="M15 15 L4 7 L9 15 L4 23 Z" fill="#e88248" opacity="0.82"/>
            <path d="M27 9 Q32 4 36 9" fill="#ffd573" opacity="0.78"/>
            <path d="M24 12 Q27 15 24 18 M32 11 Q35 15 32 19" stroke="#7d2219" stroke-width="0.6" opacity="0.45"/>
            <circle cx="42" cy="13.5" r="1.2" fill="#fffaf0"/>
            <circle cx="42.3" cy="13.5" r="0.6" fill="#2c1714"/>
          </svg>
          <svg class="lake-fish lake-fish-2" viewBox="0 0 60 30" fill="none">
            <path d="M14 15 Q28 5 46 13 Q52 15 46 17 Q28 25 14 15 Z" fill="url(#koiReal)"/>
            <path d="M15 15 L4 7 L9 15 L4 23 Z" fill="#e88248" opacity="0.82"/>
            <circle cx="42" cy="13.5" r="1.2" fill="#fffaf0"/>
            <circle cx="42.3" cy="13.5" r="0.6" fill="#2c1714"/>
          </svg>
          <svg class="lake-diya lake-diya-1" viewBox="0 0 40 36" fill="none">
            <defs>
              <radialGradient id="diyaWaterGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#ffd978" stop-opacity="0.6"/>
                <stop offset="100%" stop-color="#ffd978" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <ellipse cx="20" cy="27" rx="17" ry="6" fill="url(#diyaWaterGlow)"/>
            <ellipse cx="20" cy="26" rx="13" ry="3.5" fill="#4f7b46" opacity="0.88"/>
            <path d="M12 22 Q20 26 28 22 Q25 27 20 27 Q15 27 12 22 Z" fill="#cf8e38"/>
            <path class="diya-tiny-flame" d="M20 9 C23 14 23 18 20 21 C17 18 17 14 20 9 Z" fill="#ffbf42"/>
            <path class="diya-tiny-flame" d="M20 13 C21.5 16 21.5 18.5 20 20 C18.5 18.5 18.5 16 20 13 Z" fill="#fff7c8"/>
          </svg>
          <svg class="lake-diya lake-diya-2" viewBox="0 0 40 36" fill="none">
            <ellipse cx="20" cy="27" rx="17" ry="6" fill="url(#diyaWaterGlow)"/>
            <ellipse cx="20" cy="26" rx="13" ry="3.5" fill="#4f7b46" opacity="0.88"/>
            <path d="M12 22 Q20 26 28 22 Q25 27 20 27 Q15 27 12 22 Z" fill="#cf8e38"/>
            <path class="diya-tiny-flame" d="M20 9 C23 14 23 18 20 21 C17 18 17 14 20 9 Z" fill="#ffbf42"/>
            <path class="diya-tiny-flame" d="M20 13 C21.5 16 21.5 18.5 20 20 C18.5 18.5 18.5 16 20 13 Z" fill="#fff7c8"/>
          </svg>
          <span class="lake-splash" style="--x:46%;--y:82%;--d:2.6s;--delay:0s;"></span>
          <span class="lake-splash" style="--x:53%;--y:84%;--d:3.1s;--delay:1.2s;"></span>
          <span class="lake-ripple" style="--x:48%;--y:85%;--d:3.4s;--delay:0.4s;"></span>
          <span class="lake-ripple" style="--x:51%;--y:87%;--d:3.8s;--delay:1.8s;"></span>
          <span class="fx-firefly" style="--x:22%;--y:64%;--d:4.6s;--delay:0s;"></span>
          <span class="fx-firefly" style="--x:38%;--y:52%;--d:5.4s;--delay:1.2s;"></span>
          <span class="fx-firefly" style="--x:50%;--y:46%;--d:4.2s;--delay:0.5s;"></span>
          <span class="fx-firefly" style="--x:64%;--y:56%;--d:5.1s;--delay:2.1s;"></span>
          <span class="fx-firefly" style="--x:78%;--y:62%;--d:4.8s;--delay:0.9s;"></span>
        </div>`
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

  function escapeIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  // Helper to download a single event .ics calendar invite
  function downloadEventIcs(ev) {
    const start = new Date(ev.dateISO || cfg.weddingDateISO);
    const hours = ev.durationHours || 4;
    const end = new Date(start.getTime() + hours * 60 * 60 * 1000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const summary = `${cfg.groom.firstName} & ${cfg.bride.firstName} — ${ev.title}`;
    const location = `${ev.venue}${ev.address ? ", " + ev.address : ""}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Royal Wedding Invitation//EN",
      "BEGIN:VEVENT",
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `LOCATION:${escapeIcsText(location)}`,
      `DESCRIPTION:${escapeIcsText(ev.note || "Join us to celebrate!")}`,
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

  // Render Travel, GPS Mini-Map Cards, Baraat Route & Quick Host Contacts
  const travelGrid = document.getElementById("travelGrid");
  const routeBar = document.getElementById("routeBar");
  const contactsRow = document.getElementById("contactsRow");

  function miniMapGraphicSvg(loc, idx) {
    const isBride = idx === 1;
    const roadPath = isBride
      ? "M-6,96 C22,82 36,64 56,56 C78,48 92,32 126,18"
      : "M-6,22 C24,38 42,58 64,62 C88,66 102,82 126,98";
    const roadAlt = isBride
      ? "M20,-6 C34,26 42,46 54,126"
      : "M96,-6 C82,28 74,48 56,126";
    const riverPath = isBride
      ? "M-8,46 C22,36 42,68 74,60 C98,54 114,42 128,48"
      : "M-8,82 C20,74 44,92 78,76 C100,66 114,72 128,64";
    return `<svg viewBox="0 0 120 120" class="mini-map-svg" aria-hidden="true">
      <rect width="120" height="120" fill="#f3e1c7"/>
      <path d="M0,30 H120 M0,60 H120 M0,90 H120 M30,0 V120 M60,0 V120 M90,0 V120" stroke="#e4cda9" stroke-width="0.7" opacity="0.65"/>
      <path d="${riverPath}" fill="none" stroke="#c8d6d2" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
      <path d="${roadAlt}" fill="none" stroke="#fff8ec" stroke-width="4" stroke-linecap="round"/>
      <path d="${roadAlt}" fill="none" stroke="#d9b682" stroke-width="1" stroke-dasharray="3 3"/>
      <path d="${roadPath}" fill="none" stroke="#fff9ee" stroke-width="5.5" stroke-linecap="round"/>
      <path d="${roadPath}" fill="none" stroke="#c99247" stroke-width="1.3" stroke-dasharray="4 3"/>
      <circle cx="60" cy="58" r="18" fill="rgba(168,68,42,0.12)"/>
      <circle cx="60" cy="58" r="10" fill="rgba(168,68,42,0.2)"/>
      <path d="M60,34 C51.5,34 45,40.4 45,48.6 C45,59.5 60,72 60,72 C60,72 75,59.5 75,48.6 C75,40.4 68.5,34 60,34 Z" fill="#8b2626" stroke="#fff6ea" stroke-width="2"/>
      <circle cx="60" cy="48.5" r="5" fill="#f5c976"/>
      <rect x="22" y="84" width="76" height="20" rx="10" fill="rgba(255,248,236,0.94)" stroke="#d9b682" stroke-width="0.9"/>
      <text x="60" y="97.5" text-anchor="middle" font-size="9.5" font-weight="600" fill="#641d2d" font-family="Montserrat, sans-serif">${loc.pinLabel || ""}</text>
    </svg>`;
  }

  if (cfg.travelStay) {
    if (travelGrid && Array.isArray(cfg.travelStay.locations) && cfg.travelStay.locations.length) {
      travelGrid.innerHTML = cfg.travelStay.locations
        .map(
          (loc, idx) => `
          <a href="${loc.mapUrl}" target="_blank" rel="noopener noreferrer" class="map-loc-card" data-loc-idx="${idx}">
            <div class="mini-map-thumb">
              ${miniMapGraphicSvg(loc, idx)}
            </div>
            <div class="map-loc-body">
              <span class="map-loc-badge">${loc.badge}</span>
              <h3>${loc.title}</h3>
              <p class="map-loc-sub">${loc.subtitle}</p>
              <small class="map-loc-events">${loc.eventsNote}</small>
              <span class="map-loc-cta">📍 Open Map →</span>
            </div>
          </a>`
        )
        .join("");
    } else if (travelGrid && Array.isArray(cfg.travelStay.items)) {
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
    if (routeBar && cfg.travelStay.routeUrl) {
      routeBar.innerHTML = `
        <a id="baraatRouteBtn" href="${cfg.travelStay.routeUrl}" target="_blank" rel="noopener noreferrer" class="route-pill-btn">
          🗺️ ${cfg.travelStay.routeLabel || "View Baraat Route"} →
        </a>
        ${cfg.travelStay.transitNote ? `<p id="transitNote" class="transit-note">${cfg.travelStay.transitNote}</p>` : ""}
      `;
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
  const heroScrollCue = document.querySelector(".hero-scroll-cue");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  let heroParallaxY = 0;
  let heroTiltRx = 0;
  let heroTiltRy = 0;

  function applyHeroArtTransform() {
    if (!heroArtLayer) return;
    if (heroParallaxY === 0 && heroTiltRx === 0 && heroTiltRy === 0) {
      heroArtLayer.style.transform = "";
      return;
    }
    heroArtLayer.style.transform = `translate3d(0, ${heroParallaxY.toFixed(1)}px, 0) perspective(900px) rotateX(${heroTiltRx.toFixed(2)}deg) rotateY(${heroTiltRy.toFixed(2)}deg)`;
  }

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

    // Floating scroll-to-top button & hero scroll cue fade-out
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-visible", scrollY > 560);
    }
    if (heroScrollCue) {
      heroScrollCue.classList.toggle("is-scrolled-past", scrollY > 40);
    }

    if (reducedMotion) return;

    // Gentle Hero Parallax Depth (GPU translate3d only — only once user actually scrolls)
    if (heroSection && scrollY > 0) {
      const heroH = heroSection.offsetHeight || 760;
      if (scrollY <= heroH * 1.15) {
        heroParallaxY = scrollY * 0.14;
        applyHeroArtTransform();
        if (heroText) heroText.style.transform = `translate3d(0, ${(scrollY * 0.28).toFixed(1)}px, 0)`;
        if (heroToran) heroToran.style.transform = `translate3d(0, ${(scrollY * -0.06).toFixed(1)}px, 0)`;
      }
    } else if (heroSection && scrollY === 0 && heroText && heroArtLayer && heroToran) {
      heroParallaxY = 0;
      applyHeroArtTransform();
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
        `SUMMARY:${escapeIcsText(title)}`,
        `LOCATION:${escapeIcsText(`${cfg.venueShort}, ${cfg.venueFullAddress}`)}`,
        `DESCRIPTION:${escapeIcsText(`Join us to celebrate the wedding of ${cfg.groom.firstName} & ${cfg.bride.firstName}!`)}`,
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
  // 10b. EN | हिंदी Full-Card Language Toggle + WhatsApp RSVP Builder
  // --------------------------------------------------------------------------
  const langToggle = document.getElementById("langToggle");
  const groomName = (cfg.groom && cfg.groom.firstName) || "Ram Pujan";
  const brideName = (cfg.bride && cfg.bride.firstName) || "Rakhi";

  const hiData = {
    groomFirst: "राम पूजन",
    brideFirst: "राखी",
    groomParents: "श्री श्याम लाल पंडित जी के सुपुत्र",
    brideParents: "श्री उमेश पंडित एवं श्रीमती मधु देवी की सुपुत्री",
    hostsHeading: "श्री श्याम लाल पंडित एवं समस्त परिवार",
    invitationIntro: "ईश्वर की असीम कृपा एवं बुजुर्गों के आशीर्वाद से, आप सपरिवार अपने सुपुत्र के शुभ विवाह समारोह में सादर आमंत्रित हैं",
    weddingDateDisplay: "सोमवार, 1 मार्च 2027",
    weddingTimeDisplay: "सायं 7:00 बजे से",
    venueShort: "अरैला, दरभंगा, बिहार",
    venueFullAddress: "ग्राम एवं पोस्ट अरैला, हनुमान नगर, दरभंगा, बिहार 847106",
    baraatDeparture: "हीरापट्टी, राजनगर, मधुबनी",
    baraatTimeNote: "सायं अरैला, दरभंगा हेतु प्रस्थान",
    eldersHeading: "दोनों परिवारों के बुजुर्ग — मधुबनी एवं दरभंगा",
    elders: [
      { names: "स्व. श्री राम लखन पंडित", relation: "राम पूजन के दादाजी · हीरापट्टी, मधुबनी" },
      { names: "दोनों परिवारों के बुजुर्ग एवं शुभचिंतक", relation: "हीरापट्टी (मधुबनी) एवं अरैला (दरभंगा)" },
    ],
    storyParagraphs: [
      "हमारे परिवार को अत्यंत हर्ष है कि हम आपको एवं आपके प्रियजनों को राम पूजन एवं राखी के शुभ विवाह समारोह में सादर आमंत्रित कर रहे हैं।",
    ],
    events: [
      {
        date: "शनिवार, 27 फरवरी 2027",
        title: "मटकोर",
        time: "प्रातः 9:00 बजे से",
        venue: "हीरापट्टी, राजनगर",
        address: "मधुबनी, बिहार 847235",
        note: "निवास स्थान पर पारंपरिक मटकोर पूजन।",
        timings: [],
      },
      {
        date: "रविवार, 28 फरवरी 2027",
        title: "हल्दी एवं मेहंदी",
        time: "प्रातः 11:00 बजे से",
        venue: "हीरापट्टी, राजनगर",
        address: "मधुबनी, बिहार 847235",
        note: "निवास स्थान पर हल्दी एवं मेहंदी की रस्म।",
        timings: [],
      },
      {
        date: "सोमवार, 1 मार्च 2027",
        title: "शुभ विवाह",
        time: "सायं 7:00 बजे से",
        venue: "अरैला, हनुमान नगर",
        address: "दरभंगा, बिहार 847106",
        note: "हीरापट्टी (मधुबनी) से अरैला (दरभंगा) बारात प्रस्थान।",
        timings: [
          { time: "सायं 7:00", label: "बारात प्रस्थान (हीरापट्टी)" },
          { time: "रात्रि 8:30", label: "वरमाला (अरैला)" },
          { time: "रात्रि 10:00", label: "शुभ फेरे" },
          { time: "प्रातः", label: "विदाई" },
        ],
      },
    ],
    travelHeading: "यात्रा एवं संपर्क",
    travelLead: "सही स्थान, बारात मार्ग एवं संपर्क जानकारी।",
    locations: [
      {
        badge: "वर का निवास",
        title: "हीरापट्टी, राजनगर",
        subtitle: "मधुबनी, बिहार 847235",
        eventsNote: "मटकोर · हल्दी-मेहंदी · बारात प्रस्थान",
        pinLabel: "हीरापट्टी",
      },
      {
        badge: "विवाह स्थल",
        title: "अरैला, दरभंगा",
        subtitle: "हनुमान नगर, बिहार 847106",
        eventsNote: "शुभ विवाह · 1 मार्च 2027",
        pinLabel: "अरैला",
      },
    ],
    routeLabel: "बारात मार्ग देखें (हीरापट्टी → अरैला)",
    transitNote: "✈️ दरभंगा एयरपोर्ट · 🚆 दरभंगा जं. · मधुबनी / राजनगर",
    contactNames: ["श्री श्याम लाल पंडित"],
    contactRoles: ["वर के पिता · हीरापट्टी, मधुबनी"],
  };

  window.WEDDING_HI = hiData;
  window.WEDDING_LANG = "en";

  const translations = {
    en: {
      btn: "हिंदी",
      coverLabel: "WEDDING INVITATION",
      coverCta: "TAP ANYWHERE TO UNROLL",
      scrollCue: "SCROLL DOWN",
      navWelcome: "Welcome",
      navBlessings: "Family & Blessings",
      navCountdown: "Save the Date",
      navStory: "Invitation Note",
      navEvents: "Wedding Events",
      navTravel: "Travel & Contact",
      weds: "weds",
      eldersEyebrow: "WITH THE BLESSINGS OF",
      viewInviteBtn: "VIEW INVITATION ↓",
      countdownEyebrow: "save the date",
      countdownTitle: "Counting the days",
      countdownSub: "to The Wedding",
      cdDays: "DAYS",
      cdHours: "HOURS",
      cdMinutes: "MINUTES",
      cdSeconds: "SECONDS",
      gtkHeading: "Good to know",
      gtkWhen: "When",
      gtkWhere: "Where",
      gtkBaraat: "Baraat",
      addCalendarBtn: "+ Add to Calendar",
      viewLocationBtn: "VIEW LOCATION →",
      unionEyebrow: "wedding invitation",
      doorOpenBtn: "TAP TO OPEN",
      eventsEyebrow: "wedding schedule",
      eventsTitle: "Wedding Events",
      eventsLead: "Please join us for the ceremonies below",
      travelEyebrow: "helpful information",
      travelTitle: "Travel & Contact",
      thanksEyebrow: "with warm regards",
      thanksTitle: "Thank you",
      thanksCopy: "We look forward to welcoming you and your family.",
      andWord: "and",
      shareEyebrow: "SHARE THIS INVITATION",
      footerCredit: "With blessings & warm regards · Shri Shyam Lal Pandit & Family (Hirapatti, Madhubani)",
    },
    hi: {
      btn: "EN",
      coverLabel: "विवाह निमंत्रण",
      coverCta: "निमंत्रण खोलने के लिए टैप करें",
      scrollCue: "नीचे स्क्रॉल करें",
      navWelcome: "स्वागत",
      navBlessings: "परिवार एवं आशीर्वाद",
      navCountdown: "शुभ तिथि",
      navStory: "निमंत्रण संदेश",
      navEvents: "विवाह कार्यक्रम",
      navTravel: "यात्रा एवं संपर्क",
      weds: "संग",
      eldersEyebrow: "सपरिवार आशीर्वाद सहित",
      viewInviteBtn: "निमंत्रण देखें ↓",
      countdownEyebrow: "शुभ तिथि",
      countdownTitle: "शेष समय",
      countdownSub: "शुभ विवाह तक",
      cdDays: "दिन",
      cdHours: "घंटे",
      cdMinutes: "मिनट",
      cdSeconds: "सेकंड",
      gtkHeading: "महत्वपूर्ण जानकारी",
      gtkWhen: "कब",
      gtkWhere: "स्थान",
      gtkBaraat: "बारात",
      addCalendarBtn: "+ कैलेंडर में जोड़ें",
      viewLocationBtn: "स्थान देखें →",
      unionEyebrow: "शुभ विवाह निमंत्रण",
      doorOpenBtn: "खोलने के लिए टैप करें",
      eventsEyebrow: "मांगलिक कार्यक्रम",
      eventsTitle: "विवाह कार्यक्रम",
      eventsLead: "सभी कार्यक्रमों में सादर आमंत्रित हैं",
      travelEyebrow: "उपयोगी जानकारी",
      travelTitle: "यात्रा एवं संपर्क",
      thanksEyebrow: "सप्रेम एवं सादर",
      thanksTitle: "धन्यवाद",
      thanksCopy: "आपकी गरिमामयी उपस्थिति एवं आशीर्वाद की प्रतीक्षा में।",
      andWord: "एवं",
      shareEyebrow: "यह निमंत्रण साझा करें",
      footerCredit: "सप्रेम एवं सादर · श्री श्याम लाल पंडित एवं परिवार (हीरापट्टी, मधुबनी)",
    },
  };

  let currentLang = "en";

  function applyLanguage(lang) {
    currentLang = lang;
    window.WEDDING_LANG = lang;
    const dict = translations[lang];
    const isHi = lang === "hi";
    if (langToggle) langToggle.textContent = dict.btn;
    document.documentElement.lang = lang;

    // 1. Static [data-i18n] keys
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    // 2. [data-bind] dynamic values
    const bindOverrides = isHi
      ? {
          "groom.firstName": hiData.groomFirst,
          "bride.firstName": hiData.brideFirst,
          "groom.parents": hiData.groomParents,
          "bride.parents": hiData.brideParents,
          hostsHeading: hiData.hostsHeading,
          invitationIntro: hiData.invitationIntro,
          weddingDateDisplay: hiData.weddingDateDisplay,
          weddingTimeDisplay: hiData.weddingTimeDisplay,
          venueShort: hiData.venueShort,
          venueFullAddress: hiData.venueFullAddress,
          baraatDeparture: hiData.baraatDeparture,
          baraatTimeNote: hiData.baraatTimeNote,
          eldersHeading: hiData.eldersHeading,
          "travelStay.heading": hiData.travelHeading,
          "travelStay.lead": hiData.travelLead,
        }
      : {};
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (bindOverrides[key]) {
        el.textContent = bindOverrides[key];
      } else {
        const val = getByPath(cfg, key);
        if (typeof val === "string" && val.length) {
          if (val.includes("\n")) {
            el.innerHTML = val.split("\n").map((line) => line.replace(/</g, "&lt;")).join("<br/>");
          } else {
            el.textContent = val;
          }
        }
      }
    });

    // 3. Personalized guest greeting
    if (rawGuest) {
      const label = isHi
        ? `आदरणीय ${rawGuest}, आप सपरिवार सादर आमंत्रित हैं`
        : `Dear ${rawGuest}, you are cordially invited`;
      const cg = document.getElementById("guestGreetingCover");
      const hg = document.getElementById("guestGreetingHero");
      if (cg) cg.textContent = label;
      if (hg) hg.textContent = label;
    }

    // 4. Elders list
    if (eldersList && Array.isArray(cfg.elders)) {
      const list = isHi ? hiData.elders : cfg.elders;
      eldersList.innerHTML = list
        .map((elder) => `<div class="elder-item"><strong>${elder.names}</strong><span>${elder.relation}</span></div>`)
        .join("");
    }

    // 5. Invitation note paragraphs
    if (storyContainer && Array.isArray(cfg.storyParagraphs)) {
      const paras = isHi ? hiData.storyParagraphs : cfg.storyParagraphs;
      storyContainer.innerHTML = paras.map((p) => `<p>${p}</p>`).join("");
    }

    // 6. Event card localized text
    if (eventsContainer && Array.isArray(cfg.events)) {
      const cards = eventsContainer.querySelectorAll(".event-card");
      cards.forEach((card, i) => {
        const baseEv = cfg.events[i];
        const ev = isHi && hiData.events[i] ? hiData.events[i] : baseEv;
        if (!ev) return;
        const dateEl = card.querySelector(".event-date");
        const titleEl = card.querySelector(".event-title");
        const labels = card.querySelectorAll(".event-meta-label");
        const vals = card.querySelectorAll(".event-meta-val");
        if (dateEl) dateEl.textContent = ev.date;
        if (titleEl) titleEl.textContent = ev.title;
        if (labels[0]) labels[0].textContent = isHi ? "समय" : "Time";
        if (labels[1]) labels[1].textContent = isHi ? "स्थान" : "Venue";
        if (vals[0]) vals[0].innerHTML = `<strong>${ev.time}</strong>`;
        if (vals[1]) vals[1].innerHTML = `<strong>${ev.venue}</strong><small>${ev.address || ""}</small>`;
        const timingsWrap = card.querySelector(".event-timings");
        if (timingsWrap && Array.isArray(ev.timings) && ev.timings.length) {
          timingsWrap.innerHTML = ev.timings
            .map((t) => `<div class="event-timing-row"><span>${t.time}</span><span>${t.label}</span></div>`)
            .join("");
        }
        const noteEl = card.querySelector(".event-note");
        const mapBtn = card.querySelector(".event-map-btn");
        const calBtn = card.querySelector(".event-cal-btn");
        if (noteEl) noteEl.textContent = ev.note;
        if (mapBtn) mapBtn.textContent = isHi ? "स्थान देखें →" : "VIEW LOCATION →";
        if (calBtn) calBtn.textContent = isHi ? "+ कैलेंडर" : "+ CALENDAR";
      });
    }

    // 7. Travel GPS mini-map cards, route bar & contacts
    if (travelGrid && cfg.travelStay && Array.isArray(cfg.travelStay.locations)) {
      travelGrid.querySelectorAll(".map-loc-card").forEach((card, i) => {
        const base = cfg.travelStay.locations[i];
        const loc = isHi && hiData.locations[i] ? hiData.locations[i] : base;
        if (!loc) return;
        const badge = card.querySelector(".map-loc-badge");
        const h3 = card.querySelector("h3");
        const sub = card.querySelector(".map-loc-sub");
        const ev = card.querySelector(".map-loc-events");
        const cta = card.querySelector(".map-loc-cta");
        const pinTxt = card.querySelector(".mini-map-svg text");
        if (badge) badge.textContent = loc.badge;
        if (h3) h3.textContent = loc.title;
        if (sub) sub.textContent = loc.subtitle;
        if (ev) ev.textContent = loc.eventsNote;
        if (cta) cta.textContent = isHi ? "📍 मैप खोलें →" : "📍 Open Map →";
        if (pinTxt) pinTxt.textContent = loc.pinLabel || "";
      });
    }
    const routeBtn = document.getElementById("baraatRouteBtn");
    const transitEl = document.getElementById("transitNote");
    if (routeBtn && cfg.travelStay) {
      const label = isHi ? hiData.routeLabel : cfg.travelStay.routeLabel;
      routeBtn.textContent = `🗺️ ${label} →`;
    }
    if (transitEl && cfg.travelStay) {
      transitEl.textContent = isHi ? hiData.transitNote : cfg.travelStay.transitNote;
    }
    if (contactsRow && cfg.travelStay && Array.isArray(cfg.travelStay.contacts)) {
      contactsRow.querySelectorAll(".contact-card").forEach((card, i) => {
        const c = cfg.travelStay.contacts[i];
        if (!c) return;
        const nameEl = card.querySelector("strong");
        const small = card.querySelector("small");
        const callBtn = card.querySelector('a[href^="tel:"]');
        const waBtn = card.querySelector(".contact-wa");
        const name = isHi && hiData.contactNames && hiData.contactNames[i] ? hiData.contactNames[i] : c.name;
        const role = isHi && hiData.contactRoles[i] ? hiData.contactRoles[i] : c.role;
        if (nameEl) nameEl.textContent = name;
        if (small) small.textContent = `${role} · ${c.display}`;
        if (callBtn) callBtn.textContent = isHi ? "📞 कॉल" : "📞 Call";
        if (waBtn) waBtn.textContent = isHi ? "💬 व्हाट्सएप" : "💬 WhatsApp";
      });
    }

    // 8. Share chips
    const shareLabels = isHi
      ? { copy: "🔗 लिंक कॉपी", whatsapp: "💬 व्हाट्सएप", email: "✉️ ईमेल", sms: "💌 संदेश", native: "↗ शेयर", qr: "▣ QR कोड" }
      : { copy: "🔗 Copy link", whatsapp: "💬 WhatsApp", email: "✉️ Email", sms: "💌 SMS", native: "↗ Share", qr: "▣ QR Code" };
    document.querySelectorAll("[data-share]").forEach((btn) => {
      const k = btn.getAttribute("data-share");
      if (shareLabels[k]) btn.textContent = shareLabels[k];
    });

    window.dispatchEvent(new CustomEvent("wedding:langchange", { detail: { lang } }));
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const next = currentLang === "en" ? "hi" : "en";
      applyLanguage(next);
      showToast(next === "hi" ? "हिंदी में बदला गया" : "Switched to English");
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
      const liveCountEl = document.getElementById("diyaCount");
      if (liveCountEl) liveCountEl.textContent = String(baseCount);
      if (diyaLabelEl) {
        if (window.WEDDING_LANG === "hi") {
          diyaLabelEl.textContent = hasLit
            ? "आपके आशीर्वाद का दीया प्रज्ज्वलित हो गया ✨"
            : "राम पूजन एवं राखी को आशीर्वाद देने के लिए दीया जलाएं";
        } else {
          diyaLabelEl.textContent = hasLit
            ? "Diya lit with your blessings ✨"
            : `Tap to light a Diya & bless ${groomName} & ${brideName}`;
        }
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
        heroTiltRx = targetRx;
        heroTiltRy = targetRy;
        applyHeroArtTransform();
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
