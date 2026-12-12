/* =========================================================
   shootout.js · penalty shootout
   Five penalties. Click where you want to shoot. The keeper
   guesses a side; top corners are too high for him to reach.
   Every goal unlocks one skill I picked up this semester.
   ========================================================= */

const goalmouth = document.querySelector("#goalmouth");
const gk = document.querySelector("#gk");
const shotBall = document.querySelector("#shot-ball");
const shootResult = document.querySelector("#shoot-result");
const shootDots = document.querySelectorAll(".shoot-score span");
const badges = document.querySelectorAll(".badge");
const againBtn = document.querySelector("#shoot-again");

const shoot = { taken: 0, scored: 0, busy: false };
const keeperSpots = [18, 50, 82];   // left, middle, right (% across the goal)

goalmouth.addEventListener("click", e => {
  if (shoot.busy || shoot.taken >= 5) return;
  shoot.busy = true;

  // where did you aim? (as % of the goal)
  const box = goalmouth.getBoundingClientRect();
  const x = ((e.clientX - box.left) / box.width) * 100;
  const y = ((e.clientY - box.top) / box.height) * 100;
  const aimZone = x < 33 ? 0 : x > 67 ? 2 : 1;
  const topCorner = y < 28 && aimZone !== 1;

  // the keeper picks a side at random
  const diveZone = Math.floor(Math.random() * 3);
  play("kick");
  gk.classList.remove("idle");
  gk.style.left = keeperSpots[diveZone] + "%";
  gk.style.rotate = diveZone === 0 ? "-70deg" : diveZone === 2 ? "70deg" : "0deg";
  gk.style.bottom = diveZone === 1 ? "0" : "12%";

  // the ball flies to where you clicked
  shotBall.style.left = x + "%";
  shotBall.style.bottom = (100 - y) + "%";
  shotBall.style.fontSize = "1.4rem";

  const saved = diveZone === aimZone && !topCorner;

  setTimeout(() => {
    const dot = shootDots[shoot.taken];
    shoot.taken++;
    if (saved) {
      dot.classList.add("out");
      dot.textContent = "✕";
      play("save");
      shootResult.textContent = ["Saved! He read that one.", "Denied! Try the corners.", "Ohhh, straight at him."][Math.floor(Math.random() * 3)];
    } else {
      dot.classList.add("in");
      dot.textContent = "✓";
      badges[shoot.scored].classList.add("won");
      shoot.scored++;
      goalmouth.classList.remove("shake");
      void goalmouth.offsetWidth;
      goalmouth.classList.add("shake");
      play("net");
      play("goal");
      confetti(25);
      shootResult.textContent = topCorner ? "TOP BINS! No keeper alive saves that." : "GOAL! Skill unlocked ↓";
    }
    setTimeout(resetShot, 1100);
  }, 450);
});

// put the ball back on the spot and the keeper back in the middle
function resetShot() {
  shotBall.style.transition = "none";
  shotBall.style.left = "50%";
  shotBall.style.bottom = "-60px";
  shotBall.style.fontSize = "2.2rem";
  void shotBall.offsetWidth;
  shotBall.style.transition = "";

  gk.style.left = "50%";
  gk.style.rotate = "0deg";
  gk.style.bottom = "0";
  gk.classList.add("idle");
  shoot.busy = false;

  if (shoot.taken === 5) {
    play("fulltime");
    shootResult.textContent = shoot.scored === 5
      ? "5 / 5. Perfect. Sign him up."
      : `You scored ${shoot.scored} / 5. ${shoot.scored >= 3 ? "We win the shootout!" : "The keeper had a good night."}`;
    againBtn.hidden = false;
  }
}

againBtn.addEventListener("click", () => {
  shoot.taken = 0;
  shoot.scored = 0;
  shootDots.forEach(d => { d.className = ""; d.textContent = ""; });
  badges.forEach(b => b.classList.remove("won"));
  shootResult.textContent = "";
  againBtn.hidden = true;
  play("whistle");
});
