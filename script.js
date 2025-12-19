let level = 1;
let score = 0;
let matchedPairs = 0;

let firstCard = null;
let secondCard = null;
let lock = false;

const board = document.getElementById("gameBoard");
const flipSound = document.getElementById("flipSound");
const themeBtn = document.getElementById("themeBtn");

const themes = ["light", "dark", "neon"];
let currentTheme = 0;

/* ===== THEME SWITCH ===== */
themeBtn.onclick = () => {
  currentTheme = (currentTheme + 1) % themes.length;
  document.body.className = themes[currentTheme];
};

/* ===== GAME ===== */
function startGame() {
  matchedPairs = 0;
  firstCard = secondCard = null;
  lock = false;

  document.getElementById("level").innerText = level;
  document.getElementById("score").innerText = score;

  createBoard();
}

function createBoard() {
  board.innerHTML = "";

  let columns = level + 1;  // paina cards
  board.style.gridTemplateColumns = `repeat(${columns}, auto)`;

  let totalCards = columns * 2;
  let values = [];

  for (let i = 1; i <= totalCards / 2; i++) {
    values.push(i, i);
  }

  values.sort(() => Math.random() - 0.5);

  values.forEach(val => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.value = val;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front"></div>
        <div class="card-back">${val}</div>
      </div>
    `;

    card.onclick = () => flipCard(card);
    board.appendChild(card);
  });
}

function flipCard(card) {
  if (lock || card === firstCard || card.classList.contains("flip")) return;

  flipSound.currentTime = 0;
  flipSound.play();
  card.classList.add("flip");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  lock = true;

  if (firstCard.dataset.value === secondCard.dataset.value) {
    matchedPairs++;
    score += 10;
    resetTurn();

    if (matchedPairs === (level + 1)) {
      setTimeout(() => {
        alert("🎉 Level Completed!");
        level++;
        startGame();
      }, 600);
    }
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flip");
      secondCard.classList.remove("flip");
      resetTurn();
    }, 700);
  }

  document.getElementById("score").innerText = score;
}

function resetTurn() {
  [firstCard, secondCard, lock] = [null, null, false];
}

startGame();
