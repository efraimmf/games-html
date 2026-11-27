const grid = document.querySelector(".cards");
const message = document.querySelector(".memory-status");
const restartButton = document.querySelector(".restart");
const pairCounts = [2, 2, 4, 4, 4, 4, 5, 5, 5, 6];
const animals = [
  { label: "Elefante", file: "elephant" },
  { label: "Leão", file: "lion" },
  { label: "Girafa", file: "giraffe" },
  { label: "Passarinho", file: "bird" },
  { label: "Coelho", file: "rabbit" },
  { label: "Raposa", file: "fox" },
];

let levelIndex = 0;
let cards = [];
let firstCard;
let matchedPairs = 0;
let locked = false;

function shuffledPairs(count) {
  const group = animals.slice(0, count);
  const deck = [...group, ...group];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function makeCard(animal) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card";
  button.setAttribute("aria-label", "Virar carta");
  button.innerHTML = `
    <span class="card-turn" aria-hidden="true">
      <span class="card-back"><span>✦</span></span>
      <span class="card-front"><img alt="" draggable="false"><span></span></span>
    </span>
  `;
  button.querySelector("img").src = `assets/${animal.file}.jpg`;
  button.querySelector(".card-front span").textContent = animal.label;
  const card = { animal, button, faceUp: false };
  onPress(button, () => turnCard(card));
  return card;
}

function flip(card, faceUp) {
  card.faceUp = faceUp;
  card.button.toggleAttribute("data-up", faceUp);
  card.button.setAttribute("aria-label", faceUp ? card.animal.label : "Virar carta");
}

function drawLevel(focusCard = false) {
  cards = shuffledPairs(pairCounts[levelIndex]).map(makeCard);
  grid.dataset.count = cards.length;
  grid.replaceChildren(...cards.map((card) => card.button));
  message.textContent = "";
  firstCard = undefined;
  matchedPairs = 0;
  locked = false;
  if (focusCard) cards[0].button.focus({ preventScroll: true });
}

function finishLevel() {
  locked = true;
  playSound("success");
  if (levelIndex === pairCounts.length - 1) {
    message.textContent = "Você encontrou todos os bichinhos!";
    restartButton.hidden = false;
    return;
  }

  message.textContent = "Muito bem! Vamos para o próximo nível.";
  setTimeout(() => {
    for (const card of cards) flip(card, false);
    setTimeout(() => {
      levelIndex++;
      drawLevel(grid.contains(document.activeElement));
    }, 600);
  }, 1100);
}

function turnCard(card) {
  if (locked || card.faceUp) return;
  playSound("pop");
  flip(card, true);
  if (!firstCard) {
    firstCard = card;
    return;
  }

  const previousCard = firstCard;
  firstCard = undefined;
  if (previousCard.animal === card.animal) {
    matchedPairs++;
    if (matchedPairs === pairCounts[levelIndex]) finishLevel();
    return;
  }

  locked = true;
  setTimeout(() => {
    flip(previousCard, false);
    flip(card, false);
    locked = false;
  }, 1200);
}

onPress(restartButton, (event) => {
  if (restartButton.hidden) return;
  const focusCard = event.type === "click";
  restartButton.hidden = true;
  message.textContent = "";
  for (const card of cards) flip(card, false);
  setTimeout(() => {
    levelIndex = 0;
    drawLevel(focusCard);
  }, 600);
});

drawLevel();
