(() => {
  const root = document.getElementById("ads-root");
  const filters = document.getElementById("ads-filters");
  if (!root || !window.ADS) return;

  let active = "all";
  const brands = [...new Set(window.ADS.map((a) => a.brand))];

  function renderFilters() {
    if (!filters) return;
    const chips = [{ id: "all", label: "Все" }, ...brands.map((b) => ({ id: b, label: b }))];
    filters.innerHTML = chips
      .map(
        (c) =>
          `<button type="button" class="filter-chip${c.id === active ? " is-active" : ""}" data-brand="${c.id}" aria-pressed="${c.id === active}">${c.label}</button>`
      )
      .join("");
    filters.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        active = btn.getAttribute("data-brand") || "all";
        render();
      });
    });
  }

  function render() {
    renderFilters();
    const items =
      active === "all" ? window.ADS : window.ADS.filter((a) => a.brand === active);

    root.innerHTML = items
      .map(
        (a) => `
<figure class="ad-shot reveal">
  <img src="images/ads/${a.file}" alt="${a.brand}: ${a.caption}" width="1200" height="628" loading="lazy" />
  <figcaption><span class="ad-brand">${a.brand}</span> — ${a.caption}</figcaption>
</figure>`
      )
      .join("");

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
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-in"));
    }
  }

  render();
})();
