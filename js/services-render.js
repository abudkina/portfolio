(() => {
  const root = document.getElementById("services-root");
  const filters = document.getElementById("service-filters");
  if (!root || !window.SERVICES) return;

  const base = "https://abudkina.github.io";
  let active = "all";

  function renderFilters() {
    if (!filters) return;
    const chips = [
      { id: "all", label: "Все" },
      ...window.SERVICES.map((g) => ({ id: g.group, label: g.groupTitle })),
    ];
    filters.innerHTML = chips
      .map(
        (c) =>
          `<button type="button" class="filter-chip${c.id === active ? " is-active" : ""}" data-group="${c.id}" aria-pressed="${c.id === active}">${c.label}</button>`
      )
      .join("");

    filters.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        active = btn.getAttribute("data-group") || "all";
        render();
      });
    });
  }

  function projectHtml(item, index, accent) {
    const url = item.url || `${base}/${item.slug}/`;
    const linkLabel = item.linkLabel || `${item.slug} ↗`;
    const feats = (item.features || [])
      .map((f) => `<li>${f}</li>`)
      .join("");
    const stack = (item.stack || [])
      .map((s) => `<li>${s}</li>`)
      .join("");
    const num = String(index + 1).padStart(2, "0");
    const media = item.image
      ? `<figure class="svc-shot ad-shot">
  <img src="${item.image}" alt="${item.title}" width="1200" height="675" loading="lazy" />
  <figcaption>${item.title}</figcaption>
</figure>`
      : "";

    return `
<article class="svc reveal" style="--project-accent:${accent}">
  <div class="svc-top">
    <div class="project-meta">
      <span class="project-index">${num}</span>
      <a class="project-link" href="${url}" target="_blank" rel="noopener">${linkLabel}</a>
    </div>
    <h3 class="svc-title">${item.title}</h3>
    <div class="project-accent" aria-hidden="true"></div>
  </div>
  ${media}
  <div class="svc-grid">
    <div>
      <p class="project-concept">${item.concept}</p>
      <ul class="svc-features">${feats}</ul>
      <div class="feature-callout">
        <strong>Ключевая особенность</strong>
        <p>${item.feature}</p>
      </div>
    </div>
    <div class="facts">
      <div class="fact">
        <h3>Стек</h3>
        <ul class="stack">${stack}</ul>
      </div>
      <div class="fact">
        <h3>Монетизация</h3>
        <p>${item.money}</p>
      </div>
      <p>
        <a class="btn btn-primary" href="${url}" target="_blank" rel="noopener">Открыть демо</a>
      </p>
    </div>
  </div>
</article>`;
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
    const groups =
      active === "all"
        ? window.SERVICES
        : window.SERVICES.filter((g) => g.group === active);

    const total = window.SERVICES.reduce((n, g) => n + g.items.length, 0);
    let globalIndex = 0;

    const summary =
      active === "all"
        ? `<div class="section-head reveal">
  <p class="eyebrow">Каталог</p>
  <h2>${pluralServisov(total)}</h2>
  <p>Все группы · листайте ниже</p>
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
    <p class="eyebrow">${g.groupTitle}</p>
    <h2>${pluralServisov(g.items.length)}</h2>
  </div>
  ${items}
</section>`;
        })
        .join("");

    // re-observe reveals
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
