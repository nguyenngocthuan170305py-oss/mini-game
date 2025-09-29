let board = [];
let size = 12;
let currentPlayer = "X";
let gameOver = false;
let mode = "2player";
let winCells = [];

function newGame(){
  size = parseInt(document.getElementById("sizeInput").value) || 12;
  mode = document.getElementById("modeSelect").value;
  currentPlayer = "X";
  gameOver = false;
  winCells = [];
  board = Array.from({length: size}, () => Array(size).fill(""));
  renderBoard();
  document.getElementById("status").innerText = "Người chơi X bắt đầu!";
}

function resetGame(){
  if(board.length > 0){
    for(let i=0;i<size;i++){
      for(let j=0;j<size;j++){
        board[i][j] = "";
      }
    }
    currentPlayer = "X";
    gameOver = false;
    winCells = [];
    renderBoard();
    document.getElementById("status").innerText = "Đã reset ván. Người chơi X bắt đầu!";
  }
}

function renderBoard(){
  const boardEl = document.getElementById("board");
  boardEl.innerHTML = "";
  const cellSize = Math.max(28, Math.min(56, Math.floor(640 / size)));
  boardEl.style.gridTemplateColumns = `repeat(${size}, ${cellSize}px)`;
  boardEl.style.setProperty('--cell-size', cellSize + 'px');

  for(let i=0;i<size;i++){
    for(let j=0;j<size;j++){
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.row = i;
      cell.dataset.col = j;
      cell.onclick = () => handleMove(i,j);
      cell.innerText = board[i][j];
      if(board[i][j] !== "") cell.classList.add("taken");
      boardEl.appendChild(cell);
    }
  }
}

function handleMove(i,j){
  if(gameOver || board[i][j] !== "") return;
  board[i][j] = currentPlayer;
  renderBoard();

  if(checkWin(i,j)){
    document.getElementById("status").innerText = `Người chơi ${currentPlayer} thắng!`;
    highlightWin();
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  document.getElementById("status").innerText = `Lượt của ${currentPlayer}`;

  if(mode === "bot" && currentPlayer === "O" && !gameOver){
    setTimeout(botMove, 400);
  }
}

function botMove(){
  let empty = [];
  for(let i=0;i<size;i++){
    for(let j=0;j<size;j++){
      if(board[i][j] === "") empty.push([i,j]);
    }
  }
  if(empty.length === 0) return;
  const [i,j] = empty[Math.floor(Math.random()*empty.length)];
  handleMove(i,j);
}

function checkWin(r,c){
  const player = board[r][c];
  const directions = [[1,0],[0,1],[1,1],[1,-1]]; 
  for(let [dx,dy] of directions){
    let count = 1;
    let cells = [[r,c]];
    for(let dir of [-1,1]){
      let x=r, y=c;
      while(true){
        x += dx*dir; y += dy*dir;
        if(x<0||y<0||x>=size||y>=size||board[x][y]!==player) break;
        count++; cells.push([x,y]);
        if(count>=4){
          winCells = cells;
          return true;
        }
      }
    }
  }
  return false;
}

function highlightWin(){
  const boardEl = document.getElementById("board").children;
  for(let [x,y] of winCells){
    const index = x*size+y;
    boardEl[index].classList.add("winner");
  }
}
