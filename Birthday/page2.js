const cakeWrapper = document.getElementById("cake-wrapper");
const cutCakeBtn = document.getElementById("cut-cake-btn");
const actionArea = document.getElementById("action-area");
const wishCard = document.getElementById("wish-card");
const mainHeading = document.getElementById("main-heading");
const subCaption = document.getElementById("sub-caption");
const balloonsLayer = document.getElementById("balloons-layer");

let cakeCut = false;

// =========================================================
// PARTY POPPERS (CONFETTI CANNONS FROM BOTH SIDES)
// =========================================================
const confettiCanvas = document.getElementById("celebration-canvas");
const cCtx = confettiCanvas.getContext("2d");
let confettiParticles = [];

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfetti);
resizeConfetti();

function launchPartyPoppers() {
  const colors = ["#f6c945", "#ff9ec7", "#f27aa6", "#ffd166", "#fff8e7", "#72efdd"];

  // Left & Right Popper Cannons
  for (let side = 0; side < 2; side++) {
    const originX = side === 0 ? 40 : confettiCanvas.width - 40;
    const originY = confettiCanvas.height * 0.65;

    for (let i = 0; i < 95; i++) {
      const spreadAngle = side === 0
        ? -Math.PI / 2.6 + (Math.random() - 0.5) * 0.95
        : -Math.PI + Math.PI / 2.6 + (Math.random() - 0.5) * 0.95;
      const velocity = 9 + Math.random() * 14;

      confettiParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(spreadAngle) * velocity,
        vy: Math.sin(spreadAngle) * velocity - 4,
        size: 6 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 14,
        gravity: 0.24 + Math.random() * 0.1,
        drag: 0.985,
        shape: Math.random() > 0.4 ? "rect" : "circle"
      });
    }
  }
}

function animateConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiParticles.forEach((p, index) => {
    p.vx *= p.drag;
    p.vy = p.vy * p.drag + p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotSpeed;

    cCtx.save();
    cCtx.translate(p.x, p.y);
    cCtx.rotate((p.rotation * Math.PI) / 180);
    cCtx.fillStyle = p.color;

    if (p.shape === "rect") {
      cCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      cCtx.beginPath();
      cCtx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
      cCtx.fill();
    }
    cCtx.restore();

    if (p.y > confettiCanvas.height + 40) {
      confettiParticles.splice(index, 1);
    }
  });

  requestAnimationFrame(animateConfetti);
}
animateConfetti();

// =========================================================
// FLOATING BALLOONS WITH HER FAVORITE MOTIFS
// =========================================================
function releaseBalloons() {
  const balloonColors = [
    "linear-gradient(135deg, #ff9ec7, #f27aa6)",
    "linear-gradient(135deg, #ffd166, #e09f3e)",
    "linear-gradient(135deg, #f27aa6, #c9184a)",
    "linear-gradient(135deg, #3a6cbd, #1c2e5a)"
  ];
  const emblems = ["🦝", "🐧", "✨", "🎂", "💛", "🌸"];

  for (let i = 0; i < 22; i++) {
    setTimeout(() => {
      const balloon = document.createElement("div");
      balloon.className = "balloon";
      balloon.style.left = `${4 + Math.random() * 90}%`;
      balloon.style.background = balloonColors[i % balloonColors.length];
      balloon.style.setProperty("--dur", `${6 + Math.random() * 4.5}s`);
      balloon.style.setProperty("--sway", `${(Math.random() - 0.5) * 80}px`);
      balloon.textContent = emblems[i % emblems.length];

      balloonsLayer.appendChild(balloon);
      setTimeout(() => balloon.remove(), 11000);
    }, i * 180);
  }
}

// =========================================================
// HANDLE CAKE CUTTING SEQUENCE
// =========================================================
function handleCutCake() {
  if (cakeCut) return;
  cakeCut = true;

  // 1. Animate knife slicing & slice separating
  cakeWrapper.classList.add("cutting");
  cakeWrapper.classList.add("is-cut");

  // 2. Hide button & update header
  actionArea.classList.add("hidden");
  mainHeading.textContent = "Happy 23rd Birthday!";
  subCaption.textContent = "A wish made under the starry sky.";

  // 3. Fire party poppers, release balloons & reveal message
  setTimeout(() => {
    launchPartyPoppers();
    releaseBalloons();
    wishCard.classList.add("revealed");
  }, 450);

  // Second celebratory popper wave
  setTimeout(() => {
    launchPartyPoppers();
  }, 1300);
}

cutCakeBtn.addEventListener("click", handleCutCake);
cakeWrapper.addEventListener("click", handleCutCake);
cakeWrapper.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    handleCutCake();
  }
});

// =========================================================
// LIVE VAN GOGH SWIRLING OIL-PAINT SKY CANVAS
// =========================================================
const vgCanvas = document.getElementById("vangogh-canvas");
const ctx = vgCanvas.getContext("2d");

let strokes = [];
const brushColors = [
  "rgba(37, 78, 158, 0.35)",
  "rgba(58, 114, 196, 0.3)",
  "rgba(246, 201, 69, 0.28)",
  "rgba(242, 122, 166, 0.22)",
  "rgba(20, 38, 84, 0.4)"
];

function initVanGogh() {
  vgCanvas.width = window.innerWidth;
  vgCanvas.height = window.innerHeight;
  strokes = [];
  const count = Math.min(260, Math.floor((vgCanvas.width * vgCanvas.height) / 5200));

  for (let i = 0; i < count; i++) {
    strokes.push({
      x: Math.random() * vgCanvas.width,
      y: Math.random() * vgCanvas.height,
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
  ctx.fillStyle = "rgba(11, 19, 43, 0.08)";
  ctx.fillRect(0, 0, vgCanvas.width, vgCanvas.height);

  time += 0.004;

  strokes.forEach((s) => {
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

    if (s.x < -30) s.x = vgCanvas.width + 30;
    if (s.x > vgCanvas.width + 30) s.x = -30;
    if (s.y < -30) s.y = vgCanvas.height + 30;
    if (s.y > vgCanvas.height + 30) s.y = -30;
  });

  requestAnimationFrame(drawVanGoghSky);
}
drawVanGoghSky();