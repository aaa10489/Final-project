/* =========================================================
   Abdulla's Starting XI · script.js
   All the JavaScript for the site, in this order:
   1 sounds (Tone.js) · 2 goal messages + ticker tape
   3 the squad (all the player content) · 4 intro (p5.js)
   5 pitch · 6 match reports · 7 penalty shootout
   8 page controls (kick-off, tabs, shirt, form) · 9 scroll motion
   ========================================================= */

/* =========================================================
   SOUNDS · every sound on the site
   All sounds are made live with Tone.js synths (Week 8b),
   so there are no audio files to download or credit.
   ========================================================= */

let soundOn = true;
let sfx = null;   // the synths are built after the first click

function setUpSounds() {
  if (sfx || typeof Tone === "undefined") return;   // already built, or Tone.js didn't load
  Tone.start();

  const vibrato = new Tone.Vibrato(18, 0.25).toDestination();
  const crowdFilter = new Tone.Filter(1100, "bandpass").toDestination();

  sfx = {
    whistle: new Tone.Synth({ oscillator: { type: "sine" }, volume: -14 }).connect(vibrato),
    kick: new Tone.MembraneSynth({ volume: -4 }).toDestination(),
    tick: new Tone.Synth({ oscillator: { type: "triangle" }, volume: -20 }).toDestination(),
    crowd: new Tone.NoiseSynth({
      noise: { type: "pink" },
      envelope: { attack: 0.25, decay: 0.4, sustain: 0.6, release: 1.4 },
      volume: -14
    }).connect(crowdFilter),
    net: new Tone.NoiseSynth({
      noise: { type: "white" },
      envelope: { attack: 0.005, decay: 0.12, sustain: 0 },
      volume: -18
    }).toDestination(),
    tune: new Tone.PolySynth(Tone.Synth, { volume: -14 }).toDestination(),
    groan: new Tone.Synth({ oscillator: { type: "sawtooth" }, volume: -24 }).toDestination()
  };
}

// play a named sound (does nothing when sound is off)
function play(name) {
  if (!soundOn || !sfx) return;
  const now = Tone.now();

  switch (name) {
    case "whistle":   // referee: two short blasts
      sfx.whistle.triggerAttackRelease(2900, 0.12, now);
      sfx.whistle.triggerAttackRelease(2900, 0.35, now + 0.22);
      break;
    case "fulltime":  // three blasts, the last one long
      [0, 0.3, 0.6].forEach((t, i) => sfx.whistle.triggerAttackRelease(2900, i === 2 ? 0.8 : 0.18, now + t));
      break;
    case "kick":
      sfx.kick.triggerAttackRelease("C2", "16n", now);
      break;
    case "tick":
      sfx.tick.triggerAttackRelease("C6", "64n", now);
      break;
    case "close":
      sfx.tick.triggerAttackRelease("G4", "32n", now);
      break;
    case "net":
      sfx.net.triggerAttackRelease(0.15, now);
      break;
    case "goal":      // crowd roar + a little victory tune
      sfx.crowd.triggerAttackRelease(1.8, now);
      ["C5", "E5", "G5", "C6"].forEach((n, i) => sfx.tune.triggerAttackRelease(n, "16n", now + 0.1 + i * 0.12));
      break;
    case "roar":      // the big one, for the intro goal
      sfx.crowd.triggerAttackRelease(3, now);
      ["C5", "E5", "G5", "C6", "G5", "C6"].forEach((n, i) => sfx.tune.triggerAttackRelease(n, "16n", now + 0.2 + i * 0.13));
      break;
    case "save":      // the crowd goes "ohhh"
      sfx.groan.triggerAttackRelease("A3", 0.15, now);
      sfx.groan.triggerAttackRelease("F3", 0.5, now + 0.15);
      break;
  }
}


/* =========================================================
   GOAL MESSAGES · celebration effects used all over the site
   ========================================================= */

// a message held up like a referee's card (styled in style.css)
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


