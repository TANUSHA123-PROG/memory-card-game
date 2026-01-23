let level = 1;
let score = 0;
let first = null;
let second = null;
let lock = false;

/* THEMES */
const themes = [
  { bg:"#f4f6fb", card:"#e0e7ff", text:"#000" },
  { bg:"#121212", card:"#333", text:"#fff" },
  { bg:"#fff0f5", card:"#ffd6e8", text:"#000" }
];
let themeIndex = 0;

document.getElementById("themeBtn").onclick = () => {
  themeIndex = (themeIndex + 1) % themes.length;
  const t = themes[themeIndex];
  document.documentElement.style.setProperty("--bg", t.bg);
  document.documentElement.style.setProperty("--card", t.card);
  document.documentElement.style.setProperty("--text", t.text);
};

/* ✅ EXACT LEVEL RULES */
function getGrid(level){
  if(level === 1) return {rows:2, cols:2};   // 4
  if(level === 2) return {rows:2, cols:3};   // 6
  if(level === 3) return {rows:2, cols:4};   // 8
  if(level === 4) return {rows:3, cols:4};   // 12
  if(level === 5) return {rows:4, cols:4};   // 16
  return {rows:5, cols:4};                   // 20 (6–20)
}

function createGame(){
  first = second = null;
  lock = false;

  document.getElementById("level").innerText = level;
  document.getElementById("score").innerText = score;

  const board = document.getElementById("gameBoard");
  board.innerHTML = "";

  const {rows, cols} = getGrid(level);
  board.style.gridTemplateColumns = `repeat(${cols}, auto)`;

  const total = rows * cols;

  let values = [];
  for(let i=1;i<=total/2;i++){
    values.push(i, i);
  }

  values.sort(() => Math.random() - 0.5);

  values.forEach(v=>{
    const card = document.createElement("div");
    card.className = "card";
    card.innerText = "?";
    card.dataset.value = v;
    card.onclick = () => flip(card);
    board.appendChild(card);
  });
}

function flip(card){
  if(lock || card === first || card.classList.contains("matched")) return;

  card.classList.add("flipped");
  card.innerText = card.dataset.value;

  if(!first){
    first = card;
    return;
  }

  second = card;
  lock = true;

  if(first.dataset.value === second.dataset.value){
    first.classList.add("matched");
    second.classList.add("matched");
    score += 10;
    reset();
    checkWin();
  }else{
    setTimeout(()=>{
      first.classList.remove("flipped");
      second.classList.remove("flipped");
      first.innerText = "?";
      second.innerText = "?";
      reset();
    },600);
  }
}

function reset(){
  first = second = null;
  lock = false;
}

function checkWin(){
  const cards = document.querySelectorAll(".card");
  if([...cards].every(c => c.classList.contains("matched"))){
    setTimeout(()=>{
      level++;
      if(level > 20){
        alert("🎉 Congratulations! Restarting game");
        level = 1;
        score = 0;
      }
      createGame();
    },500);
  }
}

createGame();
