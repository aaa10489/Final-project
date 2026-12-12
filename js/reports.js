/* =========================================================
   reports.js · writes a newspaper-style match report for
   each project, using the information in squad.js
   ========================================================= */

const reportsBox = document.querySelector("#reports-list");

// only the four projects have a "report" in squad.js
squad.filter(p => p.report).forEach(p => {
  const r = p.report;
  const article = document.createElement("article");
  article.className = "report " + p.slug;
  article.id = "report-" + p.slug;

  // the facts become rows of a definition list (<dt> label, <dd> value)
  const facts = r.facts.map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`).join("");

  article.innerHTML = `
    <div class="report-kicker label"><span>${r.tag}</span><span>${r.facts[0][1]}</span></div>
    <h3>${p.name}</h3>
    <p class="score">${r.score}</p>
    <div class="report-body">
      <figure>
        <img class="shot" src="${p.shot}" alt="Screenshot of ${p.name}" loading="lazy">
        <img class="crest" src="${p.crest}" alt="${p.name} crest">
        <figcaption>${r.caption}</figcaption>
      </figure>
      <div>
        <p class="story">${p.text}</p>
        <p class="quote">"${r.quote}"</p>
        <dl>${facts}</dl>
        <a class="pill" href="${p.link}" target="_blank" rel="noopener">${p.linkText}</a>
      </div>
    </div>`;

  reportsBox.appendChild(article);
});
