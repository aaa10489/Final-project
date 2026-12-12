/* =========================================================
   intro.js · the stadium intro
   A short "broadcast" drawn on a <canvas>: night stadium,
   I run onto the ball, shoot, top corner, the crowd goes wild,
   then my name lands on screen.
   ========================================================= */

const intro = {
  el: document.querySelector("#intro"),
  canvas: document.querySelector("#intro-canvas"),
  caption: document.querySelector("#commentary"),
  title: document.querySelector("#intro-title"),
  running: false,
  start: 0,
  fired: {},      // which timed events already happened
  crowd: [],      // dots in the stands
  flashes: []     // camera flashes after the goal
};
const ctx = intro.canvas.getContext("2d");

// commentary lines, shown at these times (seconds)
const lines = [
  [0.2, "Matchday in Abu Dhabi. The floodlights are on..."],
  [1.4, "Alzaabi picks it up on the edge of the box..."],
  [2.9, "He shoots!"],
  [3.9, "GOOOOAL! Top corner! What a strike!"],
  [5.6, "Ladies and gentlemen... your Starting XI."]
];

// ---------- set up the canvas size and the crowd ----------
function sizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  intro.w = intro.canvas.clientWidth;
  intro.h = intro.canvas.clientHeight;
  intro.canvas.width = intro.w * ratio;
  intro.canvas.height = intro.h * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const colours = ["#ffd43b", "#ff6b6b", "#74c0fc", "#ffffff", "#69db7c", "#b197fc"];
  intro.crowd = [];
  for (let i = 0; i < 900; i++) {
    intro.crowd.push({
      x: Math.random(),
      y: 0.14 + Math.random() * 0.29,
      c: colours[i % colours.length],
      p: Math.random() * Math.PI * 2
    });
  }
}

// ---------- small drawing helpers ----------
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = t => Math.max(0, Math.min(1, t));
const ease = t => t * t * (3 - 2 * t);

// a simple round footballer: head, body, arms and legs that swing
function drawPerson(x, y, s, kit, phase, kicking) {
  const swing = Math.sin(phase) * 0.6;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#1b3a26";
  ctx.lineWidth = 7 * s;
  // legs
  ctx.beginPath();
  ctx.moveTo(x, y - 40 * s);
  ctx.lineTo(x + Math.sin(swing) * 22 * s, y);
  ctx.moveTo(x, y - 40 * s);
  const kickLeg = kicking ? -1.1 : -swing;
  ctx.lineTo(x + Math.sin(kickLeg) * 26 * s, y - (kicking ? 12 : 0) * s);
  ctx.stroke();
  // body (shirt)
  ctx.strokeStyle = kit;
  ctx.lineWidth = 18 * s;
  ctx.beginPath();
  ctx.moveTo(x, y - 44 * s);
  ctx.lineTo(x, y - 76 * s);
  ctx.stroke();
  // arms
  ctx.lineWidth = 6 * s;
  ctx.strokeStyle = "#f2c9a0";
  ctx.beginPath();
  ctx.moveTo(x, y - 72 * s);
  ctx.lineTo(x - 20 * s, y - 56 * s + swing * 14 * s);
  ctx.moveTo(x, y - 72 * s);
  ctx.lineTo(x + 20 * s, y - 56 * s - swing * 14 * s);
  ctx.stroke();
  // head
  ctx.fillStyle = "#f2c9a0";
  ctx.beginPath();
  ctx.arc(x, y - 92 * s, 11 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1b3a26";   // hair
  ctx.beginPath();
  ctx.arc(x, y - 95 * s, 11 * s, Math.PI, 0);
  ctx.fill();
}

function drawBall(x, y, r, spin) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(spin);
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#1b3a26";
  ctx.lineWidth = Math.max(1.5, r * 0.18);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#1b3a26";
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.lineTo(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42);
  }
  ctx.fill();
  ctx.restore();
}

