/**
 * Галереи скриншотов: вместо горизонтальной полосы прокрутки — стрелки по бокам.
 * Работает для статических .shot-gallery и для .svc-track, который рендерится из JS.
 */
(() => {
  const SEL = ".shot-gallery, .svc-track";
  const MIN_OVERFLOW = 8;

  const gapOf = (track) => {
    const cs = getComputedStyle(track);
    const gap = parseFloat(cs.columnGap || cs.gap || "0");
    return Number.isFinite(gap) ? gap : 0;
  };

  const stepOf = (track) => {
    const first = track.firstElementChild;
    const gap = gapOf(track);
    if (first) {
      const w = first.getBoundingClientRect().width;
      if (w > 0) return w + gap;
    }
    return Math.max(160, track.clientWidth * 0.8);
  };

  const makeBtn = (dir) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "gallery-nav gallery-nav--" + (dir < 0 ? "prev" : "next");
    b.setAttribute("aria-label", dir < 0 ? "Предыдущий скриншот" : "Следующий скриншот");
    b.innerHTML = dir < 0 ? "‹" : "›";
    return b;
  };

  const init = (track) => {
    if (track.dataset.galleryNav === "1") return;
    if (!track.parentElement) return;
    track.dataset.galleryNav = "1";

    // Оборачиваем трек, чтобы стрелки центрировались по картинкам, а не по всему блоку
    let viewport = track.parentElement;
    if (!viewport.classList.contains("gallery-viewport")) {
      const wrap = document.createElement("div");
      wrap.className = "gallery-viewport";
      viewport.insertBefore(wrap, track);
      wrap.appendChild(track);
      viewport = wrap;
    }
    viewport.classList.add("has-gallery-nav");

    const prev = makeBtn(-1);
    const next = makeBtn(1);
    viewport.append(prev, next);

    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (max < MIN_OVERFLOW) {
        prev.hidden = true;
        next.hidden = true;
        return;
      }
      prev.hidden = track.scrollLeft <= 2;
      next.hidden = track.scrollLeft >= max - 2;
    };

    const go = (dir) =>
      track.scrollBy({
        left: dir * stepOf(track),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });

    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));

    let t = 0;
    track.addEventListener(
      "scroll",
      () => {
        window.clearTimeout(t);
        t = window.setTimeout(sync, 80);
      },
      { passive: true }
    );

    window.addEventListener("resize", sync, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(sync).observe(track);
    sync();
  };

  const scan = () => document.querySelectorAll(SEL).forEach(init);

  scan();
  if ("MutationObserver" in window) {
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }
  window.addEventListener("load", scan);
})();
