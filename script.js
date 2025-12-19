let level = 1;
let score = 0;
let first = null;
let second = null;
let lock = false;

function getGrid(level) {
  if (level === 1) return { cols: 2, rows: 2 };
  if (level === 2) return { cols: 3, rows: 2 };
  if (level === 3) return { cols: 4, rows: 2 };
  if (level === 4) return { cols: 5, rows: 2 };
  if (level >= 5) return { cols: 5, rows: level - 2 };
}

function createGame() {
  first = second = null;
  lock = false;

  document.getElementById("level").innerText = level;
  document.getElementById("score").innerText = score;

  const board = document.getElementById("gameBoard");
  board.innerHTML = "";

  const { cols, rows } = getGrid(level);

  // 🔥 Screen fit check
  if (rows * 90 > window.innerHeight - 150) {
    level = 1;
    createGame();
    return;
  }

  board.style.gridTemplateColumns = `repeat(${cols}, auto)`;

  let total = cols * rows; // ❌ NO CUTTING NOW

  // 🔥 Always even number ensure
  if (total % 2 !== 0) total -= cols;

  let values = [];
  for (let i = 1; i <= total / 2; i++) {
    values.push(i, i);
  }

  values.sort(() => Math.random() - 0.5);

  values.forEach(v => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.value = v;
    card.innerText = "?";
    card.onclick = () => flip(card);
    board.appendChild(card);
  });
}

function flip(card) {
  if (lock || card === first || card.classList.contains("matched")) return;

  card.classList.add("flipped");
  card.innerText = card.dataset.value;

  if (!first) {
    first = card;
    return;
  }

  second = card;
  lock = true;

  if (first.dataset.value === second.dataset.value) {
    first.classList.add("matched");
    second.classList.add("matched");
    score += 10;
    reset();
    checkWin();
  } else {
    setTimeout(() => {
      first.classList.remove("flipped");
      second.classList.remove("flipped");
      first.innerText = "?";
      second.innerText = "?";
      reset();
    }, 600);
  }
}

function reset() {
  first = second = null;
  lock = false;
}

function checkWin() {
  const cards = document.querySelectorAll(".card");
  if ([...cards].every(c => c.classList.contains("matched"))) {
    setTimeout(() => {
      level++;
      createGame();
    }, 700);
  }
}

createGame();

startGame();

