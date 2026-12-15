"use strict";
/* Procedural Canvas scenes. draw(ctx, isB): picture B applies the 9 changes
   listed in diffs (x, y, radius, label) for that level. No external assets. */

function circle(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
function cloud(c, x, y, s, fill) {
  circle(c, x, y, 22 * s, fill); circle(c, x + 24 * s, y + 4 * s, 17 * s, fill);
  circle(c, x - 24 * s, y + 5 * s, 15 * s, fill); rect(c, x - 26 * s, y, 52 * s, 14 * s, fill);
}
function tree(c, x, y, apples) {
  rect(c, x - 7, y, 14, 90, "#7a4a21");
  circle(c, x, y - 35, 52, "#2e9e4f"); circle(c, x - 38, y - 8, 36, "#37b45c"); circle(c, x + 38, y - 8, 36, "#278a43");
  const spots = [[-25, -50], [18, -62], [32, -18], [-40, -12], [0, -28], [-12, -75]];
  for (let i = 0; i < apples; i++) circle(c, x + spots[i][0], y + spots[i][1], 7, "#e63946");
}
function bird(c, x, y, col) {
  c.strokeStyle = col; c.lineWidth = 3; c.beginPath();
  c.moveTo(x - 14, y); c.quadraticCurveTo(x - 5, y - 9, x, y);
  c.quadraticCurveTo(x + 5, y - 9, x + 14, y); c.stroke();
}

function drawPark(c, b) {
  const sky = c.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, "#5ec8f2"); sky.addColorStop(0.7, "#bfefff"); sky.addColorStop(0.71, "#69c24a"); sky.addColorStop(1, "#3f9e35");
  rect(c, 0, 0, 560, 400, sky);
  // 1: sun grows and turns orange in B
  circle(c, 482, 58, b ? 40 : 30, b ? "#ff8c1a" : "#ffd93b");
  circle(c, 482, 58, b ? 30 : 22, "#ffe873");
  cloud(c, 120, 58, 1, "#ffffff");
  if (!b) cloud(c, 300, 42, 0.62, "#ffffff");           // 2: small cloud vanishes
  if (!b) bird(c, 228, 86, "#264653");                    // 3: bird vanishes
  bird(c, 392, 52, "#264653");
  tree(c, 105, 250, b ? 3 : 6);                           // 4: three apples vanish
  tree(c, 505, 262, 4);
  // path + fence
  tri(c, 230, 400, 330, 400, 292, 288, "#e8d8a8");
  for (let x = 18; x < 210; x += 26) { if (b && x === 70) continue; rect(c, x, 286, 8, 34, "#ffffff"); } // 5: picket
  rect(c, 12, 296, 205, 6, "#f1fa8c");
  // bench with a book (6: book colour)
  rect(c, 238, 306, 110, 10, "#8a5a2b"); rect(c, 238, 286, 110, 8, "#a06a35");
  rect(c, 246, 316, 8, 26, "#5d3a17"); rect(c, 332, 316, 8, 26, "#5d3a17");
  rect(c, 300, 290, 26, 16, b ? "#4361ee" : "#e63946");
  // balloon (7: colour) held by a child
  circle(c, 168, 128, 27, b ? "#9b5de5" : "#ef476f");
  tri(c, 162, 152, 174, 152, 168, 164, b ? "#9b5de5" : "#ef476f");
  c.strokeStyle = "#333"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(168, 164); c.quadraticCurveTo(180, 210, 172, 252); c.stroke();
  circle(c, 172, 266, 14, "#ffcf9f"); rect(c, 160, 280, 24, 38, "#118ab2");
  rect(c, 162, 318, 8, 30, "#073b4c"); rect(c, 176, 318, 8, 30, "#073b4c");
  // dog (8: collar colour, 9: spot vanishes)
  c.fillStyle = "#c98b4b"; c.beginPath(); c.ellipse(432, 330, 42, 24, 0, 0, 7); c.fill();
  circle(c, 472, 312, 19, "#c98b4b"); tri(c, 462, 298, 474, 282, 480, 300, "#8a5a2b");
  if (!b) circle(c, 424, 324, 11, "#8a5a2b");
  rect(c, 404, 348, 9, 26, "#a9713a"); rect(c, 452, 348, 9, 26, "#a9713a");
  c.strokeStyle = "#a9713a"; c.lineWidth = 7; c.beginPath(); c.moveTo(392, 322); c.quadraticCurveTo(372, 306, 378, 288); c.stroke();
  c.strokeStyle = b ? "#06d6a0" : "#e63946"; c.lineWidth = 6;
  c.beginPath(); c.moveTo(458, 322); c.lineTo(478, 306); c.stroke();
  circle(c, 478, 310, 3.4, "#222");
  // flowers
  for (let i = 0; i < 9; i++) {
    const x = 36 + i * 58, y = 372 + (i % 2) * 12;
    rect(c, x - 1.5, y, 3, 14, "#2e7d32");
    circle(c, x, y - 4, 6, ["#ff5d8f", "#ffd93b", "#ffffff"][i % 3]);
  }
}

