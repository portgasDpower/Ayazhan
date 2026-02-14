/* =========================
   НАВИГАЦИЯ ПО ЭКРАНАМ
========================= */
function goTo(num) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.add("hidden");
  });

  const next = document.getElementById("screen-" + num);
  if (next) next.classList.remove("hidden");
}

/* =========================
   МУЗЫКА (старт с первого клика)
========================= */
const bgMusic = document.getElementById("bgMusic");
let musicStarted = false;

function startMusic() {
  if (!musicStarted && bgMusic) {
    bgMusic.volume = 0.5; // мягкая громкость
    bgMusic.loop = true;
    bgMusic.play().catch(() => {});
    musicStarted = true;
  }
}

// любое первое взаимодействие
document.addEventListener("click", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });

/* =========================
   ДОЖДЬ СЕРДЕЧЕК (ФОН)
========================= */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 14 + 14 + "px";
  heart.style.animationDuration = Math.random() * 4 + 6 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

// плотность дождя
setInterval(createHeart, 300);

/* =========================
   ОТКРЫТИЕ ПИСЬМА
========================= */
function openLetter() {
  goTo(5);
  launchConfetti();
}

/* =========================
   ЛЕПЕСТКИ / CONFETTI
========================= */
function launchConfetti() {
  for (let i = 0; i < 50; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";

    petal.style.left = Math.random() * 100 + "vw";

    const size = Math.random() * 8 + 6;
    petal.style.width = size + "px";
    petal.style.height = size * 1.3 + "px";

    petal.style.background = [
      "rgba(255,150,170,0.8)",
      "rgba(255,180,190,0.8)",
      "rgba(255,200,210,0.8)",
    ][Math.floor(Math.random() * 3)];

    petal.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 6000);
  }
}
