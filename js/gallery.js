/**
 * 3D Stacked Polaroid Photo Gallery Carousel & Lightbox
 */
(function () {
  const cfg = window.WEDDING_CONFIG;
  const track = document.getElementById("galleryTrack");
  const captionEl = document.getElementById("galleryCaption");
  const subcaptionEl = document.getElementById("gallerySubcaption");
  const counterEl = document.getElementById("galleryCounter");
  const prevBtn = document.getElementById("galleryPrev");
  const nextBtn = document.getElementById("galleryNext");
  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxContent = document.getElementById("lightboxContent");
  const lightboxCaption = document.getElementById("lightboxCaption");

  if (!track || !cfg || !Array.isArray(cfg.gallery) || cfg.gallery.length === 0) return;

  const items = cfg.gallery;
  let index = 0;

  function motifSvg(motif) {
    const strokes = 'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"';
    switch (motif) {
      case "ring":
        return `<svg viewBox="0 0 80 80" ${strokes}><circle cx="40" cy="46" r="18"/><path d="M32 24l8-10 8 10-8 6-8-6z"/><path d="M40 8v4M24 14l3 3M56 14l-3 3"/></svg>`;
      case "mountains":
        return `<svg viewBox="0 0 80 80" ${strokes}><path d="M8 60L28 28l14 20 10-12 20 24H8z"/><circle cx="56" cy="20" r="6"/></svg>`;
      case "rain":
        return `<svg viewBox="0 0 80 80" ${strokes}><path d="M16 40c0-13 11-22 24-22s24 9 24 22H16z"/><path d="M40 40v18c0 4-3 6-6 6s-6-2-6-6"/><path d="M22 50l-2 6M34 52l-2 6M52 50l-2 6M62 52l-2 6"/></svg>`;
      case "lotus":
        return `<svg viewBox="0 0 80 80" ${strokes}><path d="M40 20c6 10 6 24 0 36-6-12-6-26 0-36z"/><path d="M40 56c-12-4-18-16-18-28 8 4 14 12 18 28z"/><path d="M40 56c12-4 18-16 18-28-8 4-14 12-18 28z"/><path d="M14 58h52"/></svg>`;
      case "arch":
        return `<svg viewBox="0 0 80 80" ${strokes}><path d="M18 64V34c0-12 10-20 22-22 12 2 22 10 22 22v30"/><path d="M26 64V38c0-8 6-14 14-16 8 2 14 8 14 16v26"/><circle cx="40" cy="46" r="5"/></svg>`;
      default:
        return `<svg viewBox="0 0 80 80" ${strokes}><path d="M40 62c-10-10-22-18-22-30a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 12-12 20-22 30z"/></svg>`;
    }
  }

  function buildSlideMarkup(item) {
    if (item.image) {
      return `<img src="${item.image}" alt="${item.caption}" loading="lazy" />`;
    }
    const [c1, c2, c3] = item.palette || ["#641d2d", "#c99247", "#f8e6d2"];
    return `
      <div class="gallery-art-card" style="background: linear-gradient(155deg, ${c1} 0%, ${c2} 72%, ${c3} 145%);">
        ${motifSvg(item.motif)}
        <span>${item.caption}</span>
        <small>${item.subtitle || ""}</small>
      </div>
    `;
  }

  track.innerHTML = items
    .map(
      (item, i) => `
      <div class="gallery-slide" data-slide-idx="${i}">
        <div class="gallery-frame" data-index="${i}" role="button" tabindex="0" aria-label="View ${item.caption}">
          ${buildSlideMarkup(item)}
        </div>
      </div>`
    )
    .join("");

  const slideEls = Array.from(track.querySelectorAll(".gallery-slide"));

  function updateCarousel() {
    const len = items.length;
    const prevIdx = (index - 1 + len) % len;
    const nextIdx = (index + 1) % len;

    slideEls.forEach((el, i) => {
      if (i === index) el.setAttribute("data-pos", "active");
      else if (i === nextIdx) el.setAttribute("data-pos", "next");
      else if (i === prevIdx) el.setAttribute("data-pos", "prev");
      else el.setAttribute("data-pos", "back");
    });

    const active = items[index];
    const hiGallery = window.WEDDING_LANG === "hi" && window.WEDDING_HI && window.WEDDING_HI.gallery;
    const localized = hiGallery && hiGallery[index] ? hiGallery[index] : active;
    captionEl.textContent = localized.caption || "";
    subcaptionEl.textContent = localized.subtitle || "";
    counterEl.textContent = `${index + 1} / ${len}`;
  }

  function openLightbox(i) {
    const item = items[i];
    const hiGallery = window.WEDDING_LANG === "hi" && window.WEDDING_HI && window.WEDDING_HI.gallery;
    const localized = hiGallery && hiGallery[i] ? hiGallery[i] : item;
    lightboxContent.innerHTML = buildSlideMarkup(item);
    lightboxCaption.textContent = localized.caption || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + items.length) % items.length;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % items.length;
    updateCarousel();
  });

  track.addEventListener("click", (e) => {
    const slide = e.target.closest(".gallery-slide");
    if (!slide) return;
    const pos = slide.getAttribute("data-pos");
    const clickedIdx = Number(slide.dataset.slideIdx);
    if (pos === "next") {
      index = (index + 1) % items.length;
      updateCarousel();
    } else if (pos === "prev") {
      index = (index - 1 + items.length) % items.length;
      updateCarousel();
    } else if (pos === "active") {
      openLightbox(clickedIdx);
    }
  });

  // Touch swipe support
  let startX = 0;
  track.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].screenX;
  }, { passive: true });
  track.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - startX;
    if (Math.abs(dx) > 40) {
      index = dx < 0 ? (index + 1) % items.length : (index - 1 + items.length) % items.length;
      updateCarousel();
    }
  }, { passive: true });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  window.addEventListener("wedding:langchange", updateCarousel);
  updateCarousel();
})();
