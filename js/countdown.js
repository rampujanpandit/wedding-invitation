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

    const nowDate = new Date(now);
    const datePart = String(cfg.weddingDateISO).split("T")[0];
    const [ty, tm, td] = datePart.split("-").map(Number);
    const todayMidnight = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate()).getTime();
    const weddingMidnight = new Date(ty, tm - 1, td).getTime();
    const calendarDays = Math.max(0, Math.round((weddingMidnight - todayMidnight) / 86400000));

    let hours = 0;
    let minutes = 0;
    let seconds = 0;
    if (calendarDays === 0) {
      const totalSeconds = Math.floor(diff / 1000);
      hours = Math.floor(totalSeconds / 3600);
      minutes = Math.floor((totalSeconds % 3600) / 60);
      seconds = totalSeconds % 60;
    } else {
      const nextMidnight = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate() + 1).getTime();
      const secsToMidnight = Math.max(0, Math.floor((nextMidnight - now) / 1000));
      hours = Math.floor(secsToMidnight / 3600) % 24;
      minutes = Math.floor((secsToMidnight % 3600) / 60);
      seconds = secsToMidnight % 60;
    }

    setTickValue(daysEl, calendarDays >= 100 ? String(calendarDays) : pad(calendarDays, 3));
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
