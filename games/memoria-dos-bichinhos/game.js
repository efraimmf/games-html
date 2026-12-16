const grid = document.querySelector(".cards");
const message = document.querySelector(".memory-status");
const stage = document.querySelector(".memory");
const progress = stage.querySelector(".memory-progress");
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
let initialDeck = true;

function makeDeck() {
  if (initialDeck) {
    initialDeck = false;
    return [animals[0], animals[1], animals[1], animals[0]];
  }
  const group = animals.slice(0, pairCounts[levelIndex]);
  return shuffle([...group, ...group]);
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

function drawProgress(finished = false) {
  progress.replaceChildren(...pairCounts.map((_, index) => {
    const dot = document.createElement("span");
    dot.toggleAttribute("data-current", index === levelIndex);
    dot.toggleAttribute("data-complete", finished || index < levelIndex);
    return dot;
  }));
}

function drawLevel(focusCard = false) {
  delete stage.dataset.finished;
  drawProgress();
  cards = makeDeck().map(makeCard);
  grid.dataset.count = cards.length;
  grid.replaceChildren(...cards.map((card) => card.button));
  message.textContent = `Nível ${levelIndex + 1} de ${pairCounts.length}`;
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
    stage.dataset.finished = "";
    drawProgress(true);
    restartButton.hidden = false;
    if (grid.contains(document.activeElement)) restartButton.focus({ preventScroll: true });
    return;
  }

  message.textContent = "Muito bem! Vamos para o próximo nível.";
  setTimeout(() => {
    for (const card of cards) flip(card, false);
    setTimeout(() => {
      levelIndex++;
      drawLevel(grid.contains(document.activeElement));
    }, 600);
  }, 1150);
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
    card.button.dataset.matched = "";
    previousCard.button.dataset.matched = "";
    if (matchedPairs === pairCounts[levelIndex]) finishLevel();
    else playChime(matchedPairs + 1);
    return;
  }

  locked = true;
  setTimeout(() => {
    playMismatch();
    flip(previousCard, false);
    flip(card, false);
    locked = false;
  }, 1150);
}

onPress(restartButton, (event) => {
  if (restartButton.hidden) return;
  const focusCard = event.type === "click";
  playChime(0);
  restartButton.hidden = true;
  message.textContent = "";
  for (const card of cards) flip(card, false);
  setTimeout(() => {
    levelIndex = 0;
    drawLevel(focusCard);
  }, 550);
});

drawLevel();
