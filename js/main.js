/* =========================================================
   main.js · everything that ties the page together:
   kick-off, sound button, scoreboard clock, tabs,
   keepy-uppies, the shirt and the transfer form
   ========================================================= */

// ---------- kick-off: the first click turns sound on and starts the intro ----------
// (browsers only allow sound after the visitor has clicked something)
const kickoffScreen = document.querySelector("#kickoff");
function kickOff(withSound) {
  setUpSounds();
  setSound(withSound);
  kickoffScreen.classList.add("gone");
  startIntro();                 // in intro.js
}
document.querySelector("#kickoff-btn").addEventListener("click", () => kickOff(true));
document.querySelector("#kickoff-quiet").addEventListener("click", () => kickOff(false));

// ---------- sound on / off ----------
const soundBtn = document.querySelector("#sound-btn");
function setSound(on) {
  soundOn = on;                 // soundOn lives in sounds.js
  soundBtn.textContent = on ? "Sound: on" : "Sound: off";
}
soundBtn.addEventListener("click", () => {
  setUpSounds();
  setSound(!soundOn);
  play("tick");
});

// ---------- the match minute: Abu Dhabi time squeezed into 90 minutes ----------
function updateMinute() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dubai" }));
  const minute = (now.getHours() * 60 + now.getMinutes()) % 90 + 1;
  document.querySelector("#minute").textContent = minute + "'";
}
updateMinute();
setInterval(updateMinute, 30000);   // check again every 30 seconds

// ---------- highlight the tab of the section you are looking at ----------
// On every scroll, find the last section whose top has passed the middle of the screen.
const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll("main > section[id]");
function highlightTab() {
  let current = "";
  sections.forEach(section => {
    if (section.getBoundingClientRect().top < window.innerHeight / 2) current = section.id;
  });
  tabs.forEach(tab => tab.classList.toggle("active", tab.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", highlightTab);
highlightTab();
tabs.forEach(tab => tab.addEventListener("click", () => play("tick")));

// ---------- cover: keepy-uppies with the bouncing ball ----------
const juggleBall = document.querySelector("#juggle-ball");
const juggleCount = document.querySelector("#juggle-count");
let keepyUps = 0;
juggleBall.addEventListener("click", () => {
  keepyUps++;
  juggleCount.textContent = keepyUps + (keepyUps === 1 ? " keepy-uppy" : " keepy-uppies");
  play("kick");
  if (keepyUps % 10 === 0) {    // every 10th one gets a celebration
    confetti(30);
    showToast(keepyUps + " keepy-uppies!");
  }
});

// ---------- dressing room: flip the shirt ----------
const shirt = document.querySelector("#shirt");
shirt.addEventListener("click", () => {
  shirt.classList.toggle("flipped");
  play("tick");
});

// ---------- transfer window: the form writes an email ----------
// A "mailto:" link opens the visitor's email app with the subject and text filled in.
document.querySelector("#offer-form").addEventListener("submit", e => {
  e.preventDefault();           // stop the page from reloading
  const name = document.querySelector("#offer-name").value.trim();
  const deal = document.querySelector("#offer-type").value;
  const msg = document.querySelector("#offer-msg").value.trim();
  play("whistle");
  showToast("Offer sent to the club");
  const subject = encodeURIComponent("Transfer offer (" + deal + ") from " + name);
  const body = encodeURIComponent(msg);
  setTimeout(() => {
    window.location.href = "mailto:aaa10489@nyu.edu?subject=" + subject + "&body=" + body;
  }, 700);
  e.target.reset();
});
