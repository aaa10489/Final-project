/* =========================================================
   main.js · everything that ties the page together:
   kick-off, sound button, scoreboard clock, tabs,
   scroll reveals, the hero ball, the shirt and the form
   ========================================================= */

// ---------- kick-off: the first click turns sound on and starts the intro ----------
const kickoffScreen = document.querySelector("#kickoff");
function kickOff(withSound) {
  setUpSounds();
  setSound(withSound);
  kickoffScreen.classList.add("gone");
  startIntro();
}
document.querySelector("#kickoff-btn").addEventListener("click", () => kickOff(true));
document.querySelector("#kickoff-quiet").addEventListener("click", () => kickOff(false));

// ---------- sound on / off ----------
const soundBtn = document.querySelector("#sound-btn");
function setSound(on) {
  soundOn = on;
  soundBtn.textContent = on ? "🔊" : "🔇";
}
soundBtn.addEventListener("click", () => {
  setUpSounds();
  setSound(!soundOn);
  play("tick");
});

// ---------- the match minute is Abu Dhabi time squeezed into 90 minutes ----------
function updateMinute() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dubai" }));
  const minute = (now.getHours() * 60 + now.getMinutes()) % 90 + 1;
  document.querySelector("#minute").textContent = minute + "'";
}
updateMinute();
setInterval(updateMinute, 30000);

// ---------- highlight the tab of the section on screen ----------
const tabs = document.querySelectorAll(".tab");
const tabWatcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    tabs.forEach(t => t.classList.toggle("active", t.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main > section[id]").forEach(s => tabWatcher.observe(s));
tabs.forEach(t => t.addEventListener("click", () => play("tick")));

// ---------- sections fade up as they scroll into view ----------
const revealWatcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("seen");
    revealWatcher.unobserve(entry.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealWatcher.observe(el));

// ---------- hero: keepy-uppy with the bouncing ball ----------
const heroBall = document.querySelector("#hero-ball");
const keepyCount = document.querySelector("#keepy");
let keepyUps = 0;
heroBall.addEventListener("click", () => {
  keepyUps++;
  keepyCount.hidden = false;
  keepyCount.textContent = keepyUps === 1 ? "1 keepy-uppy" : keepyUps + " keepy-uppies";
  play("kick");
  if (keepyUps % 10 === 0) {
    confetti(30);
    showToast(`${keepyUps} keepy-uppies! Freestyle king 👑`);
  }
});

// the crest in the hero gives a little cheer
document.querySelector("#hero-crest").addEventListener("click", () => {
  play("goal");
  confetti(20);
});

// ---------- dressing room: flip the shirt ----------
const shirt = document.querySelector("#shirt");
shirt.addEventListener("click", () => {
  shirt.classList.toggle("flipped");
  play("tick");
});

// ---------- transfer window: the form writes an email ----------
document.querySelector("#offer-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.querySelector("#offer-name").value.trim();
  const deal = document.querySelector("#offer-type").value;
  const msg = document.querySelector("#offer-msg").value.trim();
  play("whistle");
  confetti(30);
  showToast("Offer sent to the club! 📨");
  const subject = encodeURIComponent(`Transfer offer (${deal}) from ${name}`);
  const body = encodeURIComponent(msg);
  setTimeout(() => (window.location.href = `mailto:aaa10489@nyu.edu?subject=${subject}&body=${body}`), 700);
  e.target.reset();
});
