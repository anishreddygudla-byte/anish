const words = [
  { word: "javascript", hint: "Browser scripting" },
  { word: "hangman", hint: "Classic word game" },
  { word: "puzzle", hint: "A tricky problem" },
  { word: "canvas", hint: "HTML drawing area" },
  { word: "keyboard", hint: "Input device" },
  { word: "browser", hint: "Where this runs" },
  { word: "variable", hint: "Stores a value" },
  { word: "function", hint: "Reusable block of code" },
  { word: "hang", hint: "What you must avoid" },
  { word: "debug", hint: "Find and fix issues" }
];

const maxWrong = 6;
const parts = ["head", "body", "leftArm", "rightArm", "leftLeg", "rightLeg"];

const wordEl = document.getElementById("word");
const hintEl = document.getElementById("hint");
const mistakesEl = document.getElementById("mistakes");
const messageEl = document.getElementById("message");
const keysEl = document.getElementById("keys");
const newGameBtn = document.getElementById("newGame");

let current = null;
let guessed = new Set();
let wrong = 0;
let gameOver = false;

function pickWord() {
  const pick = words[Math.floor(Math.random() * words.length)];
  current = pick;
}

function renderWord() {
  wordEl.innerHTML = "";
  const letters = current.word.split("");
  letters.forEach((letter) => {
    const span = document.createElement("span");
    span.textContent = guessed.has(letter) || gameOver ? letter.toUpperCase() : "";
    wordEl.appendChild(span);
  });
}

function updateHangman() {
  parts.forEach((part, index) => {
    const el = document.querySelector(`[data-part="${part}"]`);
    if (!el) return;
    el.classList.toggle("visible", index < wrong);
  });
}

function updateMistakes() {
  mistakesEl.textContent = `${wrong} / ${maxWrong}`;
}

function checkWin() {
  const letters = current.word.split("");
  return letters.every((letter) => guessed.has(letter));
}

function setMessage(text, tone = "") {
  messageEl.textContent = text;
  messageEl.style.color = tone === "danger" ? "#b94833" : "#3f6b64";
}

function endGame(won) {
  gameOver = true;
  setMessage(won ? "You won!" : `You lost. The word was ${current.word.toUpperCase()}.`, won ? "" : "danger");
  renderWord();
  disableKeyboard(true);
}

function handleGuess(letter) {
  if (gameOver || guessed.has(letter)) return;
  guessed.add(letter);

  if (current.word.includes(letter)) {
    renderWord();
    if (checkWin()) endGame(true);
  } else {
    wrong += 1;
    updateMistakes();
    updateHangman();
    if (wrong >= maxWrong) endGame(false);
  }

  const btn = document.querySelector(`[data-letter="${letter}"]`);
  if (btn) btn.disabled = true;
}

function buildKeyboard() {
  keysEl.innerHTML = "";
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  alphabet.split("").forEach((letter) => {
    const btn = document.createElement("button");
    btn.textContent = letter.toUpperCase();
    btn.dataset.letter = letter;
    btn.addEventListener("click", () => handleGuess(letter));
    keysEl.appendChild(btn);
  });
}

function disableKeyboard(state) {
  keysEl.querySelectorAll("button").forEach((btn) => {
    btn.disabled = state;
  });
}

function resetGame() {
  pickWord();
  guessed = new Set();
  wrong = 0;
  gameOver = false;
  hintEl.textContent = `Hint: ${current.hint}`;
  updateMistakes();
  updateHangman();
  buildKeyboard();
  renderWord();
  setMessage("Make your first guess.");
}

document.addEventListener("keydown", (event) => {
  if (gameOver) return;
  const letter = event.key.toLowerCase();
  if (letter.length === 1 && letter >= "a" && letter <= "z") {
    handleGuess(letter);
  }
});

newGameBtn.addEventListener("click", resetGame);

resetGame();
