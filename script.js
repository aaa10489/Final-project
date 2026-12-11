/* =========================================================
   Abdulla's Starting XI · script.js
   1. the squad (all the content for the players)
   2. sound effects (Tone.js)
   3. building the pitch
   4. player cards + scoring goals
   5. header: scoreboard minute, tabs, sound button
   6. dressing room shirt + transfer form
   ========================================================= */


/* ---------- 1. THE SQUAD ----------
   x = how far up the pitch (0 = my goal, 100 = their goal)
   y = how far across the pitch (0 = top touchline, 100 = bottom)
   star: true marks the four Communications Lab projects */
const squad = [
  {
    number: 1, name: "Abdulla", position: "Goalkeeper · Captain",
    x: 7, y: 50, keeper: true,
    text: "That's me. First-year Computer Science at NYU Abu Dhabi. I keep the team together, so the rest of my story is in the dressing room.",
    stats: ["CS · First year", "Football", "Film", "Tech"],
    goTo: "#dressing-room"
  },

  // defenders: the first weeks, where I learned the basics
  {
    number: 2, name: "30-Min Film", position: "Defender · Week 1",
    x: 24, y: 22,
    text: "Day one: a team of three, 30 minutes, one phone. We shot and edited a 90-second film from scratch. It became the film my first website premiered.",
    stats: ["Shot on a phone", "15 min shoot", "15 min edit"]
  },
  {
    number: 3, name: "Wireframes", position: "Defender · Week 1",
    x: 24, y: 50,
    text: "Two low-fidelity wireframes in Figma for the film's website. Boxes and arrows before any code, so I knew where everything would go.",
    stats: ["Figma", "2 versions", "Lo-fi"]
  },
  {
    number: 4, name: "First Page", position: "Defender · Week 2",
    x: 24, y: 78,
    text: "My first real web page: plain HTML and some CSS, published on GitHub Pages. Nothing fancy, but everything after this is built on it.",
    stats: ["HTML", "CSS", "GitHub Pages"],
    link: "https://aaa10489.github.io/Assignment-2b/",
    linkText: "See the first page →"
  },

  // midfield: the skills that connected everything
  {
    number: 5, name: "Storyboard", position: "Midfielder · Week 4",
    x: 46, y: 22,
    text: "After reading Scott McCloud's Understanding Comics, I sketched my first storyboard: the key moments of a comic, panel by panel.",
    stats: ["Understanding Comics", "Sketching", "Panels"]
  },
  {
    number: 6, name: "Recordings", position: "Midfielder · Week 7",
    x: 46, y: 50,
    text: "Going out with a recorder and collecting real sounds, then cleaning them up in Audacity. This is where the desert sound journey started.",
    stats: ["Field recording", "Audacity", "Noise reduction"]
  },
  {
    number: 8, name: "Camera Intro", position: "Midfielder · Week 9",
    x: 46, y: 78,
    text: "Our team's first clip on the Blackmagic camera: a 30–60 second introduction where we tested framing, focus, exposure and audio.",
    stats: ["Blackmagic camera", "1080p", "Group"]
  },

  // forwards: the four Communications Lab projects
  {
    number: 7, name: "Lucid Dreaming", position: "Forward · Project 1 · Website",
    x: 68, y: 13, star: true, img: "images/lucid.jpg",
    text: "The online premiere for our 30-minute film. Two girls walk in, but something doesn't feel right. The page plays with that unease: a starry night sky, a sneak peek, and a warning you're told not to open (you will).",
    stats: ["Solo", "HTML · CSS · JS", "Film embed", "Sep 2026"],
    link: "https://aaa10489.github.io/Project1-LucidDreaming-AbdullaAlzaabi/",
    linkText: "Watch the premiere →"
  },
  {
    number: 9, name: "Out of Bounds", position: "Forward · Project 2 · Comic",
    x: 84, y: 37, star: true, img: "images/comic.jpg",
    text: "A six-panel web comic. It starts in a normal library, until a book falls, the characters climb out and discover a world with depth. You scroll, follow the book and move your mouse to reveal the other side.",
    stats: ["With Sabrina & Sarah", "Original photos", "Interactive panels", "Oct 2026"],
    link: "https://xm2494.github.io/Project-2/",
    linkText: "Read the comic →"
  },
  {
    number: 10, name: "Lost in the Desert", position: "Forward · Project 3 · Sound",
    x: 84, y: 63, star: true, img: "images/desert.jpg",
    text: "A sound journey through the desert at night. We recorded our own sounds, then edited, layered and mixed them into a 2–3 minute story that lives on its own web page. Press start and listen.",
    stats: ["With Aljazei & Moza", "Field recordings", "Web audio", "Nov 2026"],
    link: "https://aaa10489.github.io/Project-3/",
    linkText: "Listen →"
  },
  {
    number: 11, name: "No Way Out", position: "Forward · Project 4 · Video",
    x: 68, y: 87, star: true, img: "images/nowayout.jpg",
    text: "An interactive film where your choices change Abdulla's story. Shot on the Blackmagic camera, edited by our team, and played through a web page that hands the viewer the decisions.",
    stats: ["With Meira & Moza", "Blackmagic camera", "Interactive video", "Nov 2026"],
    link: "https://msa9029-max.github.io/NoWayOut/",
    linkText: "Start the film →"
  }
];


