const stage = document.querySelector(".numbers");
const currentNumber = stage.querySelector(".current-number");
const objects = stage.querySelector(".number-objects");
const picker = stage.querySelector(".number-picker");
const themes = [
  ["Um", "Sol brilhando", "#ffe0b2", "#9c622d", "#e2b274"],
  ["Dois", "Nuvens flutuando", "#e0f7ff", "#426f8e", "#98c7e0"],
  ["Três", "Flores desabrochando", "#f8bbd0", "#91516a", "#dc95ae"],
  ["Quatro", "Folhas na brisa", "#d4e6a5", "#5c7230", "#9eb368"],
  ["Cinco", "Estrelas cintilando", "#fff9c4", "#85692b", "#dfca78"],
  ["Seis", "Gotinhas de chuva", "#e0f7ff", "#426f8e", "#98c7e0"],
  ["Sete", "Passarinhos cantando", "#ffe0b2", "#9c622d", "#e2b274"],
  ["Oito", "Bolhas subindo", "#f8bbd0", "#91516a", "#dc95ae"],
  ["Nove", "Corações pulsando", "#f8bbd0", "#91516a", "#dc95ae"],
  ["Dez", "Maçãs no pomar", "#d4e6a5", "#5c7230", "#9eb368"],
];
let selected = 1;

const numberButtons = themes.map(([word, , background, accent, edge], index) => {
  const value = index + 1;
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = value;
  button.setAttribute("aria-label", `Número ${value}`);
  button.style.cssText = `--card:${background}; --ink:${accent}; --edge:${edge}`;
  onPress(button, () => showNumber(value, true));
  picker.append(button);
  return button;
});

function makeObject(index) {
  const object = document.createElement("button");
  object.type = "button";
  object.className = "number-object";
  object.style.setProperty("--delay", `${index * .045}s`);
  object.setAttribute("aria-label", `Contar ${index + 1}`);
  object.setAttribute("aria-pressed", "false");
  const image = new Image();
  image.src = `assets/quantidade-${selected}.svg`;
  image.alt = "";
  image.draggable = false;
  const count = document.createElement("span");
  count.textContent = index + 1;
  count.setAttribute("aria-hidden", "true");
  object.append(image, count);
  onPress(object, () => {
    playChime(index);
    object.setAttribute("aria-pressed", "true");
    image.classList.remove("counted");
    void image.offsetWidth;
    image.classList.add("counted");
  });
  return object;
}

function showNumber(value, withSound = false) {
  selected = value;
  const [word, objectLabel, background, accent, edge] = themes[value - 1];
  stage.style.cssText = `--card:${background}; --ink:${accent}; --edge:${edge}`;
  stage.dataset.number = value;
  currentNumber.innerHTML = `<strong>${value}</strong><span>${word}</span>`;
  currentNumber.setAttribute("aria-label", `Número ${value}, ${word}. Toque para ouvir e animar novamente.`);
  objects.setAttribute("aria-label", `${value} · ${objectLabel}`);
  objects.replaceChildren(...Array.from({ length: value }, (_, index) => makeObject(index)));
  numberButtons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === value - 1)));
  if (withSound) playNumberMelody(value);
}

onPress(currentNumber, () => showNumber(selected, true));
showNumber(1);
