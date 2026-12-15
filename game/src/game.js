"use strict";
/* Game state, input, HUD, sound and rendering of found/hint markers. */

const $ = (id) => document.getElementById(id);
const canvases = [$("pic-a"), $("pic-b")];
let level = 0, found = new Set(), score = 0, mistakes = 0;
let startedAt = Date.now(), lastFindAt = Date.now(), hintUntil = 0, hintIndex = -1, finished = false;

const shotMatch = location.hash.match(/shot=(\d)/);
const shotMode = shotMatch ? Math.min(2, Number(shotMatch[1]) - 1) : -1;

function beep(freq, dur, type) {
  try {
    const ctx = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.16, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
  } catch (e) { /* sound is optional */ }
}

function drawMarkers(c, pulse) {
  const diffs = LEVELS[level].diffs;
  for (const i of found) {
    const [x, y, r] = diffs[i];
    c.strokeStyle = "#00e436"; c.lineWidth = 5;
    c.beginPath(); c.arc(x, y, Math.max(20, r * 0.72), 0, 7); c.stroke();
    c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 2;
    c.beginPath(); c.arc(x, y, Math.max(20, r * 0.72) + 4, 0, 7); c.stroke();
    c.fillStyle = "#00e436"; c.font = "bold 20px sans-serif"; c.textAlign = "center";
    c.fillText("✓", x, y - Math.max(20, r * 0.72) - 6);
  }
  if (hintIndex >= 0 && Date.now() < hintUntil) {
    const [x, y, r] = diffs[hintIndex];
    c.strokeStyle = "#ffec27"; c.lineWidth = 5; c.setLineDash([9, 7]);
    c.beginPath(); c.arc(x, y, Math.max(24, r * 0.8) + pulse * 6, 0, 7); c.stroke();
    c.setLineDash([]);
  }
}

function render() {
  canvases.forEach((cv, side) => {
    const c = cv.getContext("2d");
    LEVELS[level].draw(c, side === 1);
    drawMarkers(c, (Date.now() % 700) / 700);
  });
  const total = LEVELS[level].diffs.length;
  $("level-name").textContent = LEVELS[level].name;
  $("remaining").textContent = total - found.size;
  $("found").textContent = found.size;
  $("score").textContent = score;
  $("mistakes").textContent = mistakes;
  $("bar-fill").style.width = (found.size / total * 100) + "%";
}

function say(text) { $("message").textContent = text; }

function startLevel(n, keepScore) {
  level = ((n % LEVELS.length) + LEVELS.length) % LEVELS.length;
  found = new Set(); mistakes = 0; finished = false; hintIndex = -1;
  if (!keepScore) score = 0;
  startedAt = Date.now(); lastFindAt = Date.now();
  say("Find all 9 differences in " + LEVELS[level].name.split("· ")[1] + ".");
  render();
}

function onClick(ev) {
  if (finished) return;
  const r = ev.currentTarget.getBoundingClientRect();
  const x = (ev.clientX - r.left) * 560 / r.width;
  const y = (ev.clientY - r.top) * 400 / r.height;
  const diffs = LEVELS[level].diffs;
  let best = -1, bestD = 1e9;
  diffs.forEach(([dx, dy, dr], i) => {
    if (found.has(i)) return;
    const d = Math.hypot(x - dx, y - dy);
    if (d < Math.max(dr, 26) && d < bestD) { best = i; bestD = d; }
  });
  if (best >= 0) {
    found.add(best);
    const speedBonus = Math.max(0, 60 - Math.floor((Date.now() - lastFindAt) / 1000) * 4);
    lastFindAt = Date.now();
    score += 100 + speedBonus;
    beep(880, 0.16); setTimeout(() => beep(1320, 0.2), 90);
    const left = diffs.length - found.size;
    if (left === 0) {
      finished = true;
      const secs = Math.floor((Date.now() - startedAt) / 1000);
      score += Math.max(0, 300 - secs * 2);
      say("🎉 Level complete in " + secs + "s! Press N for the next level.");
      [660, 880, 1100, 1320].forEach((f, i) => setTimeout(() => beep(f, 0.25), i * 130));
    } else {
      say("Found the " + diffs[best][3] + "! +" + (100 + speedBonus) + " · " + left + " remaining.");
    }
  } else {
    mistakes++; score = Math.max(0, score - 50);
    beep(180, 0.22, "sawtooth");
    const board = $("board");
    board.classList.remove("shake"); void board.offsetWidth; board.classList.add("shake");
    say("Not there — −50. " + (diffs.length - found.size) + " still hiding.");
  }
  render();
}

function hint() {
  const left = LEVELS[level].diffs.map((_, i) => i).filter((i) => !found.has(i));
  if (!left.length) return;
  hintIndex = left[Math.floor(Math.random() * left.length)];
  hintUntil = Date.now() + 2600;
  score = Math.max(0, score - 30);
  say("Hint: look inside the yellow dashed ring (−30).");
  render();
}

canvases.forEach((cv) => cv.addEventListener("click", onClick));
$("btn-hint").addEventListener("click", hint);
$("btn-restart").addEventListener("click", () => startLevel(level, false));
$("btn-next").addEventListener("click", () => startLevel(level + 1, true));
document.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (k === "h") hint();
  else if (k === "r") startLevel(level, false);
  else if (k === "n") startLevel(level + 1, true);
});

setInterval(() => {
  const s = Math.floor((Date.now() - startedAt) / 1000);
  $("timer").textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  if (hintIndex >= 0 && Date.now() < hintUntil) render();
}, 250);

if (shotMode >= 0) {
  /* Screenshot setup: real game state with 4 found, 5 remaining. */
  startLevel(shotMode, false);
  [0, 2, 5, 7].forEach((i) => found.add(i));
  score = 460; startedAt = Date.now() - 47000;
  say("Found 4 of 9 — 5 differences still hiding. Keep looking!");
  render();
} else {
  startLevel(0, false);
}
