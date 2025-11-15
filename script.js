let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let turnText = document.querySelector("#turn-text");
let winnerBanner = document.getElementById("winner-banner");

let xScoreEl = document.querySelector("#x-score");
let oScoreEl = document.querySelector("#o-score");
let drawScoreEl = document.querySelector("#draw-score");
let oNameEl = document.querySelector("#o-name");
let xNameEl = document.querySelector("#x-name");

let vsComputer = false;
let turnO = true;
let count = 0;
let scores = { X: 0, O: 0, Draw: 0 };
let playerOName = "Player O";
let playerXName = "Player X";

const winPatterns = [
  [0,1,2],[0,3,6],[0,4,8],[1,4,7],
  [2,5,8],[2,4,6],[3,4,5],[6,7,8]
];

// Set Names
document.getElementById("set-names").addEventListener("click", () => {
  let oInput = document.getElementById("player-o").value.trim();
  let xInput = document.getElementById("player-x").value.trim();
  if(oInput) playerOName = oInput;
  if(xInput) playerXName = xInput;
  oNameEl.innerText = playerOName;
  xNameEl.innerText = playerXName;
  turnText.innerText = `${playerOName} starts!`;
});

// Mode selection
document.getElementById("friend-mode").addEventListener("click", () => { vsComputer = false; resetGame(); });
document.getElementById("computer-mode").addEventListener("click", () => { vsComputer = true; resetGame(); });

// Reset game
const resetGame = () => {
  turnO = true; count = 0;
  boxes.forEach(box => { box.disabled = false; box.innerText = ""; box.classList.remove("winner"); });
  winnerBanner.classList.add("hide");
  turnText.innerText = vsComputer ? `${playerOName}'s turn (vs Computer)` : `${playerOName}'s turn`;
};

// Game logic
boxes.forEach(box => {
  box.addEventListener("click", () => {
    if(turnO){ box.innerText = "O"; 
    box.style.color="#0984e3"; turnO=false; turnText.innerText=vsComputer?"Computer's turn":`${playerXName}'s turn;` }
    else { box.innerText = "X"; box.style.color="#ff2e63"; turnO=true; turnText.innerText=`${playerOName}'s turn; `}
    box.disabled = true;
    count++;
    let winner = checkWinner();
    if(count===9 && !winner) gameDraw();
    if(vsComputer && !turnO && !winner) setTimeout(computerMove,500);
  });
});

function computerMove(){
  let empty = [...boxes].filter(b=>!b.disabled);
  if(empty.length===0) return;
  let box = empty[Math.floor(Math.random()*empty.length)];
  box.innerText="X"; box.style.color="#ff2e63"; box.disabled=true;
  turnO=true; turnText.innerText=`${playerOName}'s turn`;
  count++;
  checkWinner();
}

// Winner display
const showWinner = (winner, pattern) => {
  let winnerName = winner==="O"?playerOName:playerXName;
  winnerBanner.innerText = `🎉 ${winnerName} Wins!`;
  winnerBanner.classList.remove("hide");
  pattern.forEach(idx=>boxes[idx].classList.add("winner"));
  scores[winner]++; updateScoreboard();
  setTimeout(()=>{ resetGame(); }, 5000);
};

// Draw
const gameDraw = () => {
  winnerBanner.innerText = "🤝 It's a Draw!";
  winnerBanner.classList.remove("hide");
  scores.Draw++; updateScoreboard();
  setTimeout(()=>{ resetGame(); }, 5000);
};

// Check winner
const checkWinner = () => {
  for(let pattern of winPatterns){
    let [a,b,c]=pattern;
    let pa=boxes[a].innerText, pb=boxes[b].innerText, pc=boxes[c].innerText;
    if(pa && pa===pb && pb===pc){ showWinner(pa,pattern); return true; }
  }
  return false;
};

// Update scoreboard
const updateScoreboard = () => {
  xScoreEl.innerText = scores.X;
  oScoreEl.innerText = scores.O;
  drawScoreEl.innerText = scores.Draw;
};

// Reset button
resetBtn.addEventListener("click", resetGame);