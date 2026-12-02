document.documentElement.classList.add("js");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ——— Nav toggle ——— */
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ——— Reveal on scroll ——— */
const reveals = document.querySelectorAll(".reveal");
if (reveals.length && "IntersectionObserver" in window && !prefersReducedMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-in"));
}

/* ——— Animated counters ——— */
(() => {
  const nums = document.querySelectorAll("[data-count]");
  if (!nums.length) return;

  const animate = (el) => {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    if (prefersReducedMotion || isNaN(target)) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    nums.forEach((el) => io.observe(el));
  } else {
    nums.forEach(animate);
  }
})();

/* ——— Word rotator (hero) ——— */
(() => {
  const el = document.querySelector(".word-rotate");
  if (!el || prefersReducedMotion) return;
  const words = (el.getAttribute("data-words") || "").split("|").filter(Boolean);
  if (words.length < 2) return;
  let i = 0;
  setInterval(() => {
    el.classList.add("is-swap");
    setTimeout(() => {
      i = (i + 1) % words.length;
      el.textContent = words[i];
      el.classList.remove("is-swap");
    }, 300);
  }, 2600);
})();

/* ——— Hero parallax ——— */
(() => {
  const stage = document.querySelector(".hero-stage");
  if (!stage || prefersReducedMotion) return;
  if (window.matchMedia("(hover: none)").matches) return;

  const hero = stage.closest(".hero") || stage;
  hero.addEventListener("mousemove", (e) => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / r.width;
    const y = (e.clientY - (r.top + r.height / 2)) / r.height;
    stage.style.setProperty("--px", `${x}px`);
    stage.style.setProperty("--py", `${y}px`);
  });
  hero.addEventListener("mouseleave", () => {
    stage.style.setProperty("--px", "0");
    stage.style.setProperty("--py", "0");
  });
})();

/* ——— Apps catalog filters ——— */
(() => {
  const bar = document.getElementById("apps-filters");
  if (!bar) return;
  const cards = [...document.querySelectorAll("[data-cats]")];
  const status = document.getElementById("apps-filter-status");
  const valid = [
    "all",
    ...new Set([...bar.querySelectorAll("[data-filter]")].map((b) => b.getAttribute("data-filter"))),
  ];

  const plural = (n) => {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return `${n} продукт`;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} продукта`;
    return `${n} продуктов`;
  };

  const apply = (cat) => {
    let shown = 0;
    cards.forEach((card) => {
      const cats = (card.getAttribute("data-cats") || "").split(/\s+/);
      const match = cat === "all" || cats.includes(cat);
      card.classList.toggle("is-hidden", !match);
      if (match) shown += 1;
    });
    bar.querySelectorAll("[data-filter]").forEach((b) => {
      const on = b.getAttribute("data-filter") === cat;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    if (status) {
      const label = bar.querySelector(`[data-filter="${cat}"]`)?.textContent.trim() || "";
      status.textContent = cat === "all" ? `Все проекты · ${plural(shown)}` : `${label} · ${plural(shown)}`;
    }
    document.querySelectorAll("[data-filter-section]").forEach((sec) => {
      const anyVisible = sec.querySelector("[data-cats]:not(.is-hidden)");
      sec.classList.toggle("is-hidden", !anyVisible);
    });
  };

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    apply(btn.getAttribute("data-filter"));
  });

  const initial = new URLSearchParams(location.search).get("cat");
  apply(valid.includes(initial) ? initial : "all");
})();

/* ——— Lightbox ——— */
(() => {
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Просмотр изображения");
  lb.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Закрыть">×</button>
    <button type="button" class="lightbox-prev" aria-label="Предыдущее">‹</button>
    <button type="button" class="lightbox-next" aria-label="Следующее">›</button>
    <img class="lightbox-img" alt="" />
    <p class="lightbox-caption"></p>
  `;
  document.body.appendChild(lb);

  const imgEl = lb.querySelector(".lightbox-img");
  const capEl = lb.querySelector(".lightbox-caption");
  const btnClose = lb.querySelector(".lightbox-close");
  const btnPrev = lb.querySelector(".lightbox-prev");
  const btnNext = lb.querySelector(".lightbox-next");

  let gallery = [];
  let index = 0;

  function collectGallery(fromImg) {
    const root =
      fromImg.closest(".shot-gallery, .ad-gallery, .project, .svc") || document;
    const imgs = [...root.querySelectorAll(".shot img, .ad-shot img")];
    return imgs.length ? imgs : [fromImg];
  }

  function fitLightboxImage() {
    const nw = imgEl.naturalWidth;
    const nh = imgEl.naturalHeight;
    if (!nw || !nh) return;
    const maxW = Math.min(window.innerWidth * 0.96, nw);
    const maxH = Math.min(window.innerHeight * 0.88, nh);
    imgEl.style.maxWidth = `${maxW}px`;
    imgEl.style.maxHeight = `${maxH}px`;
  }

  function show(i) {
    index = (i + gallery.length) % gallery.length;
    const srcImg = gallery[index];
    const full = srcImg.getAttribute("data-full");
    imgEl.onload = fitLightboxImage;
    imgEl.src = full || srcImg.currentSrc || srcImg.src;
    imgEl.alt = srcImg.alt || "";
    if (imgEl.complete && imgEl.naturalWidth) fitLightboxImage();
    const fig = srcImg.closest("figure");
    const cap = fig?.querySelector("figcaption");
    capEl.textContent = cap ? cap.textContent.trim() : srcImg.alt || "";
  }

  function open(fromImg) {
    gallery = collectGallery(fromImg);
    index = Math.max(0, gallery.indexOf(fromImg));
    show(index);
    lb.hidden = false;
    document.body.classList.add("lightbox-open");
    btnClose.focus();
  }

  function close() {
    lb.hidden = true;
    document.body.classList.remove("lightbox-open");
    imgEl.removeAttribute("src");
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const img = t.closest(".shot img, .ad-shot img");
    if (img) {
      e.preventDefault();
      open(img);
    }
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", () => show(index - 1));
  btnNext.addEventListener("click", () => show(index + 1));

  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
})();
