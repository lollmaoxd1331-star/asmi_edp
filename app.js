// Strictly 15 Laps (1.jpeg to 15.jpeg).
// Every image 1..15 except 4 is tilted right, so rotateNeg90: true fixes them upright.
const LAPS = [
  { lap: 1, img: "imgs/1.jpeg", rotateNeg90: true, doodles: ["resume", "linkedin"] },
  { lap: 2, img: "imgs/2.jpeg", rotateNeg90: true, doodles: ["bus", "iron"] },
  { lap: 3, img: "imgs/3.jpeg", rotateNeg90: true, doodles: ["coats"] },
  { lap: 4, img: "imgs/4.jpeg", rotateNeg90: false, isPortrait: true, doodles: ["running"] },
  { lap: 5, img: "imgs/5.jpeg", rotateNeg90: true, doodles: ["thth"] },
  { lap: 6, img: "imgs/6.jpeg", rotateNeg90: true, doodles: ["food"] },
  { lap: 7, img: "imgs/7.jpeg", rotateNeg90: true, doodles: ["sleep"] },
  { lap: 8, img: "imgs/8.jpeg", rotateNeg90: true, doodles: ["petitioner", "defender"], pitAfter: "nclt" },
  { lap: 9, img: "imgs/9.jpeg", rotateNeg90: true, doodles: ["washroom"] },
  { lap: 10, img: "imgs/10.jpeg", rotateNeg90: true, doodles: ["nausea"] },
  { lap: 11, img: "imgs/11.jpeg", rotateNeg90: true, doodles: ["hiten"] },
  { lap: 12, img: "imgs/12.jpeg", rotateNeg90: true, doodles: ["marines"] },
  { lap: 13, img: "imgs/13.jpeg", rotateNeg90: true, doodles: ["nclt", "lawfields"] },
  { lap: 14, img: "imgs/14.jpeg", rotateNeg90: true, doodles: ["bus", "food"] },
  { lap: 15, img: "imgs/15.jpeg", rotateNeg90: true, doodles: ["friends", "marines"], pitAfter: "friends", podiumAfter: true }
];

const FALLBACK_NOTES = {
  start: `Dear CS Asmi Aroskar,\n\nLights out and away we go! 15 Laps from Day 1 to Day 15 — resumes, LinkedIn, Bus 115 & 108, and rushing down the corridors saying "Sir aaye jaa rahi hu!"\n\nWatch for the Pit Stop Pillars along the circuit to uncover hidden memories.\n\n(Edit notes/start.txt to customize this note!)`,
  nclt: `Pit Stop 1 — NCLT Milestone!\n\nPetittioner, Defender, Blue Coat for CS, Black for LLB, and endless waiting outside the courtroom.\nSomewhere between "Litigation or arbitration or IPR" and "Ladies washroom ek hi hai", you nailed the biggest milestone of the race!\n\n(Edit notes/nclt.txt to customize this note!)`,
  friends: `Pit Stop 2 — Friends!\n\nDeepika, Payal, Sonali & the whole crew — from endless laughs between court runs to "Marines jaa rahe!"\n\n(Edit notes/friends.txt to customize this note!)`,
  end: `Checkered Flag — Podium Finish! 🏆🍾\n\nFrom Bus No. 115 & 108, Misal Pav & Pav Bhaji, "Yaar bahut neend aa rahi hai", and "Hiten call karu?" — to Marines jaa rahe with Deepika, Payal, and Sonali.\n\n15 Laps complete. Pop the champagne, the memories are forever!\n\n(Edit notes/end.txt to customize this note!)`
};

const loadedNotes = { ...FALLBACK_NOTES };

let activeLapIndex = 0;
let musicPlaying = false;
let lapAnchors = [];

async function loadNotesFromFiles() {
  const files = {
    start: "notes/start.txt",
    nclt: "notes/nclt.txt",
    friends: "notes/friends.txt",
    end: "notes/end.txt"
  };

  for (const [key, path] of Object.entries(files)) {
    try {
      const res = await fetch(path, { cache: "no-store" });
      if (res.ok) {
        const text = await res.text();
        if (text.trim()) loadedNotes[key] = text.trim();
      }
    } catch {
      // Fallback remains active if opened directly via file://
    }
  }

  const startEl = document.getElementById("start-note-text");
  if (startEl) startEl.textContent = loadedNotes.start;
}

