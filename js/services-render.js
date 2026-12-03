(() => {
  const root = document.getElementById("services-root");
  const filters = document.getElementById("service-filters");
  if (!root || !window.SERVICES) return;

  const DETAIL = window.SERVICE_DETAIL || {};
  const base = "https://abudkina.github.io";
  const FALLBACK_CTA = { label: "Обсудить проект", href: "https://t.me/glash23" };
  let active = "all";

  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /** Базовая карточка + перекрытия из services-detail.js */
  function merge(item) {
    const d = DETAIL[item.slug] || {};
    return {
      ...item,
      maturity: d.maturity || "",
      pitch: d.pitch || "",
      audience: d.audience || "",
      arch: d.arch || [],
      integr: d.integr || "",
      scale: d.scale || "",
      tags: d.tags || [],
      verdict: d.verdict || "",
      concept: d.concept || item.concept || "",
      features: d.features || item.features || [],
      stack: d.stack || item.stack || [],
      feature: d.feature || item.feature || "",
      money: d.money || item.money || "",
    };
  }

  /** PNG → уменьшенный webp из соседней папки thumbs */
  const thumbOf = (src) =>
    typeof src === "string" && src.includes("/services/")
      ? src.replace("/services/", "/services/thumbs/").replace(/\.png$/i, ".webp")
      : src;

  function slidesOf(item) {
    const d = DETAIL[item.slug] || {};
    if (Array.isArray(d.slides) && d.slides.length) return d.slides;
    if (!item.image) return [];
    return [{ src: thumbOf(item.image), full: item.image, caption: item.title }];
  }

  /** Горизонтальный слайдер: маленькие превью, прокрутка со снапом, точки и стрелки */
  function sliderHtml(item) {
    const slides = slidesOf(item);
    if (!slides.length) return "";
    const many = slides.length > 1;
    const figures = slides
      .map((s, i) => {
        const full = s.full || s.src;
        const caption = esc(s.caption || item.title);
        return `<figure class="shot svc-slide"><img src="${esc(s.src)}" data-full="${esc(full)}" alt="${caption}" loading="${i === 0 ? "eager" : "lazy"}" decoding="async" /><figcaption>${caption}</figcaption></figure>`;
      })
      .join("");
    const controls = many
      ? `<div class="svc-slider-bar">
      <button type="button" class="svc-nav" data-dir="-1" aria-label="Предыдущий скриншот">‹</button>
      <div class="svc-dots">${slides
        .map(
          (_, i) =>
            `<button type="button" class="svc-dot${i === 0 ? " is-active" : ""}" data-slide="${i}" aria-label="Скриншот ${i + 1}"></button>`
        )
        .join("")}</div>
      <button type="button" class="svc-nav" data-dir="1" aria-label="Следующий скриншот">›</button>
    </div>`
      : "";
    return `<div class="svc-slider${many ? "" : " is-single"}" data-slider>
  <div class="svc-track" data-track tabindex="0" role="group" aria-label="Скриншоты: ${esc(item.title)}">${figures}</div>
  ${controls}
</div>`;
  }

  function listHtml(items, cls) {
    if (!items || !items.length) return "";
    return `<ul class="${cls}">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  }

  function projectHtml(rawItem, index, accent) {
    const item = merge(rawItem);
    const url = item.url || (item.slug ? `${base}/${item.slug}/` : "");
    const cta =
      item.cta ||
      (item.url ? { label: "Открыть демо", href: item.url } : url ? { label: "Открыть демо", href: url } : FALLBACK_CTA);
    const num = String(index + 1).padStart(2, "0");

    const linkHtml = item.url
      ? `<a class="project-link" href="${esc(item.url)}" target="_blank" rel="noopener">${esc(
          item.linkLabel || `${item.slug} ↗`
        )}</a>`
      : "";

    const badges = [
      item.maturity ? `<span class="svc-badge svc-badge--maturity">${esc(item.maturity)}</span>` : "",
      item.tags && item.tags.length ? `<span class="svc-badge svc-badge--soft">${item.tags.length} компетенций</span>` : "",
    ]
      .filter(Boolean)
      .join("");

    const eng =
      item.arch && item.arch.length
        ? `<div class="svc-eng"><h4>Инженерная суть</h4>${listHtml(item.arch, "svc-eng-list")}</div>`
        : "";

    return `
<article class="svc reveal" style="--project-accent:${accent}">
  <div class="svc-top">
    <div class="project-meta">
      <span class="project-index">${num}</span>
      ${linkHtml}
    </div>
    <h3 class="svc-title">${esc(item.title)}</h3>
    ${badges ? `<div class="svc-badges">${badges}</div>` : ""}
    ${item.pitch ? `<p class="svc-pitch">${esc(item.pitch)}</p>` : ""}
    <div class="project-accent" aria-hidden="true"></div>
  </div>
  ${sliderHtml(item)}
  <div class="svc-grid">
    <div>
      ${item.concept ? `<p class="project-concept">${esc(item.concept)}</p>` : ""}
      ${listHtml(item.features, "svc-features")}
      ${eng}
      ${item.integr ? `<p class="svc-meta"><strong>Интеграции:</strong> ${esc(item.integr)}</p>` : ""}
      ${item.scale ? `<p class="svc-meta"><strong>Масштаб по коду:</strong> ${esc(item.scale)}</p>` : ""}
      ${
        item.feature
          ? `<div class="feature-callout"><strong>Ключевая особенность</strong><p>${esc(item.feature)}</p></div>`
          : ""
      }
    </div>
    <div class="facts">
      ${item.audience ? `<div class="fact"><h3>Кому</h3><p>${esc(item.audience)}</p></div>` : ""}
      ${
        item.stack && item.stack.length
          ? `<div class="fact"><h3>Стек</h3><ul class="stack">${item.stack
              .map((s) => `<li>${esc(s)}</li>`)
              .join("")}</ul></div>`
          : ""
      }
      ${
        item.tags && item.tags.length
          ? `<div class="fact"><h3>Что демонстрирует</h3><ul class="svc-tags">${item.tags
              .map((t) => `<li>${esc(t)}</li>`)
              .join("")}</ul></div>`
          : ""
      }
      ${item.money ? `<div class="fact"><h3>Монетизация</h3><p>${esc(item.money)}</p></div>` : ""}
      ${item.verdict ? `<p class="svc-verdict">${esc(item.verdict)}</p>` : ""}
      <p><a class="btn btn-primary" href="${esc(cta.href)}"${
        String(cta.href).startsWith("http") ? ' target="_blank" rel="noopener"' : ""
      }>${esc(cta.label)}</a></p>
    </div>
  </div>
</article>`;
  }


  /* ——— Горизонтальные слайдеры ——— */
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initSliders(scope) {
    scope.querySelectorAll("[data-slider]").forEach((slider) => {
      if (slider.dataset.ready === "1") return;
      const track = slider.querySelector("[data-track]");
      if (!track) return;
      slider.dataset.ready = "1";

      const slides = [...track.children];
      const dots = [...slider.querySelectorAll(".svc-dot")];

      /** Позиция слайда внутри прокручиваемого трека */
      const posOf = (el) => el.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;

      const currentIndex = () => {
        let best = 0;
        let min = Infinity;
        slides.forEach((slide, i) => {
          const d = Math.abs(posOf(slide) - track.scrollLeft);
          if (d < min) {
            min = d;
            best = i;
          }
        });
        return best;
      };

      const syncDots = () => {
        if (dots.length < 2) return;
        const i = currentIndex();
        dots.forEach((dot, n) => {
          dot.classList.toggle("is-active", n === i);
          dot.setAttribute("aria-current", n === i ? "true" : "false");
        });
      };

      const goTo = (i) => {
        const slide = slides[Math.max(0, Math.min(slides.length - 1, i))];
        if (!slide) return;
        track.scrollTo({
          left: posOf(slide),
          behavior: reducedMotion ? "auto" : "smooth",
        });
      };

      let scrollTimer = 0;
      track.addEventListener(
        "scroll",
        () => {
          window.clearTimeout(scrollTimer);
          scrollTimer = window.setTimeout(syncDots, 90);
        },
        { passive: true }
      );

      /* Если все слайды помещаются — управление не нужно */
      const syncOverflow = () => {
        slider.classList.toggle("is-fit", track.scrollWidth - track.clientWidth < 8);
        syncDots();
      };
      syncOverflow();
      window.addEventListener("resize", syncOverflow, { passive: true });

      slider.querySelectorAll(".svc-nav").forEach((btn) => {
        btn.addEventListener("click", () => {
          const dir = Number(btn.getAttribute("data-dir")) || 1;
          goTo(currentIndex() + dir);
        });
      });

      dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));

      track.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        goTo(currentIndex() + (e.key === "ArrowRight" ? 1 : -1));
      });
    });
  }

  /* ——— Фильтры по группам ——— */
  function renderFilters() {
    if (!filters) return;
    const chips = [{ id: "all", label: "Все" }, ...window.SERVICES.map((g) => ({ id: g.group, label: g.groupTitle }))];
    filters.innerHTML = chips
      .map(
        (c) =>
          `<button type="button" class="filter-chip${c.id === active ? " is-active" : ""}" data-group="${c.id}" aria-pressed="${c.id === active}">${esc(c.label)}</button>`
      )
      .join("");

    filters.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        active = btn.getAttribute("data-group") || "all";
        render();
      });
    });
  }

  function pluralServisov(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} сервис`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} сервиса`;
    return `${n} сервисов`;
  }

  function render() {
    renderFilters();

    const groups = active === "all" ? window.SERVICES : window.SERVICES.filter((g) => g.group === active);
    const total = window.SERVICES.reduce((n, g) => n + g.items.length, 0);
    let globalIndex = 0;

    const summary =
      active === "all"
        ? `<div class="section-head reveal">
  <p class="eyebrow">Каталог</p>
  <h2>${pluralServisov(total)}</h2>
  <p>Инженерная суть, стек и скриншоты — листайте карточки по горизонтали</p>
</div>`
        : "";

    root.innerHTML =
      summary +
      groups
        .map((g) => {
          const items = g.items
            .map((item) => {
              const html = projectHtml(item, globalIndex, g.accent);
              globalIndex += 1;
              return html;
            })
            .join("");
          return `
<section class="svc-group" data-group="${g.group}">
  <div class="section-head">
    <p class="eyebrow">${esc(g.groupTitle)}</p>
    <h2>${pluralServisov(g.items.length)}</h2>
  </div>
  ${items}
</section>`;
        })
        .join("");

    initSliders(root);

    const reveals = root.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-in"));
    }
  }

  render();
})();