/* ---------- 2. SOUND EFFECTS ----------
   All sounds are made live with Tone.js synths (Week 8b),
   so there are no audio files to download or credit. */
let soundOn = true;
let sfx = null;   // the synths are created after the first click

function setUpSounds() {
  if (typeof Tone === "undefined") return;   // Tone.js didn't load: stay silent
  Tone.start();

  const vibrato = new Tone.Vibrato(18, 0.25).toDestination();
  sfx = {
    whistle: new Tone.Synth({ oscillator: { type: "sine" }, volume: -14 }).connect(vibrato),
    kick: new Tone.MembraneSynth({ volume: -4 }).toDestination(),
    tick: new Tone.Synth({ oscillator: { type: "triangle" }, volume: -20 }).toDestination(),
    crowd: new Tone.NoiseSynth({
      noise: { type: "pink" },
      envelope: { attack: 0.3, decay: 0.4, sustain: 0.5, release: 1.2 },
      volume: -16
    }).connect(new Tone.Filter(1200, "bandpass").toDestination()),
    tune: new Tone.PolySynth(Tone.Synth, { volume: -14 }).toDestination()
  };
}

// one function per sound, each does nothing when sound is off
function play(name) {
  if (!soundOn || !sfx) return;
  const now = Tone.now();
  if (name === "whistle") {          // referee: two short blasts
    sfx.whistle.triggerAttackRelease(2900, 0.12, now);
    sfx.whistle.triggerAttackRelease(2900, 0.35, now + 0.22);
  } else if (name === "fulltime") {  // three blasts, last one long
    [0, 0.3, 0.6].forEach((t, i) => sfx.whistle.triggerAttackRelease(2900, i === 2 ? 0.8 : 0.18, now + t));
  } else if (name === "kick") {
    sfx.kick.triggerAttackRelease("C2", "16n", now);
  } else if (name === "tick") {
    sfx.tick.triggerAttackRelease("C6", "64n", now);
  } else if (name === "close") {
    sfx.tick.triggerAttackRelease("G4", "32n", now);
  } else if (name === "goal") {      // crowd roar + a little victory tune
    sfx.crowd.triggerAttackRelease(1.6, now);
    ["C5", "E5", "G5", "C6"].forEach((n, i) => sfx.tune.triggerAttackRelease(n, "16n", now + 0.1 + i * 0.12));
  }
}


/* ---------- 3. BUILDING THE PITCH ---------- */
const field = document.querySelector("#pitch-field");
const ball = document.querySelector("#ball");
const phoneScreen = window.matchMedia("(max-width: 640px)");

// on phones the pitch stands up, so x and y swap
function spot(p) {
  if (phoneScreen.matches) return { left: p.y, top: 100 - p.x };
  return { left: p.x, top: p.y };
}

