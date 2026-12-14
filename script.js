const symbols = ['🍎', '🍌', '🍇', '🍓', '🍊', '🍒', '🥝', '🍉'];
let flippedCards = [];
let moves = 0;
let matches = 0;
let lockBoard = false;

const board = document.getElementById('board');
const movesEl = document.getElementById('moves');
const matchesEl = document.getElementById('matches');
const winMsg = document.getElementById('win-message');
const restartBtn = document.getElementById('restart-btn');

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}

function startGame() {
  board.innerHTML = '';
  winMsg.textContent = '';
  flippedCards = [];
  moves = 0;
  matches = 0;
  lockBoard = false;
  movesEl.textContent = moves;
  matchesEl.textContent = matches;

  const deck = shuffle(symbols.concat(symbols));

  deck.forEach(function (symbol) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.symbol = symbol;

    const front = document.createElement('div');
    front.className = 'card-face card-front';
    front.textContent = '?';

    const back = document.createElement('div');
    back.className = 'card-face card-back';
    back.textContent = symbol;

    card.appendChild(front);
    card.appendChild(back);

    card.addEventListener('click', function () {
      flipCard(card);
    });

    board.appendChild(card);
  });
}

function flipCard(card) {
  if (
    lockBoard ||
    card.classList.contains('flipped') ||
    card.classList.contains('matched')
  ) {
    return;
  }

  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    movesEl.textContent = moves;
    checkMatch();
  }
}

function checkMatch() {
  const card1 = flippedCards[0];
  const card2 = flippedCards[1];
  const isMatch = card1.dataset.symbol === card2.dataset.symbol;

  if (isMatch) {
    card1.classList.add('matched');
    card2.classList.add('matched');
    flippedCards = [];
    matches++;
    matchesEl.textContent = matches;

    if (matches === symbols.length) {
      winMsg.textContent = '🎉 Tabriklaymiz! ' + moves + " ta urinishda yutdingiz!";
    }
  } else {
    lockBoard = true;
    setTimeout(function () {
      card1.classList.remove('flipped'); 
      card2.classList.remove('flipped');
      flippedCards = [];
      lockBoard = false;
    }, 800);
  }
}

restartBtn.addEventListener('click', startGame);
startGame();
