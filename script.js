"use strict";

const startDate = new Date("2020-01-01T00:00:00");

const yearsEl = document.querySelector("#years");
const monthsEl = document.querySelector("#months");
const daysEl = document.querySelector("#days");
const hoursEl = document.querySelector("#hours");
const minutesEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");

const backgroundMusic = document.querySelector("#backgroundMusic");
const musicPermission = document.querySelector("#musicPermission");

const effectsCanvas = document.querySelector("#effectsCanvas");
const effectsCtx = effectsCanvas.getContext("2d");

const heartCanvas = document.querySelector("#heartCanvas");
const heartCtx = heartCanvas.getContext("2d");

const vinylPhoto = document.querySelector("#vinylPhoto");

const flameColors = ["#e30613", "#ff3342", "#ff6a00", "#ffd36a", "#ffffff"];

let particles = [];
let fireflies = [];
let heartParticles = [];
let lastPointerTrail = 0;
let currentVinylPhoto = 0;
let heartProgress = 0;

const vinylPhotos = [
  "imagens/2020.jpg",
  "imagens/Screenshot_20231010_072841_com.instagram.android_edit_477511060727137.jpg",
  "imagens/Screenshot_20231121_144535_Instagram.jpg",
  "imagens/47291233.jpg",
  "imagens/Screenshot_20231121_144615_Instagram.jpg",
  "imagens/47291235.jpg",
  "imagens/foto_de_capa.jpg",
  "imagens/DSC_1038.jpg",
  "imagens/DSC_0982.jpg",
  "imagens/DSC_0793.jpg",
  "imagens/DSC_0759.jpg"
];

const getRandom = (min, max) => Math.random() * (max - min) + min;

const resizeEffectsCanvas = () => {
  effectsCanvas.width = window.innerWidth;
  effectsCanvas.height = window.innerHeight;
};

const resizeHeartCanvas = () => {
  const rect = heartCanvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;

  heartCanvas.width = rect.width * ratio;
  heartCanvas.height = rect.height * ratio;
  heartCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
};

const createFireflies = () => {
  fireflies = Array.from({ length: 38 }, () => ({
    x: Math.random() * effectsCanvas.width,
    y: Math.random() * effectsCanvas.height,
    vx: getRandom(-0.22, 0.22),
    vy: getRandom(-0.18, 0.18),
    size: getRandom(1.2, 3),
    pulse: Math.random() * Math.PI * 2,
    color: Math.random() > 0.5 ? "#ff3342" : "#ffd36a"
  }));
};

const resizeAll = () => {
  resizeEffectsCanvas();
  resizeHeartCanvas();
  createFireflies();
};

window.addEventListener("resize", resizeAll);
resizeAll();

const diffLoveTime = (from, to) => {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();
  let hours = to.getHours() - from.getHours();
  let minutes = to.getMinutes() - from.getMinutes();
  let seconds = to.getSeconds() - from.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }

  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }

  if (hours < 0) {
    hours += 24;
    days -= 1;
  }

  if (days < 0) {
    const previousMonth = new Date(to.getFullYear(), to.getMonth(), 0);
    days += previousMonth.getDate();
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days, hours, minutes, seconds };
};

