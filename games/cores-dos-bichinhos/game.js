const animalGrid = document.querySelector(".animals");
const pageNumber = document.querySelector(".page-number");
const announcement = document.querySelector(".color-announcement");
const pages = [
  [["gato", "Gato", 2], ["cachorro", "Cachorro", 1], ["coelho", "Coelho", 3], ["passarinho", "Passarinho", 0]],
  [["tartaruga", "Tartaruga", 3], ["caracol", "Caracol", 5], ["peixe", "Peixe", 2], ["joaninha", "Joaninha", 0]],
  [["minhoca", "Minhoca", 7], ["ratinho", "Ratinho", 5], ["esquilo", "Esquilo", 6], ["porquinho", "Porquinho", 0]],
];
const themes = [
  ["Rosa chá", "#f8bbd0", "#eb9eb9", "#c47491", "#fef2f6"],
  ["Amarelo", "#ffe0a3", "#f3c97b", "#c69445", "#fff8eb"],
  ["Azul céu", "#cdebfa", "#a7d7f0", "#6ca1bf", "#f0f9fe"],
  ["Verde", "#cde39e", "#b3cc7d", "#7d9748", "#f5faeb"],
  ["Creme", "#fff6bd", "#f0e18d", "#c2ab4d", "#fffdf0"],
  ["Lilás", "#e3c8ec", "#cda8da", "#9b74ab", "#f8f1fb"],
  ["Pêssego", "#ffd0bc", "#f2b296", "#c48066", "#fff3ee"],
  ["Menta", "#bde6dc", "#98d3c5", "#61a192", "#eefaf7"],
];
let page = 0;

function makeAnimal([key, name, colorIndex]) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "animal";
  button.innerHTML = `
    <span class="animal-picture">${animalIllustrations[key]}</span>
    <span class="animal-name">${name}</span>
    <span class="animal-color"></span>
  `;
  const picture = button.querySelector(".animal-picture");
  const colorLabel = button.querySelector(".animal-color");

  function applyTheme() {
    const [color, fill, shade, stroke, background] = themes[colorIndex];
    button.style.cssText = `--animal-fill:${fill}; --animal-shade:${shade}; --animal-stroke:${stroke}; --animal-bg:${background}`;
    colorLabel.textContent = color;
    button.setAttribute("aria-label", `${name}, cor ${color}. Toque para mudar a cor.`);
  }

  let wiggleTimer;
  onPress(button, () => {
    colorIndex = (colorIndex + 1) % themes.length;
    applyTheme();
    playChime(colorIndex);
    announcement.textContent = `${name} mudou para ${themes[colorIndex][0]}.`;
    clearTimeout(wiggleTimer);
    picture.classList.remove("wiggle");
    void picture.offsetWidth;
    picture.classList.add("wiggle");
    wiggleTimer = setTimeout(() => picture.classList.remove("wiggle"), 650);
  });
  applyTheme();
  return button;
}

function showPage() {
  animalGrid.replaceChildren(...pages[page].map(makeAnimal));
  pageNumber.setAttribute("aria-label", `Página ${page + 1} de ${pages.length}`);
  pageNumber.replaceChildren(...pages.map((_, index) => {
    const dot = document.createElement("span");
    dot.setAttribute("aria-hidden", "true");
    dot.toggleAttribute("data-current", index === page);
    return dot;
  }));
}

function changePage(step) {
  page = (page + step + pages.length) % pages.length;
  playSound("pop");
  showPage();
  announcement.textContent = `Página ${page + 1} de ${pages.length}.`;
}

onPress(document.querySelector(".previous"), () => changePage(-1));
onPress(document.querySelector(".next"), () => changePage(1));
showPage();
