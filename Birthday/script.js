// =========================================================
// ADD HER 23 PHOTOS & YOUR PERSONAL MESSAGES BELOW
// Put images inside a folder named "photos" (1.jpg to 23.jpg)
// =========================================================
const cardsData = [
  { image: "photos/1.jpeg",  message: "Hello Guddan" },
  { image: "photos/2.jpeg",  message: "Helllo Gorgeous" },
  { image: "photos/3.jpeg",  message: "😱,itna khubsurat koi kaise ho sakta he" },
  { image: "photos/4.jpeg",  message: "Cutie Patootie" },
  { image: "photos/5.jpeg",  message: "Ek kam kar thoda pas aaa aur un aakhon se mar hi de 😭" },
  { image: "photos/6.jpeg",  message: "oii, I dont say it enough,but i really appreciate ur mind" },
  { image: "photos/7.jpeg",  message: "😳,pretty yaar" },
  { image: "photos/8.jpeg",  message: "Niceee,i feel  they look like autumn leaves that get a final chance to fly nd enjoy each others company as their final act of love" },
  { image: "photos/9.jpeg",  message: "Bhenchodddd, van would be proud of u 🤩" },
  { image: "photos/10.jpeg", message: "Awesome Dude" },
  { image: "photos/11.jpeg", message: "What a teacher u r !!" },
  { image: "photos/12.jpeg", message: "Oii, I know the world has not been the kindest to u,but i really love how strong u r like even after all this how kind u r,I wish i were as strong as u Guddan.  I hope u realize how comfortable u make others...no wonder why ur patients always asked for u.  I'm really glad that our paths crossed when they did " },
  { image: "photos/13.jpeg", message: "Mera bhi aise biceps banado Ma'am 😓" },
  { image: "photos/14.jpeg", message: "Ohoooo 🫨" },
  { image: "photos/15.jpeg", message: "Just a reminder that ur smile chnages the whole mood 🙃" },
  { image: "photos/16.jpeg", message: "I genuinely,admire how kind u r,even when there r so many reasons not to be " },
  { image: "photos/17.jpeg", message: "ufff,that smile 😵‍💫" },
  { image: "photos/18.jpeg", message: "two cuties staring at each other,lol" },
  { image: "photos/19.jpeg", message: "Hi mogi,whats up..Trying to be as cute as ur malkin?? Sry,u shall never be 👾👾👾 " },
  { image: "photos/20.jpeg", message: "Yoo,sexy lady in the house" },
  { image: "photos/21.jpeg", message: "Nicee,kyuki i have exhausted my vocab" },
  { image: "photos/22.jpeg", message: "I know what this means to u,nd really hope ur r understood one day" },
  { image: "photos/23.jpeg", message: "Wish u all the best for ur future endeavours,may ur life be filled be colors" }
];

const grid = document.getElementById("cards-grid");
const meterProgress = document.getElementById("meter-progress");
const meterNum = document.getElementById("meter-num");

const skeletonStage = document.getElementById("skeleton-stage");
const stageBackdrop = document.getElementById("stage-backdrop");
const stageClose = document.getElementById("stage-close");
const stagePrev = document.getElementById("stage-prev");
const stageNext = document.getElementById("stage-next");
const modalImg = document.getElementById("modal-img");
const modalNum = document.getElementById("modal-num");
const modalMessage = document.getElementById("modal-message");

let unveiledCount = 0;
let activeIndex = 0;

function updateMeter() {
  meterNum.textContent = `${unveiledCount} / ${cardsData.length}`;
  meterProgress.style.width = `${(unveiledCount / cardsData.length) * 100}%`;
}

// Oil-paint brush stroke burst when flipping a card
function triggerPaintBurst(x, y) {
  const palette = ["#f6c945", "#ff9ec7", "#3a6cbd", "#ffd166", "#f27aa6"];
  for (let i = 0; i < 16; i++) {
    const fleck = document.createElement("span");
    fleck.className = "paint-fleck";
    const angle = (Math.PI * 2 * i) / 16;
    const distance = 36 + Math.random() * 48;
    fleck.style.left = `${x}px`;
    fleck.style.top = `${y}px`;
    fleck.style.background = palette[i % palette.length];
    fleck.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    fleck.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
    fleck.style.setProperty("--rot", `${Math.floor(Math.random() * 360)}deg`);
    document.body.appendChild(fleck);
    setTimeout(() => fleck.remove(), 750);
  }
}

