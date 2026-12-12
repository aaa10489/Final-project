/* =========================================================
   effects.js · celebration effects used all over the site
   ========================================================= */

// a message held up like a referee's card (styled in base.css)
let toastTimer;
function showToast(message, ms = 2200) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.hidden = true), ms);
}

// ticker tape that falls from the top of the screen
function confetti(amount) {
  const colours = ["#f2c230", "#c23b22", "#f4efe2", "#2f5d9e", "#2f8f46"];
  for (let i = 0; i < amount; i++) {
    const c = document.createElement("span");
    c.className = "tape";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colours[i % colours.length];
    c.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
    c.style.animationDelay = Math.random() * 0.4 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4200);
  }
}
