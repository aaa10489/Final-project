/* =========================================================
   reports.js · builds a match report for each project
   (from the data in squad.js) and animates the season stats
   ========================================================= */

const reportsBox = document.querySelector("#reports-list");

squad.filter(p => p.report).forEach(p => {
  const r = p.report;
  const article = document.createElement("article");
  article.className = `report ${p.slug} reveal`;
  article.id = "report-" + p.slug;

  article.innerHTML = `
    <div class="report-media">
      <img class="shot" src="${p.shot}" alt="Screenshot of ${p.name}" loading="lazy">
      <img class="crest" src="${p.crest}" alt="${p.name} crest">
    </div>
    <div class="report-text">
      <span class="report-tag">${r.tag}</span>
      <h3>${p.name}</h3>
      <p class="score">${r.score}</p>
      <p>${p.text}</p>
      <p class="quote">“${r.quote}”</p>
      <dl>${r.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
      <a class="pill" href="${p.link}" target="_blank" rel="noopener">${p.linkText}</a>
    </div>`;

  // clicking the crest gives it a little kick
  article.querySelector(".crest").addEventListener("click", () => play("kick"));
  reportsBox.appendChild(article);
});

// ---------- season in numbers: count up when they come into view ----------
function countUp(el) {
  const target = Number(el.dataset.count);
  const startTime = performance.now();
  function step(now) {
    const k = Math.min(1, (now - startTime) / 1200);
    el.textContent = Math.round(target * (1 - (1 - k) ** 3));
    if (k < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statWatcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    countUp(entry.target);
    statWatcher.unobserve(entry.target);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach(el => statWatcher.observe(el));
