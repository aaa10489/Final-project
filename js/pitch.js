/* =========================================================
   pitch.js · the Starting XI pitch
   Click a player: the ball is passed to them and their card
   opens. Each of the four projects you open is a goal.
   ========================================================= */

const field = document.querySelector("#pitch-field");
const ball = document.querySelector("#ball");
const phoneScreen = window.matchMedia("(max-width: 640px)");
const card = document.querySelector("#player-card");
const backdrop = document.querySelector("#card-backdrop");
let goals = 0;

// on phones the pitch stands up, so x and y swap
function spot(p) {
  if (phoneScreen.matches) return { left: p.y, top: 100 - p.x };
  return { left: p.x, top: p.y };
}

// ---------- put the eleven players on the pitch ----------
squad.forEach(p => {
  const btn = document.createElement("button");
  btn.className = "player" + (p.star ? " star" : "") + (p.keeper ? " keeper" : "");
  btn.setAttribute("aria-label", `#${p.number} ${p.name}`);
  btn.innerHTML = `<span class="face">${p.star ? "" : p.number}</span><span class="name">${p.name}</span>`;
  if (p.crest) btn.querySelector(".face").style.backgroundImage = `url(${p.crest})`;

  btn.addEventListener("mouseenter", () => play("tick"));
  btn.addEventListener("click", () => passTo(p));
  p.el = btn;
  field.appendChild(btn);
});

function placePlayers() {
  squad.forEach(p => {
    const s = spot(p);
    p.el.style.left = s.left + "%";
    p.el.style.top = s.top + "%";
  });
}
placePlayers();
phoneScreen.addEventListener("change", placePlayers);

function moveBall(left, top) {
  ball.style.left = left + "%";
  ball.style.top = top + "%";
}

// ---------- pass the ball, then open the card ----------
function passTo(p) {
  const s = spot(p);
  play("kick");
  moveBall(s.left, s.top);
  setTimeout(() => openCard(p), 450);
}

function openCard(p) {
  const number = document.querySelector("#card-number");
  number.classList.toggle("crest", !!p.crest);
  number.innerHTML = p.crest ? `<img src="${p.crest}" alt="">` : p.number;

  document.querySelector("#card-position").textContent = p.position;
  document.querySelector("#card-title").textContent = p.name;
  document.querySelector("#card-text").textContent = p.text;
  document.querySelector("#card-stats").innerHTML = p.stats.map(s => `<li>${s}</li>`).join("");

  const img = document.querySelector("#card-img");
  img.hidden = !p.shot;
  if (p.shot) { img.src = p.shot; img.alt = `Screenshot of ${p.name}`; }

  // main button: the project itself, or a jump to the dressing room
  const link = document.querySelector("#card-link");
  link.hidden = !(p.link || p.goTo);
  link.href = p.link || p.goTo || "#";
  link.textContent = p.linkText || "";
  link.target = p.link ? "_blank" : "_self";
  link.onclick = p.goTo ? closeCard : null;

  // second button: the full match report further down the page
  const more = document.querySelector("#card-report");
  more.hidden = !p.report;
  more.href = "#report-" + p.slug;
  more.onclick = closeCard;

  card.hidden = false;
  backdrop.hidden = false;
  document.querySelector("#card-close").focus();

  if (p.star && !p.scored) scoreGoal(p);
}

function closeCard() {
  if (card.hidden) return;
  card.hidden = true;
  backdrop.hidden = true;
  play("close");
  moveBall(50, 50);   // ball back to the centre spot
}

document.querySelector("#card-close").addEventListener("click", closeCard);
backdrop.addEventListener("click", closeCard);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCard(); });

// ---------- goals: open all four projects to win ----------
function scoreGoal(p) {
  p.scored = true;
  p.el.classList.add("scored");
  goals++;

  const goalsEl = document.querySelector("#goals");
  goalsEl.textContent = goals;
  goalsEl.classList.remove("pop");
  void goalsEl.offsetWidth;          // restart the pop animation
  goalsEl.classList.add("pop");

  play("goal");
  confetti(40);
  showToast(`GOOOAL! ${p.name} ⚽`);

  if (goals === 4) {
    setTimeout(() => {
      play("fulltime");
      confetti(140);
      showToast("FULL TIME · ABDULLA 4 – 0 BUGS · Thanks for watching!", 5000);
    }, 2600);
  }
}
