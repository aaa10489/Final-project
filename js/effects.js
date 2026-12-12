/* =========================================================
   effects.js · celebration effects used all over the site
   ========================================================= */

// a pill message that pops up from the bottom of the screen
let toastTimer;
function showToast(message, ms = 2200) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.hidden = true), ms);
}

// little round confetti in the site colours
function confetti(amount) {
  const colours = ["#ffd43b", "#ff6b6b", "#74c0fc", "#69db7c", "#b197fc", "#ffffff"];
  for (let i = 0; i < amount; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colours[i % colours.length];
    c.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
    c.style.animationDelay = Math.random() * 0.4 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4200);
  }
}