/* =========================================================
   SQUAD · all the content for the eleven players
   x = how far up the pitch (0 = my goal, 100 = their goal)
   y = how far across it (0 = top touchline, 100 = bottom)
   star: true marks the four Communications Lab projects,
   which also get a full match report (see the match reports section)
   ========================================================= */

const squad = [
  {
    number: 1, name: "Abdulla", position: "Goalkeeper · Captain",
    x: 7, y: 50, keeper: true,
    text: "That's me. Second-year Computer Science at NYU Abu Dhabi. I keep the team together, so the rest of my story is in the dressing room.",
    stats: ["CS · Second year", "Football", "Film", "Tech"],
    goTo: "#dressing-room", linkText: "Into the dressing room →"
  },

  // defenders: the first weeks, where I learned the basics
  {
    number: 2, name: "30-Min Film", position: "Defender · Week 1",
    x: 24, y: 20,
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
    x: 24, y: 80,
    text: "My first real web page: plain HTML and some CSS, published on GitHub Pages. Nothing fancy, but everything after this is built on it.",
    stats: ["HTML", "CSS", "GitHub Pages"],
    link: "https://aaa10489.github.io/Assignment-2b/", linkText: "See the first page →"
  },

  // midfield: the skills that connected everything
  {
    number: 5, name: "Storyboard", position: "Midfielder · Week 4",
    x: 46, y: 20,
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
    x: 46, y: 80,
    text: "Our team's first clip on the Blackmagic camera: a 30–60 second introduction where we tested framing, focus, exposure and audio.",
    stats: ["Blackmagic camera", "1080p", "Group"]
  },

  // forwards: the four Communications Lab projects
  {
    number: 7, name: "Lucid Dreaming", position: "Forward · Project 1 · Website",
    x: 67, y: 13, star: true, slug: "lucid",
    crest: "assets/lucid-crest.svg", shot: "assets/lucid-dreaming.jpg",
    text: "The online premiere for our 30-minute film. Two girls walk in, but something doesn't feel right. The page plays with that unease: a starry night sky, a sneak peek, and a warning you're told not to open (you will).",
    stats: ["Solo", "HTML · CSS · JS", "Film embed", "Sep 2026"],
    link: "https://aaa10489.github.io/Project1-LucidDreaming-AbdullaAlzaabi/", linkText: "Watch the premiere →",
    report: {
      tag: "Match 1 · Website",
      caption: "The landing page: night sky, blue title, one button.",
      score: "Full time: 1 film · 1 premiere · 0 sleep",
      quote: "Two girls walk in. But something doesn't feel right.",
      facts: [
        ["Kick-off", "23 September 2026"],
        ["Medium", "A web page for a film"],
        ["Squad", "Solo"],
        ["Tools", "HTML, CSS, JavaScript, GitHub Pages"],
        ["Key move", "A warning that begs you not to open it"]
      ]
    }
  },
  {
    number: 9, name: "Out of Bounds", position: "Forward · Project 2 · Comic",
    x: 85, y: 37, star: true, slug: "comic",
    crest: "assets/comic-crest.svg", shot: "assets/out-of-bounds.jpg",
    text: "A six-panel web comic. It starts in a normal library, until a book falls, the characters climb out and discover a world with depth. You scroll, follow the book and move your mouse to reveal the other side.",
    stats: ["With Sabrina & Sarah", "Original photos", "Interactive panels", "Oct 2026"],
    link: "https://xm2494.github.io/Project-2/", linkText: "Read the comic →",
    report: {
      tag: "Match 2 · Comic",
      caption: "The library shelf, right before the book falls.",
      score: "Full time: 6 panels · 1 falling book · 1 new world",
      quote: "Our whole world was only in there...",
      facts: [
        ["Kick-off", "12 October 2026"],
        ["Medium", "Interactive web comic"],
        ["Squad", "Abdulla, Sabrina, Sarah"],
        ["Tools", "Photography, Photoshop, HTML, CSS, JavaScript"],
        ["Key move", "Move the mouse to see the other side"]
      ]
    }
  },
  {
    number: 10, name: "Lost in the Desert", position: "Forward · Project 3 · Sound",
    x: 78, y: 63, star: true, slug: "desert",
    crest: "assets/desert-crest.svg", shot: "assets/lost-in-the-desert.jpg",
    text: "A sound journey through the desert at night. We recorded our own sounds, then edited, layered and mixed them into a 2–3 minute story that lives on its own web page. Press start and listen.",
    stats: ["With Aljazei & Moza", "Field recordings", "Web audio", "Nov 2026"],
    link: "https://aaa10489.github.io/Project-3/", linkText: "Listen →",
    report: {
      tag: "Match 3 · Sound",
      caption: "The start screen. Everything after this is sound.",
      score: "Full time: 2–3 minutes · 1 night · 0 maps",
      quote: "Lost in the Desert. Press start.",
      facts: [
        ["Kick-off", "4 November 2026"],
        ["Medium", "Sound piece on an interactive page"],
        ["Squad", "Abdulla, Aljazei, Moza"],
        ["Tools", "Field recorder, Audacity, HTML, CSS, JavaScript"],
        ["Key move", "Original desert recordings, layered and mixed"]
      ]
    }
  },
  {
    number: 11, name: "No Way Out", position: "Forward · Project 4 · Video",
    x: 67, y: 87, star: true, slug: "nowayout",
    crest: "assets/nowayout-crest.svg", shot: "assets/no-way-out.jpg",
    text: "An interactive film where your choices change Abdulla's story. Shot on the Blackmagic camera, edited by our team, and played through a web page that hands the viewer the decisions.",
    stats: ["With Meira & Moza", "Blackmagic camera", "Interactive video", "Nov 2026"],
    link: "https://msa9029-max.github.io/NoWayOut/", linkText: "Start the film →",
    report: {
      tag: "Match 4 · Video",
      caption: "The title screen, just before you make your first choice.",
      score: "Full time: 1 film · your choices · still no way out",
      quote: "Your choices can change Abdulla's story.",
      facts: [
        ["Kick-off", "25 November 2026"],
        ["Medium", "Interactive film"],
        ["Squad", "Abdulla, Meira, Moza"],
        ["Tools", "Blackmagic Pocket Cinema 4K, video editing, HTML, CSS, JavaScript"],
        ["Key move", "The viewer makes the choices"]
      ]
    }
  }
];


