const game = document.getElementById("game");
const basket = document.getElementById("basket");
const scoreDisplay = document.getElementById("score");
const topLine = document.getElementById("topLine");
const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");

let score = 0;
let gameStarted = false;
let heartSpawner;

// Rotating top messages
const topMessages = [
  "LOVEEEEE you sooshhiiiii",
  "marry me 💍 WHEN?? ",
  "You + Me = Forever 💕",
  "Love grabbing my jacket??❤️",
  "thanks for all the giftsssss",
  "PRETTY PRETTY SOOSHIIII"
];

let topIndex = 0;

setInterval(() => {
  topIndex = (topIndex + 1) % topMessages.length;
  topLine.innerText = topMessages[topIndex];
}, 3000);

// Start button
startBtn.addEventListener("click", () => {
  startScreen.style.display = "none";
  gameStarted = true;
  heartSpawner = setInterval(createHeart, 800);
});

// Keyboard control
document.addEventListener("keydown", moveBasket);

function moveBasket(e) {
  let left = basket.offsetLeft;

  if (e.key === "ArrowLeft" && left > 0) {
    basket.style.left = left - 25 + "px";
  }

  if (e.key === "ArrowRight" && left < game.offsetWidth - basket.offsetWidth) {
    basket.style.left = left + 25 + "px";
  }
}

// Mouse control
game.addEventListener("mousemove", (e) => {
  const gameRect = game.getBoundingClientRect();
  const mouseX = e.clientX - gameRect.left;

  let newLeft = mouseX - basket.offsetWidth / 2;

  if (newLeft < 0) newLeft = 0;
  if (newLeft > game.offsetWidth - basket.offsetWidth) {
    newLeft = game.offsetWidth - basket.offsetWidth;
  }

  basket.style.left = newLeft + "px";
});

// Touch control (mobile)
game.addEventListener("touchmove", (e) => {
  const gameRect = game.getBoundingClientRect();
  const touchX = e.touches[0].clientX - gameRect.left;

  let newLeft = touchX - basket.offsetWidth / 2;

  if (newLeft < 0) newLeft = 0;
  if (newLeft > game.offsetWidth - basket.offsetWidth) {
    newLeft = game.offsetWidth - basket.offsetWidth;
  }

  basket.style.left = newLeft + "px";
});

// Create falling hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * (game.offsetWidth - 40) + "px";
  heart.style.animationDuration = 3 + Math.random() * 2 + "s";

  game.appendChild(heart);

  heart.addEventListener("animationend", () => {
    heart.remove();
  });

  checkCollision(heart);
}

function checkCollision(heart) {
  const interval = setInterval(() => {
    if (!heart.parentElement) {
      clearInterval(interval);
      return;
    }

    const heartRect = heart.getBoundingClientRect();
    const basketRect = basket.getBoundingClientRect();

    if (
      heartRect.bottom >= basketRect.top &&
      heartRect.left < basketRect.right &&
      heartRect.right > basketRect.left
    ) {
      score++;
      scoreDisplay.innerText = "Hearts Stolen: " + score;

      heart.remove();
      clearInterval(interval);
    }
  }, 50);
}