function startMusic() {
  const audio = document.getElementById("bg-music");
  if (!audio) return;
  audio.loop = true;
  audio.volume = 0.65;
  audio.play().then(() => {
    musicPlaying = true;
    updateMusicUI();
  }).catch(() => {
    musicPlaying = false;
    updateMusicUI();
  });
}

function toggleMusic() {
  const audio = document.getElementById("bg-music");
  if (!audio) return;
  if (audio.paused) {
    audio.play().then(() => {
      musicPlaying = true;
      updateMusicUI();
    }).catch(() => { });
  } else {
    audio.pause();
    musicPlaying = false;
    updateMusicUI();
  }
}

function updateMusicUI() {
  const disc = document.getElementById("music-disc");
  const label = document.getElementById("music-label");
  if (musicPlaying) {
    disc?.classList.add("spinning");
    if (label) label.textContent = "Vienna (Playing)";
  } else {
    disc?.classList.remove("spinning");
    if (label) label.textContent = "Play Vienna";
  }
}

function createPitPillar(type) {
  const pillar = document.createElement("div");
  pillar.className = "milestone-pillar";

  if (type === "nclt") {
    pillar.innerHTML = `
      <div class="pillar-badge">🔧 PIT STOP 1 • CAR 115•108 IN PIT</div>
      <div class="pillar-title">Hidden Milestone: NCLT</div>
      <div class="pillar-hint">👆 Tap to enter Pit Box &amp;</div>
    `;
    pillar.addEventListener("click", (e) => {
      e.stopPropagation();
      openPitModal("nclt");
    });
  } else if (type === "friends") {
    pillar.innerHTML = `
      <div class="pillar-badge">🔧 PIT STOP 2 • CAR 115•108 IN PIT</div>
      <div class="pillar-title">Hidden Milestone: Friends</div>
      <div class="pillar-hint">👆 Tap to enter Pit Box &amp;</div>
    `;
    pillar.addEventListener("click", (e) => {
      e.stopPropagation();
      openPitModal("friends");
    });
  }

  return pillar;
}

function createPodiumBanner() {
  const podium = document.createElement("div");
  podium.className = "podium-pillar";
  podium.innerHTML = `
    <div class="podium-ribbon-band">Finish Line</div>
    <div class="podium-title">Lap 15 Complete, Lets Pop the Champagne!</div>
    <div class="pillar-hint">✨ Tap to step onto Podium, untie ribbon &amp; read Final Letter ✨</div>
  `;
  podium.addEventListener("click", (e) => {
    e.stopPropagation();
    openPodiumModal();
  });
  return podium;
}

function buildLapCards() {
  const list = document.getElementById("stops-list");
  if (!list) return;
  list.innerHTML = "";

  LAPS.forEach((item, idx) => {
    const isLeft = idx % 2 === 0;
    const row = document.createElement("article");
    row.className = `stop-row ${isLeft ? "zig-left" : "zig-right"}`;
    row.dataset.index = idx;

    // Lap pin along the S-curve circuit
    const pin = document.createElement("div");
    pin.className = "station-pin";
    pin.innerHTML = `<span>${item.lap === 15 ? "🏁" : "L" + item.lap}</span>`;

    // Lap Card
    const card = document.createElement("div");
    card.className = "stop-card";

    const header = document.createElement("div");
    header.className = "stop-card-header";
    header.innerHTML = `
      <span class="stop-badge">Lap ${item.lap}</span>
      <span class="stop-num">${item.lap} / ${LAPS.length}</span>
    `;
    card.appendChild(header);

    const frame = document.createElement("div");
    frame.className = `photo-frame ${item.rotateNeg90 ? "rotated-upright" : "natural-portrait"}`;

    const img = document.createElement("img");
    img.src = item.img;
    img.alt = `Lap ${item.lap}`;
    img.loading = idx < 3 ? "eager" : "lazy";
    frame.appendChild(img);
    card.appendChild(frame);

    row.addEventListener("click", () => scrollToLap(idx));
    row.appendChild(pin);
    row.appendChild(card);
    list.appendChild(row);

    // Hidden Milestone Pit Stop Pillars (NCLT after Lap 8, Friends after Lap 15)
    if (item.pitAfter) {
      list.appendChild(createPitPillar(item.pitAfter));
    }

    // Final Champagne Podium after Lap 15
    if (item.podiumAfter) {
      list.appendChild(createPodiumBanner());
    }
  });
}

