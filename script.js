const confettiContainer = document.getElementById("confetti");
const sparklesContainer = document.getElementById("sparkles");
const celebrateBtn = document.getElementById("celebrateBtn");
const wishBtn = document.getElementById("wishBtn");
const tiltCards = document.querySelectorAll(".tilt-card");

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createSparkle(x = null, y = null) {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.textContent = ["✦", "✨", "💜", "⭐"][Math.floor(Math.random() * 4)];

  sparkle.style.left = (x ?? random(0, window.innerWidth)) + "px";
  sparkle.style.top = (y ?? random(100, window.innerHeight)) + "px";
  sparkle.style.fontSize = random(14, 28) + "px";
  sparkle.style.animationDuration = random(1.8, 3.2) + "s";

  sparklesContainer.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 3200);
}

function launchConfetti(count = 80) {
  const colors = [
    "#ffd166",
    "#ff8fd8",
    "#c084ff",
    "#ffffff",
    "#a78bfa",
    "#f9a8d4"
  ];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = random(0, window.innerWidth) + "px";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = random(8, 14) + "px";
    piece.style.height = random(12, 20) + "px";
    piece.style.animationDuration = random(3, 6) + "s";
    piece.style.animationDelay = random(0, 0.8) + "s";
    piece.style.transform = `rotate(${random(0, 360)}deg)`;

    confettiContainer.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 6500);
  }
}

function floatingWishBurst() {
  const wishes = [
    "Soliha 💜",
    "Baxt!",
    "Quvonch!",
    "6 yosh!",
    "Sehr!",
    "Kulgu!",
    "Orzu!",
    "Bayram!"
  ];

  for (let i = 0; i < 18; i++) {
    const el = document.createElement("div");
    el.className = "sparkle";
    el.textContent = wishes[Math.floor(Math.random() * wishes.length)];
    el.style.left = random(20, window.innerWidth - 100) + "px";
    el.style.top = random(window.innerHeight * 0.25, window.innerHeight * 0.85) + "px";
    el.style.fontSize = random(16, 24) + "px";
    el.style.color = ["#fff4b5", "#ffd5f4", "#e9d5ff", "#ffffff"][Math.floor(Math.random() * 4)];
    el.style.animationDuration = random(2.2, 4) + "s";

    sparklesContainer.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, 4200);
  }
}

function autoSparkles() {
  createSparkle();
}

celebrateBtn.addEventListener("click", () => {
  launchConfetti(140);

  for (let i = 0; i < 25; i++) {
    setTimeout(() => createSparkle(), i * 90);
  }

  document.body.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.01)" },
      { transform: "scale(1)" }
    ],
    {
      duration: 500,
      easing: "ease-out"
    }
  );
});

wishBtn.addEventListener("click", () => {
  floatingWishBurst();
  launchConfetti(50);
});

document.addEventListener("click", (e) => {
  for (let i = 0; i < 6; i++) {
    setTimeout(() => createSparkle(e.clientX + random(-30, 30), e.clientY + random(-30, 30)), i * 60);
  }
});

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 14;
    const rotateX = ((y / rect.height) - 0.5) * -14;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
  });
});

setInterval(autoSparkles, 700);

window.addEventListener("load", () => {
  launchConfetti(100);
  for (let i = 0; i < 20; i++) {
    setTimeout(() => createSparkle(), i * 120);
  }
});