squad.forEach((p, i) => {
  const btn = document.createElement("button");
  btn.className = "player" + (p.star ? " star" : "") + (p.keeper ? " keeper" : "");
  btn.setAttribute("aria-label", `#${p.number} ${p.name}`);
  btn.innerHTML = `<span class="face">${p.img ? "" : p.number}</span><span class="name">${p.name}</span>`;
  if (p.img) btn.querySelector(".face").style.backgroundImage = `url(${p.img})`;

  btn.addEventListener("mouseenter", () => play("tick"));
  btn.addEventListener("click", () => kickTo(i));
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


/* ---------- 4. PLAYER CARDS + GOALS ---------- */
const card = document.querySelector("#player-card");
const backdrop = document.querySelector("#card-backdrop");
let goals = 0;

// pass the ball to a player, then open their card
function kickTo(i) {
  const p = squad[i];
  const s = spot(p);
  play("kick");
  moveBall(s.left, s.top);
  setTimeout(() => openCard(p), 450);
}

function openCard(p) {
  document.querySelector("#card-number").textContent = p.number;
  document.querySelector("#card-position").textContent = p.position;
  document.querySelector("#card-title").textContent = p.name;
  document.querySelector("#card-text").textContent = p.text;
  document.querySelector("#card-stats").innerHTML = p.stats.map(s => `<li>${s}</li>`).join("");

  const img = document.querySelector("#card-img");
  img.hidden = !p.img;
  if (p.img) { img.src = p.img; img.alt = `Screenshot of ${p.name}`; }

  const link = document.querySelector("#card-link");
  link.hidden = !(p.link || p.goTo);
  link.href = p.link || p.goTo || "#";
  link.textContent = p.linkText || "Go to the dressing room →";
  link.target = p.link ? "_blank" : "_self";
  link.onclick = p.goTo ? closeCard : null;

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

// every project you open is a goal; four goals wins the match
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
      confetti(120);
      showToast("FULL TIME · ABDULLA 4 – 0 BUGS · Thanks for watching!", 5000);
    }, 2600);
  }
}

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


/* ---------- 5. HEADER ---------- */

// kick-off screen: the first click turns on sound
const kickoff = document.querySelector("#kickoff");
document.querySelector("#kickoff-btn").addEventListener("click", () => {
  setUpSounds();
  play("whistle");
  kickoff.classList.add("gone");
});
document.querySelector("#kickoff-quiet").addEventListener("click", () => {
  setUpSounds();
  setSound(false);
  kickoff.classList.add("gone");
});

// sound on/off button
const soundBtn = document.querySelector("#sound-btn");
function setSound(on) {
  soundOn = on;
  soundBtn.textContent = on ? "🔊" : "🔇";
}
soundBtn.addEventListener("click", () => {
  if (!sfx) setUpSounds();
  setSound(!soundOn);
  play("tick");
});

// the match minute is Abu Dhabi time squeezed into 90 minutes
function updateMinute() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Dubai" }));
  const minute = (now.getHours() * 60 + now.getMinutes()) % 90 + 1;
  document.querySelector("#minute").textContent = minute + "'";
}
updateMinute();
setInterval(updateMinute, 30000);

// highlight the tab of the section you're looking at
const tabs = document.querySelectorAll(".tab");
const watcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    tabs.forEach(t => t.classList.toggle("active", t.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main .section").forEach(s => watcher.observe(s));
tabs.forEach(t => t.addEventListener("click", () => play("tick")));


/* ---------- 6. DRESSING ROOM + TRANSFER WINDOW ---------- */
const shirt = document.querySelector("#shirt");
shirt.addEventListener("click", () => {
  shirt.classList.toggle("flipped");
  play("tick");
});

// the offer form writes an email for the visitor
document.querySelector("#offer-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.querySelector("#offer-name").value.trim();
  const msg = document.querySelector("#offer-msg").value.trim();
  play("whistle");
  showToast("Offer sent to the club! 📨");
  const subject = encodeURIComponent(`Transfer offer from ${name}`);
  const body = encodeURIComponent(msg);
  setTimeout(() => (window.location.href = `mailto:aaa10489@nyu.edu?subject=${subject}&body=${body}`), 600);
  e.target.reset();
});