// Draw vertical zig-zag S-curve F1 circuit connecting every Lap pin
function drawSRoad() {
  const wrapper = document.getElementById("s-track-wrapper");
  const svg = document.getElementById("s-road-svg");
  const roadKerb = document.getElementById("s-road-kerb");
  const roadBg = document.getElementById("s-road-bg");
  const roadDash = document.getElementById("s-road-dash");
  const pins = document.querySelectorAll(".station-pin");

  if (!wrapper || !svg || !roadKerb || !roadBg || !roadDash || pins.length === 0) return;

  const wrapperRect = wrapper.getBoundingClientRect();
  const width = wrapper.clientWidth;
  const height = wrapper.scrollHeight;

  svg.setAttribute("width", width);
  svg.setAttribute("height", height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const points = Array.from(pins).map((pin) => {
    const r = pin.getBoundingClientRect();
    return {
      x: r.left - wrapperRect.left + r.width / 2,
      y: r.top - wrapperRect.top + r.height / 2
    };
  });

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midY = (p0.y + p1.y) / 2;
    d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
  }

  roadKerb.setAttribute("d", d);
  roadBg.setAttribute("d", d);
  roadDash.setAttribute("d", d);

  const totalLen = roadBg.getTotalLength();
  lapAnchors = points.map((pt) => {
    let bestLen = 0;
    let bestDist = Infinity;
    const steps = 220;
    for (let s = 0; s <= steps; s++) {
      const len = (s / steps) * totalLen;
      const p = roadBg.getPointAtLength(len);
      const dist = Math.hypot(p.x - pt.x, p.y - pt.y);
      if (dist < bestDist) {
        bestDist = dist;
        bestLen = len;
      }
    }
    return { ...pt, len: bestLen };
  });

  positionCarOnScroll();
}

function positionCarAtLength(len) {
  const roadBg = document.getElementById("s-road-bg");
  const car = document.getElementById("f1-car");
  if (!roadBg || !car) return;

  const totalLen = roadBg.getTotalLength();
  const clamped = Math.max(0, Math.min(totalLen, len));
  const pt = roadBg.getPointAtLength(clamped);

  // Sample ahead/behind to steer the F1 car nose along the actual S-curve tangent
  const pBack = roadBg.getPointAtLength(Math.max(0, clamped - 4));
  const pAhead = roadBg.getPointAtLength(Math.min(totalLen, clamped + 4));
  const angleDeg = Math.atan2(pAhead.y - pBack.y, pAhead.x - pBack.x) * (180 / Math.PI);

  car.style.left = `${pt.x}px`;
  car.style.top = `${pt.y}px`;
  car.style.transform = `translate(-50%, -50%) rotate(${angleDeg.toFixed(1)}deg)`;
}

function positionCarOnScroll() {
  if (lapAnchors.length === 0) return;
  const rows = document.querySelectorAll(".stop-row");
  const viewportMid = window.innerHeight * 0.45;

  let closestIdx = 0;
  let closestDist = Infinity;

  rows.forEach((row, idx) => {
    const rect = row.getBoundingClientRect();
    const rowMid = rect.top + rect.height / 2;
    const dist = Math.abs(rowMid - viewportMid);
    if (dist < closestDist) {
      closestDist = dist;
      closestIdx = idx;
    }
  });

  if (closestIdx !== activeLapIndex) {
    activeLapIndex = closestIdx;
    updateActiveUI();
  }

  const wrapper = document.getElementById("s-track-wrapper");
  const roadBg = document.getElementById("s-road-bg");
  if (!wrapper || !roadBg) return;

  const wrapperRect = wrapper.getBoundingClientRect();
  const scrollIntoTrack = viewportMid - wrapperRect.top;
  const firstY = lapAnchors[0].y;
  const lastY = lapAnchors[lapAnchors.length - 1].y;
  const progress = Math.max(0, Math.min(1, (scrollIntoTrack - firstY) / Math.max(1, lastY - firstY)));

  positionCarAtLength(progress * roadBg.getTotalLength());
}

function updateActiveUI() {
  const rows = document.querySelectorAll(".stop-row");
  rows.forEach((row, idx) => {
    row.classList.toggle("active", idx === activeLapIndex);
  });

  const navProgress = document.getElementById("nav-progress");
  if (navProgress) {
    navProgress.textContent = `Lap ${activeLapIndex + 1} / ${LAPS.length}`;
  }
}

function scrollToLap(index) {
  const clamped = Math.max(0, Math.min(LAPS.length - 1, index));
  const row = document.querySelector(`.stop-row[data-index="${clamped}"]`);
  if (!row) return;
  activeLapIndex = clamped;
  updateActiveUI();
  row.scrollIntoView({ behavior: "smooth", block: "center" });
}