function drawBeach(c, b) {
  const sky = c.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, "#4cc9f0"); sky.addColorStop(0.45, "#caf0f8"); sky.addColorStop(0.46, "#0096c7");
  sky.addColorStop(0.72, "#48cae4"); sky.addColorStop(0.73, "#ffe5b4"); sky.addColorStop(1, "#f4d58d");
  rect(c, 0, 0, 560, 400, sky);
  circle(c, 70, 56, 30, "#ffd93b"); cloud(c, 250, 48, 0.9, "#fff"); cloud(c, 420, 76, 0.7, "#fff");
  if (!b) bird(c, 330, 96, "#264653");                    // 1: gull vanishes
  bird(c, 170, 70, "#264653");
  // sailboat (2: sail colour, 3: flag vanishes)
  tri(c, 150, 96, 150, 176, 204, 176, b ? "#ff70a6" : "#ffffff");
  tri(c, 142, 112, 142, 176, 104, 176, "#ffe5ec");
  rect(c, 147, 92, 5, 92, "#7a4a21");
  if (!b) tri(c, 152, 92, 152, 106, 176, 99, "#e63946");
  tri(c, 96, 184, 216, 184, 192, 208, "#b5651d"); rect(c, 96, 184, 120, 7, "#8a4b12");
  // lighthouse (4: stripe colour)
  tri(c, 470, 252, 492, 110, 514, 252, "#ffffff");
  rect(c, 480, 150, 24, 22, b ? "#4361ee" : "#e63946"); rect(c, 475, 202, 34, 22, b ? "#4361ee" : "#e63946");
  rect(c, 484, 84, 16, 26, "#ffd93b"); tri(c, 478, 84, 506, 84, 492, 62, "#264653");
  rect(c, 486, 224, 12, 28, "#264653");
  // palm (5: coconuts)
  c.strokeStyle = "#8a5a2b"; c.lineWidth = 13; c.beginPath();
  c.moveTo(52, 330); c.quadraticCurveTo(70, 250, 104, 196); c.stroke();
  c.strokeStyle = "#2e9e4f"; c.lineWidth = 8;
  for (const [dx, dy] of [[-62, -18], [-34, -42], [6, -50], [44, -34], [62, -4]]) {
    c.beginPath(); c.moveTo(104, 196); c.quadraticCurveTo(104 + dx / 2, 196 + dy - 16, 104 + dx, 196 + dy + 14); c.stroke();
  }
  const nuts = b ? 1 : 3;
  for (let i = 0; i < nuts; i++) circle(c, 96 + i * 14, 206 + (i % 2) * 7, 8, "#6b4226");
  // umbrella (6: colour)
  tri(c, 238, 262, 372, 262, 305, 196, b ? "#06d6a0" : "#ef476f");
  tri(c, 272, 262, 338, 262, 305, 196, "#ffffff");
  rect(c, 302, 258, 6, 78, "#7a4a21");
  rect(c, 262, 332, 88, 12, "#118ab2");                   // towel
  // bucket (7: colour) + spade
  tri(c, 404, 318, 444, 318, 436, 356, b ? "#ffd93b" : "#4361ee");
  rect(c, 402, 312, 44, 8, "#264653");
  // crab (8: vanishes)
  if (!b) {
    c.fillStyle = "#e63946"; c.beginPath(); c.ellipse(500, 348, 24, 15, 0, 0, 7); c.fill();
    circle(c, 472, 334, 10, "#e63946"); circle(c, 528, 334, 10, "#e63946");
    circle(c, 492, 336, 3, "#fff"); circle(c, 508, 336, 3, "#fff");
  }
  // starfish (9: colour)
  c.fillStyle = b ? "#9b5de5" : "#ff8500"; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 9 : 21;
    const x = 168 + Math.cos(a) * r, y = 352 + Math.sin(a) * r;
    i ? c.lineTo(x, y) : c.moveTo(x, y);
  }
  c.closePath(); c.fill();
  c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 4;
  for (const y of [238, 264]) { c.beginPath(); for (let x = 0; x <= 560; x += 20) c.lineTo(x, y + Math.sin(x / 28) * 4); c.stroke(); }
}