const updateCounter = () => {
  if (!yearsEl || !monthsEl || !daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const diff = diffLoveTime(startDate, new Date());

  yearsEl.textContent = diff.years;
  monthsEl.textContent = diff.months;
  daysEl.textContent = diff.days;
  hoursEl.textContent = diff.hours;
  minutesEl.textContent = diff.minutes;
  secondsEl.textContent = diff.seconds;
};

updateCounter();
setInterval(updateCounter, 1000);

const tryAutoPlay = async () => {
  if (!backgroundMusic || !musicPermission) return;

  backgroundMusic.volume = 0.45;

  try {
    await backgroundMusic.play();
    musicPermission.classList.remove("show");
  } catch {
    musicPermission.classList.add("show");
  }
};

tryAutoPlay();

if (musicPermission && backgroundMusic) {
  musicPermission.addEventListener("click", async () => {
    try {
      await backgroundMusic.play();
      musicPermission.classList.remove("show");
    } catch {
      musicPermission.classList.add("show");
    }
  });
}

const createParticle = (x, y, options = {}) => {
  const angle = Math.random() * Math.PI * 2;
  const speed = options.speed ?? getRandom(1, 4);

  particles.push({
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    size: options.size ?? getRandom(1, 3),
    life: options.life ?? 80,
    maxLife: options.life ?? 80,
    color: options.color ?? flameColors[Math.floor(Math.random() * flameColors.length)],
    sparkle: options.sparkle ?? false
  });
};

const burst = (x, y, amount = 45) => {
  for (let index = 0; index < amount; index += 1) {
    createParticle(x, y, {
      speed: getRandom(1.5, 6),
      size: getRandom(1.1, 3.3),
      life: getRandom(40, 80),
      sparkle: true
    });
  }
};

const stageExplosion = (duration = 2200) => {
  const endTime = Date.now() + duration;

  const timer = setInterval(() => {
    if (Date.now() > endTime) {
      clearInterval(timer);
      return;
    }

    const x = Math.random() * effectsCanvas.width;
    const y = getRandom(90, effectsCanvas.height * 0.55);

    burst(x, y, 34);
  }, 560);
};

const drawFireflies = () => {
  for (const firefly of fireflies) {
    firefly.x += firefly.vx;
    firefly.y += firefly.vy;
    firefly.pulse += 0.035;

    if (firefly.x < 0) firefly.x = effectsCanvas.width;
    if (firefly.x > effectsCanvas.width) firefly.x = 0;
    if (firefly.y < 0) firefly.y = effectsCanvas.height;
    if (firefly.y > effectsCanvas.height) firefly.y = 0;

    const alpha = 0.18 + Math.abs(Math.sin(firefly.pulse)) * 0.62;

    effectsCtx.beginPath();
    effectsCtx.globalAlpha = alpha;
    effectsCtx.fillStyle = firefly.color;
    effectsCtx.shadowBlur = 18;
    effectsCtx.shadowColor = firefly.color;
    effectsCtx.arc(firefly.x, firefly.y, firefly.size, 0, Math.PI * 2);
    effectsCtx.fill();
  }

  effectsCtx.globalAlpha = 1;
  effectsCtx.shadowBlur = 0;
};

const animateEffects = () => {
  effectsCtx.clearRect(0, 0, effectsCanvas.width, effectsCanvas.height);

  drawFireflies();

  particles = particles.filter(particle => particle.life > 0);

  for (const particle of particles) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.025;
    particle.vx *= 0.99;
    particle.vy *= 0.99;
    particle.life -= 1;

    const opacity = particle.life / particle.maxLife;

    effectsCtx.beginPath();
    effectsCtx.globalAlpha = opacity;
    effectsCtx.fillStyle = particle.color;
    effectsCtx.shadowBlur = particle.sparkle ? 24 : 14;
    effectsCtx.shadowColor = particle.color;
    effectsCtx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    effectsCtx.fill();

    if (particle.sparkle) {
      effectsCtx.beginPath();
      effectsCtx.moveTo(particle.x - particle.size * 3, particle.y);
      effectsCtx.lineTo(particle.x + particle.size * 3, particle.y);
      effectsCtx.moveTo(particle.x, particle.y - particle.size * 3);
      effectsCtx.lineTo(particle.x, particle.y + particle.size * 3);
      effectsCtx.strokeStyle = particle.color;
      effectsCtx.stroke();
    }
  }

  effectsCtx.globalAlpha = 1;
  effectsCtx.shadowBlur = 0;

  requestAnimationFrame(animateEffects);
};

animateEffects();

window.addEventListener("mousemove", event => {
  const now = Date.now();

  if (now - lastPointerTrail < 100) return;

  lastPointerTrail = now;

  for (let index = 0; index < 2; index += 1) {
    createParticle(event.clientX, event.clientY, {
      speed: getRandom(0.4, 1.25),
      size: getRandom(0.7, 1.7),
      life: 24,
      color: Math.random() > 0.45 ? "#e30613" : "#ffd36a"
    });
  }
});

