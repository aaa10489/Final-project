/* =========================================================
   intro.js · the stadium intro, drawn with p5.js (Week 10b)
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

// ---------- start and finish (called from main.js / buttons) ----------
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
