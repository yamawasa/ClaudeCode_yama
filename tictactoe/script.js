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

function clearCell(index) {
  const cell = cells[index];
  cell.textContent = '';
  cell.classList.remove('stone-o', 'stone-x', 'age-0', 'age-1', 'age-2');
}

function updateStoneAges(player) {
  const stones = playerStones[player];
  const newestIndex = stones.length - 1;
  stones.forEach((cellIndex, i) => {
    const ageFromNewest = newestIndex - i;
    const cell = cells[cellIndex];
    cell.classList.remove('age-0', 'age-1', 'age-2');
    cell.classList.add(`age-${ageFromNewest}`);
  });
}

function placeStone(index) {
  board[index] = currentPlayer;
  const cell = cells[index];
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer === '○' ? 'stone-o' : 'stone-x');

  const stones = playerStones[currentPlayer];
  stones.push(index);
  if (stones.length > MAX_STONES) {
    const removedIndex = stones.shift();
    board[removedIndex] = '';
    clearCell(removedIndex);
  }

  updateStoneAges(currentPlayer);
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
  cells.forEach((_, index) => clearCell(index));
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
resetButton.addEventListener('click', resetGame);