window.addEventListener("touchmove", event => {
  const touch = event.touches[0];
  const now = Date.now();

  if (!touch || now - lastPointerTrail < 120) return;

  lastPointerTrail = now;

  createParticle(touch.clientX, touch.clientY, {
    speed: getRandom(0.4, 1.1),
    size: getRandom(0.7, 1.7),
    life: 22,
    color: "#ff3342"
  });
}, { passive: true });

const revealObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  }
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

const stageObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting || entry.target.dataset.stageDone === "true") continue;

    entry.target.dataset.stageDone = "true";
    stageExplosion(2200);
  }
}, { threshold: 0.6 });

document.querySelectorAll(".stage-moment").forEach(element => {
  stageObserver.observe(element);
});

if (vinylPhoto) {
  setInterval(() => {
    currentVinylPhoto = (currentVinylPhoto + 1) % vinylPhotos.length;
    vinylPhoto.src = vinylPhotos[currentVinylPhoto];
  }, 3200);
}

const heartPoint = (t, scale, centerX, centerY) => {
  const x = 16 * Math.sin(t) ** 3;
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);

  return {
    x: centerX + x * scale,
    y: centerY - y * scale
  };
};

const createHeartFlame = () => {
  if (!heartCanvas) return;

  const rect = heartCanvas.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height * 0.38;
  const scale = Math.min(rect.width, rect.height) / 38;
  const maxT = Math.PI * 2 * heartProgress;

  if (maxT <= 0) return;

  for (let index = 0; index < 14; index += 1) {
    const t = Math.random() * maxT;
    const point = heartPoint(t, scale, centerX, centerY);

    heartParticles.push({
      x: point.x + getRandom(-8, 8),
      y: point.y + getRandom(-8, 8),
      vx: getRandom(-0.55, 0.55),
      vy: getRandom(-2.2, -0.45),
      size: getRandom(1.2, 4.2),
      life: getRandom(50, 105),
      maxLife: 105,
      color: flameColors[Math.floor(Math.random() * flameColors.length)]
    });
  }
};

const drawHeartShape = () => {
  const rect = heartCanvas.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height * 0.38;
  const scale = Math.min(rect.width, rect.height) / 38;
  const maxSteps = Math.floor(360 * heartProgress);

  heartCtx.save();
  heartCtx.lineWidth = 2.4;
  heartCtx.shadowBlur = 30;
  heartCtx.shadowColor = "#e30613";

  heartCtx.beginPath();

  for (let step = 0; step <= maxSteps; step += 1) {
    const t = (step / 360) * Math.PI * 2;
    const point = heartPoint(t, scale, centerX, centerY);

    if (step === 0) {
      heartCtx.moveTo(point.x, point.y);
    } else {
      heartCtx.lineTo(point.x, point.y);
    }
  }

  heartCtx.strokeStyle = "#ff3342";
  heartCtx.stroke();

  heartCtx.lineWidth = 1.2;
  heartCtx.shadowBlur = 18;
  heartCtx.strokeStyle = "#ffd36a";
  heartCtx.stroke();

  heartCtx.restore();
};

const animateHeart = () => {
  if (!heartCanvas || !heartCtx) return;

  const rect = heartCanvas.getBoundingClientRect();

  heartCtx.clearRect(0, 0, rect.width, rect.height);

  heartProgress = Math.min(1, heartProgress + 0.0042);

  drawHeartShape();
  createHeartFlame();

  heartParticles = heartParticles.filter(particle => particle.life > 0);

  for (const particle of heartParticles) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy -= 0.004;
    particle.life -= 1;

    const opacity = Math.max(particle.life / particle.maxLife, 0);

    heartCtx.beginPath();
    heartCtx.globalAlpha = opacity;
    heartCtx.fillStyle = particle.color;
    heartCtx.shadowBlur = 30;
    heartCtx.shadowColor = particle.color;
    heartCtx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    heartCtx.fill();
  }

  heartCtx.globalAlpha = 1;
  heartCtx.shadowBlur = 0;

  requestAnimationFrame(animateHeart);
};

animateHeart();