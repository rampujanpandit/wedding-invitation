/**
 * Live Wedding Countdown Timer
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minutesEl = document.getElementById("cdMinutes");
  const secondsEl = document.getElementById("cdSeconds");
  const statusEl = document.getElementById("countdownStatus");

  if (!daysEl || !cfg || !cfg.weddingDateISO) return;

  const targetTime = new Date(cfg.weddingDateISO).getTime();

  function pad(num, len = 2) {
    return String(Math.max(0, num)).padStart(len, "0");
  }

  function setTickValue(el, nextText) {
    if (el.textContent === nextText) return;
    el.textContent = nextText;
    el.classList.remove("is-ticking");
    // Restart lightweight compositor tick pulse
    void el.offsetWidth;
    el.classList.add("is-ticking");
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = targetTime - now;

    if (Number.isNaN(targetTime)) {
      statusEl.textContent = "Set a valid date in js/config.js";
      return;
    }

    if (diff <= 0) {
      setTickValue(daysEl, "000");
      setTickValue(hoursEl, "00");
      setTickValue(minutesEl, "00");
      setTickValue(secondsEl, "00");
      statusEl.textContent =
        window.WEDDING_LANG === "hi"
          ? "आज हम इस शुभ अवसर का उत्सव मना रहे हैं! ✨"
          : "Today we celebrate forever! ✨";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    setTickValue(daysEl, days >= 100 ? String(days) : pad(days, 3));
    setTickValue(hoursEl, pad(hours));
    setTickValue(minutesEl, pad(minutes));
    setTickValue(secondsEl, pad(seconds));
    if (statusEl) {
      if (window.WEDDING_LANG === "hi" && window.WEDDING_HI) {
        statusEl.textContent = `${window.WEDDING_HI.weddingDateDisplay} तक`;
      } else {
        const targetLabel = [cfg.weddingDateDisplay, cfg.weddingTimeDisplay].filter(Boolean).join(" · ");
        statusEl.textContent = targetLabel ? `Until ${targetLabel}` : "";
      }
    }
  }

  window.addEventListener("wedding:langchange", updateCountdown);

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