/* =========================================================
   INTRO · the stadium intro, drawn with p5.js (Week 10b)
   It is not a video: every frame is drawn by draw() below.
   Night stadium -> I run onto the ball -> shoot -> top corner
   -> GOAL! -> my name comes up.

   How it works:
   - setup() makes the canvas once and puts it inside #intro
   - draw() runs about 60 times a second; t is the number of
     seconds since the intro started, and everything is
     positioned from t (that is the whole "animation")
   - noLoop() pauses draw() until the intro starts, loop() runs it
   ========================================================= */

let introStart = 0;        // millis() when the intro began
let introOn = false;
let crowd = [];            // little dots in the stands
let flashes = [];          // camera flashes after the goal
let fired = {};            // timed events that already happened

const introEl = document.querySelector("#intro");
const caption = document.querySelector("#commentary");
const introTitle = document.querySelector("#intro-title");

// commentary lines and the second they appear
const commentary = [
  [0.2, "Matchday in Abu Dhabi. Floodlights on."],
  [1.4, "Alzaabi picks it up at the edge of the box..."],
  [2.9, "He shoots..."],
  [3.9, "GOAL! Top corner!"],
  [5.6, "Ladies and gentlemen, your Starting XI."]
];

// ---------- p5: runs once when the page loads ----------
function setup() {
  const c = createCanvas(windowWidth, windowHeight);
  c.parent("intro");
  makeCrowd();
  noLoop();                // wait until the kick-off button is pressed
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  makeCrowd();
}

function makeCrowd() {
  const colours = ["#f2c230", "#c23b22", "#f4efe2", "#2f5d9e", "#2f8f46"];
  crowd = [];
  for (let i = 0; i < 700; i++) {
    crowd.push({
      x: random(width),
      y: random(height * 0.14, height * 0.42),
      c: colours[i % colours.length],
      p: random(TWO_PI)
    });
  }
}

