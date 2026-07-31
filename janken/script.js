const HANDS = ['グー', 'チョキ', 'パー'];
const BEATS = { 'グー': 'チョキ', 'チョキ': 'パー', 'パー': 'グー' };

const handButtons = document.querySelectorAll('.hand');
const result = document.getElementById('result');
const resetButton = document.getElementById('reset');

function judge(player, computer) {
  if (player === computer) return 'draw';
  return BEATS[player] === computer ? 'win' : 'lose';
}

function play(player) {
  const computer = HANDS[Math.floor(Math.random() * HANDS.length)];
  const outcome = judge(player, computer);
  const outcomeText = { win: 'あなたの勝ち！', lose: 'あなたの負け...', draw: 'あいこ' }[outcome];

  result.textContent = `あなた: ${player}\nコンピュータ: ${computer}\n${outcomeText}`;
  handButtons.forEach(button => (button.disabled = true));
}

function resetGame() {
  result.textContent = '';
  handButtons.forEach(button => (button.disabled = false));
}

handButtons.forEach(button => {
  button.addEventListener('click', () => play(button.dataset.hand));
});
resetButton.addEventListener('click', resetGame);