function openSkeletonPresenter(index) {
  activeIndex = (index + cardsData.length) % cardsData.length;
  const item = cardsData[activeIndex];
  const label = `#${String(activeIndex + 1).padStart(2, "0")}`;

  modalImg.src = item.image;
  modalNum.textContent = label;
  modalMessage.textContent = item.message.trim();

  skeletonStage.classList.add("open");
  skeletonStage.setAttribute("aria-hidden", "false");
}

function closeSkeletonPresenter() {
  skeletonStage.classList.remove("open");
  skeletonStage.setAttribute("aria-hidden", "true");
}

// Build 23 Van Gogh Flashcards
cardsData.forEach((item, index) => {
  const numLabel = `#${String(index + 1).padStart(2, "0")}`;
  const hasNote = item.message.trim().length > 0;

  const slot = document.createElement("div");
  slot.className = "card-slot";
  slot.style.animationDelay = `${index * 0.035}s`;

  const card = document.createElement("div");
  card.className = "flashcard";

  const fallback = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='100%' height='100%' fill='%23182342'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='serif' font-size='32' fill='%23f6c945'>${numLabel}</text></svg>`;

  card.innerHTML = `
    <div class="card-face card-front">
      <span class="card-num">${numLabel}</span>
    </div>
    <div class="card-face card-back">
      <div class="photo-frame">
        <img src="${item.image}" alt="${numLabel}" onerror="this.onerror=null;this.src='${fallback}';" />
        <span class="frame-tag">${numLabel}</span>
        ${hasNote ? `<span class="skeleton-hint">💀 Note</span>` : ""}
      </div>
    </div>
  `;

  card.addEventListener("click", (e) => {
    if (!card.classList.contains("flipped")) {
      card.classList.add("flipped");
      unveiledCount++;
      updateMeter();
      triggerPaintBurst(e.clientX, e.clientY);
    } else {
      openSkeletonPresenter(index);
    }
  });

  slot.appendChild(card);
  grid.appendChild(slot);
});

stageClose.addEventListener("click", closeSkeletonPresenter);
stageBackdrop.addEventListener("click", closeSkeletonPresenter);
stagePrev.addEventListener("click", () => openSkeletonPresenter(activeIndex - 1));
stageNext.addEventListener("click", () => openSkeletonPresenter(activeIndex + 1));

document.addEventListener("keydown", (e) => {
  if (!skeletonStage.classList.contains("open")) return;
  if (e.key === "Escape") closeSkeletonPresenter();
  if (e.key === "ArrowLeft") openSkeletonPresenter(activeIndex - 1);
  if (e.key === "ArrowRight") openSkeletonPresenter(activeIndex + 1);
});

// =========================================================
// LIVE VAN GOGH SWIRLING OIL-PAINT SKY CANVAS
// =========================================================
const canvas = document.getElementById("vangogh-canvas");
const ctx = canvas.getContext("2d");

let strokes = [];
const brushColors = [
  "rgba(37, 78, 158, 0.35)",
  "rgba(58, 114, 196, 0.3)",
  "rgba(246, 201, 69, 0.28)",
  "rgba(242, 122, 166, 0.22)",
  "rgba(20, 38, 84, 0.4)"
];

function initVanGogh() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  strokes = [];
  const count = Math.min(260, Math.floor((canvas.width * canvas.height) / 5200));

  for (let i = 0; i < count; i++) {
    strokes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 14 + Math.random() * 24,
      width: 2.5 + Math.random() * 3.5,
      speed: 0.4 + Math.random() * 0.7,
      color: brushColors[i % brushColors.length]
    });
  }
}

window.addEventListener("resize", initVanGogh);
initVanGogh();

let time = 0;
function drawVanGoghSky() {
  // Subtle fade trail to mimic thick layered oil paint
  ctx.fillStyle = "rgba(11, 19, 43, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  time += 0.004;

  strokes.forEach((s) => {
    // Swirling flow field angle
    const angle =
      Math.sin(s.x * 0.0035 + time) * 2.1 +
      Math.cos(s.y * 0.0035 - time) * 2.1;

    const nx = s.x + Math.cos(angle) * s.speed;
    const ny = s.y + Math.sin(angle) * s.speed;

    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x + Math.cos(angle) * s.len, s.y + Math.sin(angle) * s.len);
    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.width;
    ctx.lineCap = "round";
    ctx.stroke();

    s.x = nx;
    s.y = ny;

    if (s.x < -30) s.x = canvas.width + 30;
    if (s.x > canvas.width + 30) s.x = -30;
    if (s.y < -30) s.y = canvas.height + 30;
    if (s.y > canvas.height + 30) s.y = -30;
  });

  requestAnimationFrame(drawVanGoghSky);
}
drawVanGoghSky();