// a 0..1 value for "how far through" a stretch of time we are
function progress(t, from, length) {
  return constrain((t - from) / length, 0, 1);
}

// ease in and out, so movement does not look robotic
// (not called smooth() because p5 already has a smooth() function)
function easeInOut(k) {
  return k * k * (3 - 2 * k);
}

// ---------- a simple footballer: head, shirt, legs ----------
function footballer(x, y, s, shirt, step, kicking) {
  push();
  translate(x, y);
  scale(s);
  stroke("#1a1a1a");
  strokeWeight(7);
  // legs swing back and forth while running
  const swing = sin(step) * 0.6;
  line(0, -40, sin(swing) * 22, 0);
  if (kicking) line(0, -40, -26, -14);
  else line(0, -40, -sin(swing) * 22, 0);
  // shirt (a rounded rectangle)
  noStroke();
  fill(shirt);
  rect(-12, -80, 24, 42, 10);
  // head and hair
  fill("#e8b98f");
  circle(0, -92, 22);
  fill("#1a1a1a");
  arc(0, -95, 22, 22, PI, TWO_PI);
  pop();
}

// ---------- one frame ----------
function draw() {
  const t = (millis() - introStart) / 1000;
  const horizon = height * 0.45;
  const cx = width / 2;

  // sky and stands
  background("#0f2416");
  noStroke();
  fill("#16301e");
  rect(0, height * 0.12, width, horizon - height * 0.12);

  // crowd: after the goal they jump faster and higher
  const party = t > 3.9 ? 1 : 0.25;
  for (const d of crowd) {
    fill(d.c);
    circle(d.x, d.y + sin(t * (t > 3.9 ? 12 : 3) + d.p) * 2.5 * party, 4);
  }

  // floodlights: two flat lamps with a soft glow
  for (const fx of [width * 0.08, width * 0.92]) {
    fill(255, 248, 220, 40);
    circle(fx, height * 0.06, width * 0.35);
    fill("#f4efe2");
    rect(fx - 26, height * 0.05, 52, 14, 7);
  }

  // pitch with mowing stripes (stripes get taller towards us)
  for (let i = 0; i < 12; i++) {
    const y1 = lerp(horizon, height, pow(i / 12, 1.5));
    const y2 = lerp(horizon, height, pow((i + 1) / 12, 1.5));
    fill(i % 2 ? "#2f8f46" : "#38a052");
    rect(0, y1, width, y2 - y1 + 1);
  }

  // penalty box lines
  stroke(244, 239, 226, 220);
  strokeWeight(3);
  noFill();
  line(0, horizon, width, horizon);
  beginShape();
  vertex(cx - width * 0.22, horizon);
  vertex(cx - width * 0.34, height * 0.68);
  vertex(cx + width * 0.34, height * 0.68);
  vertex(cx + width * 0.22, horizon);
  endShape();

  // the goal (wider on phones) and its net, which bulges on impact
  const gw = min(width * (width < 700 ? 0.62 : 0.3), 420);
  const gh = gw * 0.34;
  const gx = cx - gw / 2;
  const target = { x: gx + gw * 0.86, y: horizon - gh * 0.78 };
  const bulge = t > 3.9 ? max(0, 1 - (t - 3.9) * 1.6) : 0;

  stroke(244, 239, 226, 90);
  strokeWeight(1);
  for (let i = 0; i <= 14; i++) {
    const x = gx + (gw / 14) * i;
    line(x, horizon - gh, x, horizon - 14 * bulge);
  }
  for (let j = 0; j <= 5; j++) {
    const y = horizon - (gh / 5) * j;
    line(gx, y - 10 * bulge, gx + gw, y - 10 * bulge);
  }
  stroke("#f4efe2");
  strokeWeight(6);
  line(gx, horizon, gx, horizon - gh);
  line(gx, horizon - gh, gx + gw, horizon - gh);
  line(gx + gw, horizon - gh, gx + gw, horizon);

  // the keeper dives, too late
  const dive = easeInOut(progress(t, 3.35, 0.5));
  push();
  translate(lerp(cx, cx + gw * 0.36, dive), horizon - 2 - dive * gh * 0.25);
  rotate(dive * 1.2);
  footballer(0, 0, 0.55, "#c23b22", t * 2, false);
  pop();

  // the ball: sits still, then curls into the top corner
  const start = { x: cx + width * 0.02, y: height * 0.8 };
  const curl = { x: cx + width * 0.34, y: height * 0.42 };
  const k = easeInOut(progress(t, 2.95, 0.95));
  let size = min(width, height) * 0.044;
  let bx = start.x, by = start.y;
  if (t > 2.95) {
    // a quadratic curve from the spot, bent by "curl", into the corner
    bx = (1 - k) * (1 - k) * start.x + 2 * (1 - k) * k * curl.x + k * k * target.x;
    by = (1 - k) * (1 - k) * start.y + 2 * (1 - k) * k * curl.y + k * k * target.y;
    size = lerp(size, size * 0.35, k);
  }
  noStroke();
  fill(0, 60);
  ellipse(bx, t > 2.95 ? lerp(start.y, horizon, k) + size / 2 : by + size / 2, size, size * 0.35);
  stroke("#1a1a1a");
  strokeWeight(2);
  fill("#f4efe2");
  circle(bx, by, size);

  // me: run in from the bottom left, strike, then slide to the corner flag
  const run = easeInOut(progress(t, 1.0, 1.9));
  const px = lerp(width * 0.22, start.x - width * 0.045, run);
  const py = lerp(height * 1.08, start.y + 6, run);
  const s = min(width, height) / 420;
  if (t > 4.1) {
    const slide = easeInOut(progress(t, 4.1, 1.2));
    footballer(lerp(px, width * 0.12, slide), py + 10 * slide, s, "#2f8f46", 0, false);
  } else {
    footballer(px, py, s, "#2f8f46", run < 1 ? t * 14 : 0, t > 2.85 && t < 3.3);
  }

  // after the goal: camera flashes + big GOAL!
  if (t > 3.9) {
    if (random() < 0.5) flashes.push({ x: random(width), y: random(height * 0.14, height * 0.42), life: 1 });
    noStroke();
    for (const f of flashes) {
      fill(255, 255, 255, 255 * f.life);
      circle(f.x, f.y, 12 * f.life + 4);
      f.life -= 0.08;
    }
    flashes = flashes.filter(f => f.life > 0);

    const grow = progress(t, 3.9, 0.35);
    const fade = progress(t, 5.4, 0.4);
    if (fade < 1) {
      push();
      translate(cx + random(-1, 1) * (1 - grow) * 14, height * 0.3);
      scale(lerp(2.5, 1, grow));
      textFont("Anton");
      textAlign(CENTER, CENTER);
      textSize(min(width * 0.17, 180));
      stroke(26, 26, 26, 255 * (1 - fade));
      strokeWeight(12);
      fill(242, 194, 48, 255 * (1 - fade));
      text("GOAL!", 0, 0);
      pop();
    }
  }

  // white flash on impact, then darken behind the title card
  noStroke();
  if (t > 3.9 && t < 4.15) {
    fill(255, 255, 255, 150 * (1 - (t - 3.9) / 0.25));
    rect(0, 0, width, height);
  }
  if (t > 5.6) {
    fill(15, 36, 22, 140 * progress(t, 5.6, 0.6));
    rect(0, 0, width, height);
  }

  // timed events: captions, sounds, title
  commentary.forEach(([at, words], i) => once("line" + i, at, t, () => (caption.textContent = words)));
  once("whistle", 0.3, t, () => play("whistle"));
  once("kick", 2.95, t, () => play("kick"));
  once("net", 3.9, t, () => { play("net"); play("roar"); });
  once("title", 5.8, t, () => introTitle.classList.add("show"));
}

