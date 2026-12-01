// Custom illustrated SVG doodles (Monochrome ink style + Red Bus)
const DOODLE_ITEMS = [
  {
    key: "bus",
    label: "Bus no. 115, 108",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="12" width="60" height="36" rx="8" fill="#E53935" stroke="#1A1A1A" stroke-width="2.5"/>
      <rect x="16" y="18" width="20" height="12" rx="3" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
      <rect x="40" y="18" width="24" height="12" rx="3" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
      <rect x="24" y="6" width="32" height="9" rx="3" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
      <text x="40" y="13" text-anchor="middle" font-size="6.5" font-weight="bold" fill="#B71C1C">115 • 108</text>
      <circle cx="22" cy="50" r="6" fill="#333333" stroke="#1A1A1A" stroke-width="2.5"/>
      <circle cx="58" cy="50" r="6" fill="#333333" stroke="#1A1A1A" stroke-width="2.5"/>
      <circle cx="16" cy="39" r="2.5" fill="#FFCDD2"/>
      <circle cx="64" cy="39" r="2.5" fill="#FFCDD2"/>
    </svg>`
  },
  {
    key: "thth",
    label: "Too hot to handle show",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="14" width="56" height="38" rx="7" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2.5"/>
      <rect x="17" y="19" width="46" height="26" rx="4" fill="#F2F2F2" stroke="#444444" stroke-width="1.8"/>
      <path d="M40 23C40 23 47 29 45 35C44 38 41 40 39 40C36 40 33 37 34 33C35 29 40 23 40 23Z" fill="#333333" stroke="#1A1A1A" stroke-width="1.8"/>
      <path d="M30 56H50" stroke="#1A1A1A" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M31 8L37 14M49 8L43 14" stroke="#1A1A1A" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: "iron",
    label: "Iron my shirt",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 42H62L55 28H28C21 28 16 34 16 42Z" fill="#E6E6E6" stroke="#1A1A1A" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M28 28V22C28 19 31 17 34 17H48" stroke="#1A1A1A" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="14" y="42" width="50" height="5" rx="2.5" fill="#333333" stroke="#1A1A1A" stroke-width="2"/>
      <path d="M24 14C24 11 27 10 27 7M35 12C35 9 38 8 38 5M46 14C46 11 49 10 49 7" stroke="#555555" stroke-width="2" stroke-linecap="round"/>
      <path d="M58 18L66 22L63 32" stroke="#1A1A1A" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 2"/>
    </svg>`
  },
  {
    key: "resume",
    label: "Resume",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="6" width="40" height="52" rx="5" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2.5"/>
      <circle cx="32" cy="19" r="5" fill="#E0E0E0" stroke="#1A1A1A" stroke-width="1.8"/>
      <path d="M41 16H53M41 21H50" stroke="#1A1A1A" stroke-width="2" stroke-linecap="round"/>
      <path d="M27 31H53M27 37H53M27 43H46M27 49H49" stroke="#555555" stroke-width="2" stroke-linecap="round"/>
      <text x="40" y="56" text-anchor="middle" font-size="5.5" font-weight="bold" fill="#1A1A1A">RESUME</text>
    </svg>`
  },
  {
    key: "linkedin",
    label: "Linkedin",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="8" width="48" height="48" rx="11" fill="#F5F5F5" stroke="#1A1A1A" stroke-width="2.5"/>
      <circle cx="29" cy="23" r="3.5" fill="#1A1A1A"/>
      <rect x="26" y="30" width="6" height="17" rx="2" fill="#1A1A1A"/>
      <path d="M38 30H43.5V33C44.8 31 47 29.8 49.8 29.8C54.2 29.8 56 32.8 56 37.5V47H50V38.2C50 35.8 49 34.4 47 34.4C45 34.4 43.8 35.8 43.8 38.2V47H38V30Z" fill="#1A1A1A"/>
    </svg>`
  },
  {
    key: "petitioner",
    label: "petittioner",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="10" width="38" height="44" rx="4" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2.3"/>
      <path d="M23 20H46M23 27H46M23 34H40" stroke="#444444" stroke-width="2" stroke-linecap="round"/>
      <rect x="21" y="39" width="28" height="10" rx="2" fill="#EAEAEA" stroke="#1A1A1A" stroke-width="1.6"/>
      <text x="35" y="46" text-anchor="middle" font-size="4.8" font-weight="bold" fill="#1A1A1A">PETITTIONER</text>
      <path d="M53 38L66 25M61 20L71 30" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: "defender",
    label: "defender",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 8L62 16V31C62 44 52 53 40 57C28 53 18 44 18 31V16L40 8Z" fill="#F2F2F2" stroke="#1A1A1A" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M40 16V49M28 28H52" stroke="#1A1A1A" stroke-width="2" stroke-linecap="round"/>
      <rect x="23" y="34" width="34" height="10" rx="2" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="1.6"/>
      <text x="40" y="41" text-anchor="middle" font-size="5" font-weight="bold" fill="#1A1A1A">DEFENDER</text>
    </svg>`
  },
  {
    key: "nclt",
    label: "NCLT",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 22L40 8L68 22H12Z" fill="#E6E6E6" stroke="#1A1A1A" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="15" y="48" width="50" height="7" rx="2" fill="#CCCCCC" stroke="#1A1A1A" stroke-width="2.2"/>
      <line x1="22" y1="22" x2="22" y2="48" stroke="#1A1A1A" stroke-width="3"/>
      <line x1="34" y1="22" x2="34" y2="48" stroke="#1A1A1A" stroke-width="3"/>
      <line x1="46" y1="22" x2="46" y2="48" stroke="#1A1A1A" stroke-width="3"/>
      <line x1="58" y1="22" x2="58" y2="48" stroke="#1A1A1A" stroke-width="3"/>
      <rect x="26" y="30" width="28" height="12" rx="3" fill="#FFF" stroke="#1A1A1A" stroke-width="1.8"/>
      <text x="40" y="38.5" text-anchor="middle" font-size="8" font-weight="bold" fill="#1A1A1A">NCLT</text>
    </svg>`
  },
  {
    key: "coats",
    label: "Blue Coat for CS, Black for LLB",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 18L20 12H28L36 18L33 48H15L12 18Z" fill="#757575" stroke="#1A1A1A" stroke-width="2"/>
      <path d="M21 12L24 25L27 12" fill="#FFF" stroke="#1A1A1A" stroke-width="1.5"/>
      <text x="24" y="40" text-anchor="middle" font-size="7" font-weight="bold" fill="#FFF">CS</text>
      <path d="M44 18L52 12H60L68 18L65 48H47L44 18Z" fill="#1A1A1A" stroke="#1A1A1A" stroke-width="2"/>
      <path d="M53 12L56 25L59 12" fill="#FFF" stroke="#1A1A1A" stroke-width="1.5"/>
      <text x="56" y="40" text-anchor="middle" font-size="6.5" font-weight="bold" fill="#FFF">LLB</text>
      <path d="M24 8C24 6 26 6 26 8M56 8C56 6 58 6 58 8" stroke="#1A1A1A" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: "food",
    label: "Misal Pav, Dal Rice, Paneer ki Sabzi, Pav Bhaji",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="34" rx="30" ry="22" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2.4"/>
      <circle cx="28" cy="27" r="7.5" fill="#E0E0E0" stroke="#1A1A1A" stroke-width="1.8"/>
      <circle cx="51" cy="27" r="7.5" fill="#F0F0F0" stroke="#1A1A1A" stroke-width="1.8"/>
      <circle cx="29" cy="42" r="7.5" fill="#D6D6D6" stroke="#1A1A1A" stroke-width="1.8"/>
      <rect x="44" y="36" width="14" height="10" rx="3" fill="#EAEAEA" stroke="#1A1A1A" stroke-width="1.8"/>
      <path d="M24 14C24 11 27 11 27 8M40 12C40 9 43 9 43 6M53 14C53 11 56 11 56 8" stroke="#555555" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: "running",
    label: "Sir aaye jaa rahi hu",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 22H22M6 31H20M10 40H22" stroke="#555555" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="46" cy="14" r="6" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2.2"/>
      <path d="M44 20L39 34L28 46M39 34L52 40L58 51" stroke="#1A1A1A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M42 25L56 23L62 29M42 25L31 29" stroke="#1A1A1A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="57" y="29" width="11" height="9" rx="2" fill="#D9D9D9" stroke="#1A1A1A" stroke-width="1.8"/>
    </svg>`
  },
  {
    key: "lawfields",
    label: "Litigation or arbitration or IPR",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="10" x2="40" y2="56" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
      <path d="M16 16H40V25H16L11 20.5L16 16Z" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="1.8"/>
      <text x="26" y="22.5" text-anchor="middle" font-size="5" font-weight="bold" fill="#1A1A1A">LITIG.</text>
      <path d="M40 27H64L69 31.5L64 36H40V27Z" fill="#EAEAEA" stroke="#1A1A1A" stroke-width="1.8"/>
      <text x="53" y="33.5" text-anchor="middle" font-size="5" font-weight="bold" fill="#1A1A1A">ARB.</text>
      <path d="M18 38H40V47H18L13 42.5L18 38Z" fill="#D6D6D6" stroke="#1A1A1A" stroke-width="1.8"/>
      <text x="28" y="44.5" text-anchor="middle" font-size="5.5" font-weight="bold" fill="#1A1A1A">IPR</text>
    </svg>`
  },
  {
    key: "sleep",
    label: "Yaar bahut neend aa rahi hai",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="32" width="56" height="16" rx="4" fill="#E6E6E6" stroke="#1A1A1A" stroke-width="2.4"/>
      <path d="M12 24V52M68 29V52" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
      <rect x="16" y="26" width="15" height="8" rx="3" fill="#FFF" stroke="#1A1A1A" stroke-width="1.8"/>
      <path d="M33 32H65V42H33V32Z" fill="#CCCCCC" stroke="#1A1A1A" stroke-width="1.8"/>
      <text x="48" y="21" font-size="10" font-weight="bold" fill="#1A1A1A">Z</text>
      <text x="57" y="15" font-size="8" font-weight="bold" fill="#444444">z</text>
      <text x="64" y="11" font-size="6.5" font-weight="bold" fill="#666666">z</text>
    </svg>`
  },
  {
    key: "hiten",
    label: "Hiten call karu?",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="25" y="9" width="30" height="46" rx="6" fill="#FFF" stroke="#1A1A1A" stroke-width="2.4"/>
      <rect x="29" y="15" width="22" height="31" rx="2" fill="#F0F0F0"/>
      <circle cx="40" cy="50" r="2" fill="#1A1A1A"/>
      <path d="M35 28C35 24 45 24 45 28" stroke="#1A1A1A" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="40" cy="34" r="3" fill="#333333"/>
      <path d="M17 20C14 25 14 33 17 38M63 20C66 25 66 33 63 38" stroke="#555555" stroke-width="2.2" stroke-linecap="round"/>
      <text x="40" y="22" text-anchor="middle" font-size="6" font-weight="bold" fill="#1A1A1A">CALL?</text>
    </svg>`
  },
  {
    key: "nausea",
    label: "Nausea horaha",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="32" r="20" fill="#F2F2F2" stroke="#1A1A1A" stroke-width="2.4"/>
      <path d="M29 27L35 25M51 27L45 25" stroke="#1A1A1A" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M31 39C34 36 37 42 40 39C43 36 46 42 49 39" stroke="#1A1A1A" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M12 20C14 16 18 16 18 20C18 23 14 23 14 26M64 18C66 14 70 14 70 18C70 21 66 21 66 24" stroke="#666666" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: "washroom",
    label: "Ladies washroom ek hi hai",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="22" y="8" width="36" height="48" rx="4" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2.4"/>
      <circle cx="40" cy="21" r="4" fill="#1A1A1A"/>
      <path d="M40 26L33 41H47L40 26Z" fill="#1A1A1A"/>
      <circle cx="57" cy="14" r="8" fill="#E6E6E6" stroke="#1A1A1A" stroke-width="2"/>
      <text x="57" y="17" text-anchor="middle" font-size="9" font-weight="bold" fill="#1A1A1A">1</text>
    </svg>`
  },
  {
    key: "marines",
    label: "Marines jaa rahe",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="54" cy="22" r="9" fill="#E6E6E6" stroke="#1A1A1A" stroke-width="2"/>
      <path d="M10 38C26 32 54 44 70 34" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
      <circle cx="18" cy="36" r="2.2" fill="#1A1A1A"/>
      <circle cx="30" cy="35" r="2.2" fill="#1A1A1A"/>
      <circle cx="42" cy="37" r="2.2" fill="#1A1A1A"/>
      <circle cx="54" cy="38" r="2.2" fill="#1A1A1A"/>
      <path d="M10 47C16 44 22 50 28 47C34 44 40 50 46 47C52 44 58 50 64 47C67 45 70 46 72 47" stroke="#555555" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`
  },
  {
    key: "friends",
    label: "Deepika, Payal, Sonali",
    svg: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="22" cy="26" r="8" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
      <circle cx="40" cy="22" r="8" fill="#E6E6E6" stroke="#1A1A1A" stroke-width="2"/>
      <circle cx="58" cy="26" r="8" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="2"/>
      <path d="M14 48C14 40 30 40 30 48M32 48C32 38 48 38 48 48M50 48C50 40 66 40 66 48" stroke="#1A1A1A" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M36 10C36 8 39 7 40 9C41 7 44 8 44 10C44 12 40 15 40 15C40 15 36 12 36 10Z" fill="#1A1A1A"/>
    </svg>`
  }
];

function getDoodleByKey(key) {
  return DOODLE_ITEMS.find((d) => d.key === key) || DOODLE_ITEMS[0];
}

function createDoodleChip(item, extraClass = "") {
  const el = document.createElement("div");
  el.className = `doodle-chip ${extraClass}`.trim();
  el.innerHTML = `${item.svg}<span class="doodle-label">${item.label}</span>`;
  return el;
}

function renderBackgroundDoodles() {
  const container = document.getElementById("bg-doodles");
  if (!container) return;
  container.innerHTML = "";

  const cols = 4;
  const rows = 5;
  let idx = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const item = DOODLE_ITEMS[idx % DOODLE_ITEMS.length];
      idx++;
      const el = createDoodleChip(item, "bg-doodle-item");
      const top = r * 20 + (Math.random() * 8 - 2);
      const left = c * 25 + (Math.random() * 8 - 2);
      const rot = Math.round(Math.random() * 20 - 10);
      const delay = (Math.random() * 4).toFixed(2);
      el.style.top = `${Math.max(2, Math.min(88, top))}%`;
      el.style.left = `${Math.max(2, Math.min(85, left))}%`;
      el.style.setProperty("--rot", `${rot}deg`);
      el.style.animationDelay = `${delay}s`;
      container.appendChild(el);
    }
  }
}

function triggerDoodleRain(durationMs = 4200) {
  const rainLayer = document.getElementById("doodle-rain");
  if (!rainLayer) return;
  rainLayer.innerHTML = "";
  rainLayer.classList.add("active");

  const totalDrops = 32;
  for (let i = 0; i < totalDrops; i++) {
    const item = DOODLE_ITEMS[i % DOODLE_ITEMS.length];
    const drop = createDoodleChip(item, "rain-drop");
    const left = Math.random() * 88;
    const fallDuration = 2.4 + Math.random() * 1.8;
    const delay = Math.random() * 1.1;
    const sway = Math.round(Math.random() * 26 - 13);

    drop.style.left = `${left}%`;
    drop.style.animationDuration = `${fallDuration}s`;
    drop.style.animationDelay = `${delay}s`;
    drop.style.setProperty("--rot", `${sway}deg`);
    rainLayer.appendChild(drop);
  }

  setTimeout(() => {
    rainLayer.classList.remove("active");
    rainLayer.innerHTML = "";
  }, durationMs);
}
