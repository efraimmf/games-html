const animalGrid = document.querySelector(".animals");
const pageNumber = document.querySelector(".page-number");
const colorAnnouncement = document.querySelector(".color-announcement");
const colors = [
  ["Rosa chá", "var(--zen-pink)"],
  ["Amarelo pêssego", "var(--zen-yellow)"],
  ["Azul céu", "var(--zen-blue)"],
  ["Verde musgo", "var(--zen-green)"],
  ["Creme", "var(--zen-cream)"],
  ["Lilás", "#e1bee7"],
  ["Pêssego", "#ffccbc"],
  ["Menta", "#b2dfdb"],
];
const pages = [
  [["gato", "Gato", 2], ["cachorro", "Cachorro", 1], ["coelho", "Coelho", 3], ["passarinho", "Passarinho", 0]],
  [["tartaruga", "Tartaruga", 0], ["caracol", "Caracol", 1], ["peixe", "Peixe", 3], ["joaninha", "Joaninha", 2]],
  [["minhoca", "Minhoca", 1], ["ratinho", "Ratinho", 3], ["esquilo", "Esquilo", 0], ["porquinho", "Porquinho", 2]],
];

let page = 0;
let activeAnimal;
let highlightTimer;

function clearHighlight() {
  clearTimeout(highlightTimer);
  if (activeAnimal) delete activeAnimal.dataset.active;
  activeAnimal = undefined;
}

function makeAnimal([name, label, initialColor]) {
  let colorIndex = initialColor;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "animal";
  button.innerHTML = `
    <svg class="animal-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${animalPaths[name]}</svg>
    <span class="animal-name"></span><span class="animal-color"></span>
  `;
  const icon = button.querySelector(".animal-icon");
  const colorLabel = button.querySelector(".animal-color");
  button.querySelector(".animal-name").textContent = label;

  function showColor() {
    const [colorName, value] = colors[colorIndex];
    icon.style.color = value;
    colorLabel.textContent = colorName;
    button.setAttribute("aria-label", `${label}, cor ${colorName}. Toque para mudar a cor`);
  }

  onPress(button, () => {
    playSound("pop");
    colorIndex = (colorIndex + 1) % colors.length;
    showColor();
    colorAnnouncement.textContent = `${label}, ${colorLabel.textContent}`;
    clearHighlight();
    button.dataset.active = "";
    activeAnimal = button;
    highlightTimer = setTimeout(clearHighlight, 1500);
  });

  showColor();
  return button;
}

function drawPage() {
  clearHighlight();
  colorAnnouncement.textContent = "";
  pageNumber.textContent = `${page + 1} de ${pages.length}`;
  animalGrid.replaceChildren(...pages[page].map(makeAnimal));
}

function goToPage(direction) {
  page = (page + direction + pages.length) % pages.length;
  drawPage();
}

onPress(document.querySelector(".previous"), () => goToPage(-1));
onPress(document.querySelector(".next"), () => goToPage(1));
drawPage();