// run fn the first time t passes "at"
function once(key, at, t, fn) {
  if (t >= at && !fired[key]) {
    fired[key] = true;
    fn();
  }
}

// ---------- start and finish (called from the page controls section / buttons) ----------
function startIntro() {
  document.body.classList.add("locked");
  introEl.hidden = false;
  resizeCanvas(windowWidth, windowHeight);
  introStart = millis();
  introOn = true;
  loop();
}

function endIntro() {
  introEl.classList.add("gone");
  document.body.classList.remove("locked");
  setTimeout(() => {
    noLoop();
    introOn = false;
    introEl.hidden = true;
  }, 800);
}

document.querySelector("#skip-intro").addEventListener("click", () => { play("tick"); endIntro(); });
document.querySelector("#enter-stadium").addEventListener("click", () => { play("whistle"); endIntro(); });


/* =========================================================
   PITCH · the Starting XI pitch
   Click a player: the ball is passed to them and their card
   opens. Each of the four projects you open counts as a goal.
   ========================================================= */

const field = document.querySelector("#pitch-field");
const ball = document.querySelector("#ball");
const card = document.querySelector("#player-card");
const backdrop = document.querySelector("#card-backdrop");
let goals = 0;

// is the screen phone-sized? (same 640px as the media query in style.css)
function isPhone() {
  return window.innerWidth <= 640;
}

