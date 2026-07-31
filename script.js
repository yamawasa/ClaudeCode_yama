const cells = document.querySelectorAll('.cell');
const message = document.getElementById('message');
const resetButton = document.getElementById('reset');
let board = Array(9).fill('');
let currentPlayer = '○';
let gameOver = false;

const MAX_STONES = 3;
let playerStones = { '○': [], '×': [] };

const WIN_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function checkWinner() {
  for (const [a, b, c] of WIN_PATTERNS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function placeStone(index) {
  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;

  const stones = playerStones[currentPlayer];
  stones.push(index);
  if (stones.length > MAX_STONES) {
    const removedIndex = stones.shift();
    board[removedIndex] = '';
    cells[removedIndex].textContent = '';
  }
}

function handleClick(event) {
  const index = event.target.dataset.index;
  if (gameOver || board[index] !== '') return;

  placeStone(index);

  const winner = checkWinner();
  if (winner) {
    message.textContent = `${winner} の勝ちです！`;
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === '○' ? '×' : '○';
}

function resetGame() {
  board = Array(9).fill('');
  currentPlayer = '○';
  gameOver = false;
  playerStones = { '○': [], '×': [] };
  message.textContent = '';
  cells.forEach(cell => (cell.textContent = ''));
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
resetButton.addEventListener('click', resetGame);