// ---------- one frame of the broadcast ----------
function drawScene(t) {
  const { w, h } = intro;
  const horizon = h * 0.45;
  const cx = w / 2;

  // night sky
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, "#050d09");
  sky.addColorStop(1, "#123524");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizon);

  // the stands and the crowd (they jump after the goal)
  ctx.fillStyle = "#0a1a12";
  ctx.fillRect(0, h * 0.13, w, horizon - h * 0.13);
  const party = t > 3.9 ? 1 : 0.25;
  intro.crowd.forEach(d => {
    const jump = Math.sin(t * (party > 0.5 ? 12 : 3) + d.p) * 2.5 * party;
    ctx.fillStyle = d.c;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.arc(d.x * w, d.y * h + jump, 2.4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // floodlights
  [w * 0.08, w * 0.92].forEach(fx => {
    const glow = ctx.createRadialGradient(fx, h * 0.07, 0, fx, h * 0.07, w * 0.35);
    glow.addColorStop(0, "rgba(255, 250, 215, 0.55)");
    glow.addColorStop(1, "rgba(255, 250, 215, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff9ec";
    ctx.beginPath();
    ctx.roundRect(fx - 26, h * 0.05, 52, 16, 8);
    ctx.fill();
  });

  // the pitch, in perspective, with mowing stripes
  for (let i = 0; i < 12; i++) {
    const y1 = lerp(horizon, h, (i / 12) ** 1.5);
    const y2 = lerp(horizon, h, ((i + 1) / 12) ** 1.5);
    ctx.fillStyle = i % 2 ? "#37b24d" : "#40c057";
    ctx.fillRect(0, y1, w, y2 - y1 + 1);
  }

  // penalty box lines
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, horizon);
  ctx.lineTo(w, horizon);
  ctx.moveTo(cx - w * 0.22, horizon);
  ctx.lineTo(cx - w * 0.34, h * 0.68);
  ctx.lineTo(cx + w * 0.34, h * 0.68);
  ctx.lineTo(cx + w * 0.22, horizon);
  ctx.stroke();

  // the goal and its net (the net bulges when the ball hits it)
  const gw = Math.min(w * (w < 700 ? 0.62 : 0.3), 420);   // wider goal on phones
  const gh = gw * 0.34;
  const gx = cx - gw / 2;
  const gy = horizon;
  const target = { x: gx + gw * 0.86, y: gy - gh * 0.78 };
  const bulge = t > 3.9 ? Math.max(0, 1 - (t - 3.9) * 1.6) : 0;

  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 14; i++) {
    const x = gx + (gw / 14) * i;
    ctx.beginPath();
    ctx.moveTo(x, gy - gh);
    ctx.quadraticCurveTo(x + (x - target.x) * -0.05 * bulge, gy - gh / 2 - 14 * bulge, x, gy);
    ctx.stroke();
  }
  for (let j = 0; j <= 5; j++) {
    const y = gy - (gh / 5) * j;
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.quadraticCurveTo(target.x, y - 16 * bulge, gx + gw, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 6;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(gx, gy);
  ctx.lineTo(gx, gy - gh);
  ctx.lineTo(gx + gw, gy - gh);
  ctx.lineTo(gx + gw, gy);
  ctx.stroke();

  // the goalkeeper dives... too late
  const dive = clamp01((t - 3.35) / 0.5);
  const kx = lerp(cx, cx + gw * 0.36, ease(dive));
  const ky = gy - 2 - dive * gh * 0.25;
  ctx.save();
  ctx.translate(kx, ky);
  ctx.rotate(dive * 1.2);
  drawPerson(0, 0, 0.55, "#ff6b6b", t * 2, false);
  ctx.restore();

  // the ball: still until the kick, then it curls into the top corner
  const ballStart = { x: cx + w * 0.02, y: h * 0.8 };
  const flight = clamp01((t - 2.95) / 0.95);
  let bx = ballStart.x, by = ballStart.y, br = Math.min(w, h) * 0.022;
  if (t > 2.95) {
    const k = ease(flight);
    const ctrl = { x: cx + w * 0.34, y: h * 0.42 };
    bx = (1 - k) ** 2 * ballStart.x + 2 * (1 - k) * k * ctrl.x + k * k * target.x;
    by = (1 - k) ** 2 * ballStart.y + 2 * (1 - k) * k * ctrl.y + k * k * target.y;
    br = lerp(br, br * 0.35, k);
  }
  // ball shadow, then the ball
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.beginPath();
  ctx.ellipse(bx, t > 2.95 ? lerp(ballStart.y, gy, flight) + br : by + br, br, br * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();
  drawBall(bx, by, br, t * 8);

  // me: run in from the bottom left, strike at 2.9s, then celebrate
  const run = clamp01((t - 1.0) / 1.9);
  const px = lerp(w * 0.22, ballStart.x - w * 0.045, ease(run));
  const py = lerp(h * 1.08, ballStart.y + 6, ease(run));
  const scale = Math.min(w, h) / 420;
  const kicking = t > 2.85 && t < 3.3;
  if (t > 4.1) {
    // knee slide celebration towards the corner flag
    const slide = clamp01((t - 4.1) / 1.2);
    const sx = lerp(px, w * 0.12, ease(slide));
    drawPerson(sx, py + 10 * slide, scale, "#2b8a3e", 0, false);
  } else {
    drawPerson(px, py, scale, "#2b8a3e", t * 14 * (run < 1 ? 1 : 0), kicking);
  }

  // camera flashes and the big GOAL after the ball goes in
  if (t > 3.9) {
    if (Math.random() < 0.5) intro.flashes.push({ x: Math.random() * w, y: h * (0.14 + Math.random() * 0.29), life: 1 });
    intro.flashes.forEach(f => {
      ctx.fillStyle = `rgba(255,255,255,${f.life})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 6 * f.life + 2, 0, Math.PI * 2);
      ctx.fill();
      f.life -= 0.08;
    });
    intro.flashes = intro.flashes.filter(f => f.life > 0);

    const g = clamp01((t - 3.9) / 0.35);
    const fadeOut = clamp01((t - 5.4) / 0.4);
    if (fadeOut < 1) {
      const shake = (1 - g) * 14;
      ctx.save();
      ctx.globalAlpha = 1 - fadeOut;
      ctx.translate(cx + (Math.random() - 0.5) * shake, h * 0.3 + (Math.random() - 0.5) * shake);
      ctx.scale(lerp(2.5, 1, g), lerp(2.5, 1, g));
      ctx.font = `700 ${Math.min(w * 0.16, 170)}px Fredoka, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 14;
      ctx.strokeStyle = "#1b3a26";
      ctx.strokeText("GOAL!", 0, 0);
      ctx.fillStyle = "#ffd43b";
      ctx.fillText("GOAL!", 0, 0);
      ctx.restore();
    }
  }

  // white flash on impact
  if (t > 3.9 && t < 4.15) {
    ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - (t - 3.9) / 0.25)})`;
    ctx.fillRect(0, 0, w, h);
  }

  // darken the picture behind the title card
  if (t > 5.6) {
    ctx.fillStyle = `rgba(5, 13, 9, ${0.55 * clamp01((t - 5.6) / 0.6)})`;
    ctx.fillRect(0, 0, w, h);
  }
}

// ---------- timeline: sounds + captions at the right moment ----------
function once(key, at, t, fn) {
  if (t >= at && !intro.fired[key]) {
    intro.fired[key] = true;
    fn();
  }
}

function frame(now) {
  if (!intro.running) return;
  const t = (now - intro.start) / 1000;
  drawScene(t);

  lines.forEach(([at, text], i) => once("line" + i, at, t, () => (intro.caption.textContent = text)));
  once("whistle", 0.3, t, () => play("whistle"));
  once("kick", 2.95, t, () => play("kick"));
  once("net", 3.9, t, () => { play("net"); play("roar"); });
  once("title", 5.8, t, () => intro.title.classList.add("show"));

  requestAnimationFrame(frame);
}

// ---------- start / finish ----------
function startIntro() {
  document.body.classList.add("locked");
  intro.el.hidden = false;
  sizeCanvas();
  intro.running = true;
  intro.start = performance.now();
  requestAnimationFrame(frame);
}

function endIntro() {
  intro.el.classList.add("gone");
  document.body.classList.remove("locked");
  setTimeout(() => {
    intro.running = false;
    intro.el.hidden = true;
  }, 800);
}

window.addEventListener("resize", () => { if (intro.running) sizeCanvas(); });
document.querySelector("#skip-intro").addEventListener("click", () => { play("tick"); endIntro(); });
document.querySelector("#enter-stadium").addEventListener("click", () => { play("whistle"); endIntro(); });