// on phones the pitch stands up, so x and y swap
function spot(p) {
  if (isPhone()) return { left: p.y, top: 100 - p.x };
  return { left: p.x, top: p.y };
}

// ---------- put the eleven players on the pitch ----------
// For each player in the squad section, make a <button> and add it to the pitch.
squad.forEach(p => {
  const btn = document.createElement("button");
  btn.className = "player";
  if (p.star) btn.classList.add("star");
  if (p.keeper) btn.classList.add("keeper");
  btn.setAttribute("aria-label", "#" + p.number + " " + p.name);

  // the round magnet (a number, or the crest for projects) + the name tag
  btn.innerHTML = `<span class="face">${p.star ? "" : p.number}</span><span class="name">${p.name}</span>`;
  if (p.crest) btn.querySelector(".face").style.backgroundImage = `url(${p.crest})`;

  btn.addEventListener("mouseenter", () => play("tick"));
  btn.addEventListener("click", () => passTo(p));
  p.el = btn;
  field.appendChild(btn);
});

// move every player to their spot (again when the window is resized).
// Before kick-off they all wait in the tunnel, just below the pitch.
let walkedOn = false;
function placePlayers() {
  squad.forEach(p => {
    const s = walkedOn ? spot(p) : { left: 50, top: 115 };
    p.el.style.left = s.left + "%";
    p.el.style.top = s.top + "%";
  });
}
placePlayers();
window.addEventListener("resize", placePlayers);

// called by the scroll motion section when the pitch scrolls into view:
// the players run out one after another (the CSS transition does the running)
function walkOn() {
  if (walkedOn) return;
  walkedOn = true;
  squad.forEach((p, i) => (p.el.style.transitionDelay = i * 0.09 + "s"));
  placePlayers();
  play("whistle");
  // after they arrive, remove the delay so later moves happen straight away
  setTimeout(() => squad.forEach(p => (p.el.style.transitionDelay = "0s")), 2000);
}

function moveBall(left, top) {
  ball.style.left = left + "%";
  ball.style.top = top + "%";
}

// ---------- pass the ball, then open the card ----------
function passTo(p) {
  const s = spot(p);
  play("kick");
  moveBall(s.left, s.top);
  setTimeout(() => openCard(p), 450);   // wait for the ball to arrive
}