// Open Pit Stop Modal (NCLT or Friends) with Car in Pit
function openPitModal(type) {
  const modal = document.getElementById("milestone-modal");
  const ribbonTop = document.getElementById("modal-ribbon-top");
  const badge = document.getElementById("modal-badge");
  const title = document.getElementById("modal-title");
  const pitVisual = document.getElementById("pit-visual");
  const podiumVisual = document.getElementById("podium-visual");
  const photoWrap = document.getElementById("modal-photo-wrap");
  const photoEl = document.getElementById("modal-photo");
  const noteEl = document.getElementById("modal-note-content");

  ribbonTop.classList.add("hidden");
  pitVisual.classList.remove("hidden");
  podiumVisual.classList.add("hidden");
  photoWrap.classList.remove("hidden");

  if (type === "nclt") {
    badge.textContent = "PIT BOX 1 • NCLT";
    title.textContent = "⚖️ NCLT Pit Stop";
    photoEl.src = "imgs/nlct.jpeg";
    photoEl.alt = "NCLT Milestone";
    noteEl.textContent = loadedNotes.nclt;
  } else {
    badge.textContent = "PIT BOX 2 • FRIENDS";
    title.textContent = "👯‍♀️ Friends Pit Stop";
    photoEl.src = "imgs/friends.jpeg";
    photoEl.alt = "Friends Milestone";
    noteEl.textContent = loadedNotes.friends;
  }

  modal.classList.remove("hidden");
}

// Open Final Champagne Podium Modal with Ribbon & Final Letter
function openPodiumModal() {
  const modal = document.getElementById("milestone-modal");
  const ribbonTop = document.getElementById("modal-ribbon-top");
  const badge = document.getElementById("modal-badge");
  const title = document.getElementById("modal-title");
  const pitVisual = document.getElementById("pit-visual");
  const podiumVisual = document.getElementById("podium-visual");
  const photoWrap = document.getElementById("modal-photo-wrap");
  const noteEl = document.getElementById("modal-note-content");

  ribbonTop.classList.remove("hidden");
  pitVisual.classList.add("hidden");
  podiumVisual.classList.remove("hidden");
  photoWrap.classList.add("hidden");

  badge.textContent = "P1 PODIUM • LAP 15";
  title.textContent = "🍾 Champagne Podium — Final Letter";
  noteEl.textContent = loadedNotes.end;

  modal.classList.remove("hidden");
}

function closeMilestoneModal() {
  document.getElementById("milestone-modal")?.classList.add("hidden");
}

function initNavyCoat() {
  const coat = document.getElementById("navy-coat");
  const clickHint = document.getElementById("coat-click-hint");
  const startBtn = document.getElementById("start-race-btn");

  const openCoat = () => {
    if (coat.classList.contains("opened")) return;
    coat.classList.add("opened");
    clickHint.classList.add("hidden");
    startMusic();
  };

  coat?.addEventListener("click", openCoat);
  coat?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openCoat();
    }
  });

  startBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    startMusic();
    document.getElementById("coat-screen")?.classList.add("fade-out");
    triggerDoodleRain(4200);

    setTimeout(() => {
      document.getElementById("coat-screen")?.classList.add("hidden");
      document.getElementById("journey-stage")?.classList.remove("hidden");
      drawSRoad();
      updateActiveUI();
      setTimeout(drawSRoad, 250);
    }, 520);
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadNotesFromFiles();
  renderBackgroundDoodles();
  buildLapCards();
  initNavyCoat();

  document.getElementById("prev-btn")?.addEventListener("click", () => {
    scrollToLap(activeLapIndex - 1);
  });

  document.getElementById("next-btn")?.addEventListener("click", () => {
    scrollToLap(activeLapIndex + 1);
  });

  document.getElementById("music-toggle-btn")?.addEventListener("click", toggleMusic);
  document.getElementById("replay-rain-btn")?.addEventListener("click", () => triggerDoodleRain(4000));

  document.getElementById("close-modal-btn")?.addEventListener("click", closeMilestoneModal);
  document.getElementById("modal-backdrop")?.addEventListener("click", closeMilestoneModal);
  document.getElementById("modal-continue-btn")?.addEventListener("click", closeMilestoneModal);

  window.addEventListener("scroll", positionCarOnScroll, { passive: true });
  window.addEventListener("resize", drawSRoad);
});