function drawCity(c, b) {
  const sky = c.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, "#141b3d"); sky.addColorStop(0.78, "#2b2d5c"); sky.addColorStop(0.79, "#3a3f5a"); sky.addColorStop(1, "#23263d");
  rect(c, 0, 0, 560, 400, sky);
  for (let i = 0; i < 46; i++) circle(c, (i * 67) % 560, (i * 37) % 150 + 12, 1.8, "#fff8c9");
  if (!b) { // 1: bright star vanishes
    c.fillStyle = "#ffec27"; c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 6 : 15;
      const x = 196 + Math.cos(a) * r, y = 58 + Math.sin(a) * r;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath(); c.fill();
  }
  // moon (2: full -> crescent)
  circle(c, 492, 58, 30, "#f6f1d3");
  if (b) circle(c, 478, 48, 26, "#1b2148");
  // buildings + windows (3: one window goes dark)
  const blocks = [[8, 130, 104, 190, "#343a67"], [196, 96, 96, 224, "#2e3560"], [392, 140, 160, 180, "#343a67"]];
  for (const [x, y, w, h, col] of blocks) {
    rect(c, x, y, w, h, col);
    for (let r = 0; r < 5; r++) for (let colI = 0; colI < 3; colI++) {
      const wx = x + 14 + colI * (w / 3), wy = y + 16 + r * 36;
      const lit = ((r * 3 + colI + x) % 3) !== 0;
      const dark = b && x === 196 && r === 1 && colI === 1;
      rect(c, wx, wy, 18, 22, lit && !dark ? "#ffd93b" : "#171c38");
    }
  }
  // clock tower (4: hands move)
  rect(c, 306, 150, 62, 170, "#4a4e7a"); tri(c, 300, 150, 374, 150, 337, 104, "#e63946");
  circle(c, 337, 188, 24, "#fff8e7"); circle(c, 337, 188, 3, "#222");
  c.strokeStyle = "#222"; c.lineWidth = 3.4; c.beginPath();
  c.moveTo(337, 188); c.lineTo(337, 172);
  c.moveTo(337, 188); c.lineTo(b ? 322 : 352, b ? 198 : 188); c.stroke();
  // café (5: sign colour, 6: awning stripes)
  rect(c, 112, 216, 150, 104, "#5c3a5e");
  rect(c, 122, 228, 130, 30, b ? "#06d6a0" : "#ff5d8f");
  c.fillStyle = "#fff"; c.font = "bold 21px sans-serif"; c.textAlign = "center";
  c.fillText("CAFÉ", 187, 250);
  for (let i = 0; i < 6; i++) rect(c, 118 + i * 23, 264, 23, 16, i % 2 ? "#ffffff" : (b ? "#4361ee" : "#e63946"));
  rect(c, 132, 288, 44, 32, "#ffd93b"); rect(c, 196, 288, 44, 32, "#ffd93b");
  // street lamp (7: goes out)
  rect(c, 440, 216, 6, 104, "#11142b"); rect(c, 440, 216, 34, 6, "#11142b");
  if (!b) { circle(c, 478, 232, 26, "rgba(255,217,59,.30)"); circle(c, 478, 232, 11, "#ffd93b"); }
  else circle(c, 478, 232, 11, "#555b7d");
  // taxi (8: body colour)
  rect(c, 330, 332, 150, 34, b ? "#06d6a0" : "#ffb703");
  c.fillStyle = b ? "#06d6a0" : "#ffb703"; c.beginPath();
  c.moveTo(356, 332); c.lineTo(382, 306); c.lineTo(446, 306); c.lineTo(462, 332); c.closePath(); c.fill();
  rect(c, 388, 312, 24, 18, "#caf0f8"); rect(c, 418, 312, 24, 18, "#caf0f8");
  rect(c, 398, 296, 30, 12, "#fff"); c.fillStyle = "#222"; c.font = "bold 10px sans-serif";
  c.fillText("TAXI", 413, 306);
  circle(c, 362, 368, 15, "#151515"); circle(c, 448, 368, 15, "#151515");
  circle(c, 362, 368, 6, "#ccc"); circle(c, 448, 368, 6, "#ccc");
  // cat (9: fur colour)
  const fur = b ? "#f4f1de" : "#22223b";
  c.fillStyle = fur; c.beginPath(); c.ellipse(76, 356, 30, 17, 0, 0, 7); c.fill();
  circle(c, 104, 342, 15, fur);
  tri(c, 94, 332, 96, 318, 104, 330, fur); tri(c, 106, 330, 114, 318, 116, 334, fur);
  circle(c, 100, 342, 2.6, "#7dff9a"); circle(c, 110, 342, 2.6, "#7dff9a");
  c.strokeStyle = fur; c.lineWidth = 6; c.beginPath();
  c.moveTo(48, 350); c.quadraticCurveTo(28, 330, 36, 312); c.stroke();
}

