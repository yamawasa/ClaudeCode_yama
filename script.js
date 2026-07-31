const cells = document.querySelectorAll('.cell');
let board = Array(9).fill('');
let currentPlayer = '○';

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
  if (board.every(cell => cell !== '')) {
    return 'draw';
  }
  return null;
}

function handleClick(event) {
  const index = event.target.dataset.index;
  if (board[index] !== '') return;

  board[index] = currentPlayer;
  event.target.textContent = currentPlayer;

  const winner = checkWinner();
  if (winner) {
    return;
  }

  currentPlayer = currentPlayer === '○' ? '×' : '○';
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
