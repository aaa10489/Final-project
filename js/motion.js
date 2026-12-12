/* =========================================================
   motion.js · makes the page move while you scroll
   Uses one "scroll" event listener (Weeks 3-4: events).
   - elements with class "reveal" get the class "in" once
     they come onto the screen (the CSS does the sliding)
   - numbers with data-count count up from 0
   - the ball on the header rolls along as you scroll
   - the players walk onto the pitch when you reach it
   ========================================================= */

// the match reports are made by reports.js, so give them their slide-in classes here:
// the photo comes in from one side and the text from the other
document.querySelectorAll(".report").forEach((report, i) => {
  const photo = report.querySelector("figure");
  const text = report.querySelector(".report-body > div");
  report.querySelector("h3").classList.add("reveal");
  photo.classList.add("reveal", i % 2 === 0 ? "from-left" : "from-right");
  text.classList.add("reveal", i % 2 === 0 ? "from-right" : "from-left");
  text.style.setProperty("--delay", "0.15s");
});

// stagger groups: each child waits a little longer than the one before
document.querySelectorAll(".stagger").forEach(group => {
  [...group.children].forEach((child, i) => {
    child.classList.add("reveal");
    child.style.setProperty("--delay", i * 0.1 + "s");
  });
});

// ---------- count a number up from 0 ----------
function countUp(el) {
  const target = Number(el.dataset.count);
  let n = 0;
  const timer = setInterval(() => {
    n++;
    el.textContent = n;
    play("tick");
    if (n >= target) {
      clearInterval(timer);
      el.classList.add("done");     // little thump at the end (motion.css)
    }
  }, 900 / target);                 // bigger numbers count faster, all finish in ~1s
}

// ---------- check everything on every scroll ----------
const revealItems = document.querySelectorAll(".reveal");
const progressBall = document.querySelector("#progress-ball");
const pitchBox = document.querySelector("#pitch-field");

function onScroll() {
  const screenBottom = window.innerHeight * 0.88;

  // slide things in
  revealItems.forEach(el => {
    if (!el.classList.contains("in") && el.getBoundingClientRect().top < screenBottom) {
      el.classList.add("in");
      el.querySelectorAll("[data-count]").forEach(countUp);
    }
  });

  // roll the header ball: 0 at the top of the page, 1 at the bottom
  const progress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  progressBall.style.left = progress * (window.innerWidth - 26) + "px";
  progressBall.style.rotate = progress * 1440 + "deg";

  // players walk out when the pitch is halfway up the screen
  if (pitchBox.getBoundingClientRect().top < window.innerHeight * 0.6) walkOn();   // walkOn() is in pitch.js
}

window.addEventListener("scroll", onScroll);
window.addEventListener("resize", onScroll);
onScroll();