function openCard(p) {
  // number circle, or the crest for the four projects
  const number = document.querySelector("#card-number");
  number.classList.toggle("crest", Boolean(p.crest));
  number.innerHTML = p.crest ? `<img src="${p.crest}" alt="">` : p.number;

  document.querySelector("#card-position").textContent = p.position;
  document.querySelector("#card-title").textContent = p.name;
  document.querySelector("#card-text").textContent = p.text;
  document.querySelector("#card-stats").innerHTML = p.stats.map(s => `<li>${s}</li>`).join("");

  const img = document.querySelector("#card-img");
  img.hidden = !p.shot;
  if (p.shot) {
    img.src = p.shot;
    img.alt = "Screenshot of " + p.name;
  }

  // main button: the project itself, or a jump to the dressing room
  const link = document.querySelector("#card-link");
  link.hidden = !(p.link || p.goTo);
  link.href = p.link || p.goTo || "#";
  link.textContent = p.linkText || "";
  link.target = p.link ? "_blank" : "_self";
  link.onclick = p.goTo ? closeCard : null;

  // second button: the match report further down the page
  const more = document.querySelector("#card-report");
  more.hidden = !p.report;
  more.href = "#report-" + p.slug;
  more.onclick = closeCard;

  card.hidden = false;
  backdrop.hidden = false;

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
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeCard();
});

// ---------- goals: open all four projects to win ----------
function scoreGoal(p) {
  p.scored = true;
  p.el.classList.add("scored");
  goals++;

  // update the scoreboard and make the number flash
  const goalsEl = document.querySelector("#goals");
  goalsEl.textContent = goals;
  goalsEl.classList.remove("pop");
  void goalsEl.offsetWidth;          // trick to restart a CSS animation
  goalsEl.classList.add("pop");

  play("goal");
  confetti(40);
  showToast("Goal! " + p.name);

  if (goals === 4) {
    setTimeout(() => {
      play("fulltime");
      confetti(120);
      showToast("Full time: Abdulla 4, Bugs 0", 5000);
    }, 2600);
  }
}


/* =========================================================
   MATCH REPORTS · writes a newspaper-style match report for
   each project, using the information in the squad section
   ========================================================= */

const reportsBox = document.querySelector("#reports-list");

// only the four projects have a "report" in the squad section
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


/* =========================================================
   SHOOTOUT · penalty shootout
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
  shotBall.style.width = "28px";      // smaller = further away

  const saved = diveZone === aimZone && !topCorner;

  setTimeout(() => {
    const dot = shootDots[shoot.taken];
    shoot.taken++;
    if (saved) {
      dot.classList.add("out");
      dot.textContent = "×";
      play("save");
      shootResult.textContent = ["Saved. He read that one.", "Denied. Try the corners.", "Straight at him."][Math.floor(Math.random() * 3)];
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
      shootResult.textContent = topCorner ? "Top bins. Unstoppable." : "Goal. Skill unlocked.";
    }
    setTimeout(resetShot, 1100);
  }, 450);
});

// put the ball back on the spot and the keeper back in the middle
function resetShot() {
  shotBall.style.transition = "none";
  shotBall.style.left = "50%";
  shotBall.style.bottom = "-60px";
  shotBall.style.width = "46px";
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
      ? "5 out of 5. Sign him up."
      : `${shoot.scored} out of 5. ${shoot.scored >= 3 ? "We win the shootout." : "The keeper had a good night."}`;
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


/* =========================================================
   PAGE CONTROLS · everything that ties the page together:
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
  startIntro();                 // in the intro section
}
document.querySelector("#kickoff-btn").addEventListener("click", () => kickOff(true));
document.querySelector("#kickoff-quiet").addEventListener("click", () => kickOff(false));

// ---------- sound on / off ----------
const soundBtn = document.querySelector("#sound-btn");
function setSound(on) {
  soundOn = on;                 // soundOn lives in the sounds section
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


/* =========================================================
   SCROLL MOTION · makes the page move while you scroll
   Uses one "scroll" event listener (Weeks 3-4: events).
   - elements with class "reveal" get the class "in" once
     they come onto the screen (style.css does the sliding)
   - numbers with data-count count up from 0
   - the ball on the header rolls along as you scroll
   - the players walk onto the pitch when you reach it
   ========================================================= */

// the match reports are made by the match reports section, so give them their slide-in classes here:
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
      el.classList.add("done");     // little thump at the end (style.css)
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
  if (pitchBox.getBoundingClientRect().top < window.innerHeight * 0.6) walkOn();   // walkOn() is in the pitch section
}

window.addEventListener("scroll", onScroll);
window.addEventListener("resize", onScroll);
onScroll();