const LEVELS = [
  { name: "Level 1 · Sunny Park", draw: drawPark, diffs: [
    [482, 58, 46, "sun"], [300, 42, 40, "small cloud"], [228, 86, 30, "bird"],
    [105, 205, 62, "apples"], [74, 302, 30, "fence picket"], [313, 298, 30, "book"],
    [168, 128, 38, "balloon"], [466, 316, 30, "dog collar"], [424, 324, 26, "dog spot"]] },
  { name: "Level 2 · Beach Day", draw: drawBeach, diffs: [
    [330, 96, 30, "gull"], [172, 140, 52, "sail"], [162, 99, 26, "flag"],
    [492, 182, 46, "lighthouse stripes"], [104, 204, 34, "coconuts"], [305, 230, 62, "umbrella"],
    [424, 336, 34, "bucket"], [500, 346, 40, "crab"], [168, 352, 32, "starfish"]] },
  { name: "Level 3 · Cozy Night City", draw: drawCity, diffs: [
    [196, 58, 28, "bright star"], [492, 58, 42, "moon"], [244, 164, 28, "window"],
    [337, 188, 36, "clock"], [187, 243, 44, "café sign"], [187, 272, 46, "awning"],
    [478, 232, 36, "street lamp"], [405, 338, 66, "taxi"], [82, 346, 44, "cat"]] },
];
