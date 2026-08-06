document.documentElement.classList.add("js");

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

const reveals = document.querySelectorAll(".reveal");
if (reveals.length && "IntersectionObserver" in window) {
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
      fromImg.closest(".shot-gallery, .ad-gallery, .project, .svc") ||
      document;
    const imgs = [...root.querySelectorAll(".shot img, .ad-shot img")];
    return imgs.length ? imgs : [fromImg];
  }

  function fitLightboxImage() {
    const nw = imgEl.naturalWidth;
    const nh = imgEl.naturalHeight;
    if (!nw || !nh) return;
    // Don't upscale past native pixels — Cursor pastes are often ~1024px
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
