const stage = document.querySelector(".vowels");
const currentVowel = stage.querySelector(".current-vowel");
const figure = stage.querySelector(".word-figure");
const illustration = figure.querySelector("img");
const wordLabel = stage.querySelector(".vowel-word");
const nextWords = stage.querySelector(".next-words");
const picker = stage.querySelector(".vowel-picker");
const palettes = {
  mint: ["#d4e6a5", "#edf5d8", "#5c7230", "#9eb368"],
  cream: ["#fff9c4", "#fffde6", "#85692b", "#dfca78"],
  sky: ["#e0f7ff", "#f0fbff", "#426f8e", "#98c7e0"],
  peach: ["#ffe0b2", "#fff2de", "#9c622d", "#e2b274"],
  rose: ["#f8bbd0", "#fde6ee", "#91516a", "#dc95ae"],
};
const vowels = [
  { letter: "A", note: 0, words: [["Árvore", "arvore", "mint"], ["Abelha", "abelha", "cream"],
    ["Avião", "aviao", "sky"], ["Abacaxi", "abacaxi", "peach"], ["Arco-íris", "arco-iris", "rose"]] },
  { letter: "E", note: 2, words: [["Estrela", "estrela", "cream"], ["Elefante", "elefante", "sky"],
    ["Esquilo", "esquilo", "peach"], ["Espelho", "espelho", "rose"], ["Escova", "escova", "mint"]] },
  { letter: "I", note: 4, words: [["Iglu", "iglu", "sky"], ["Ilha", "ilha", "mint"],
    ["Ioiô", "ioio", "rose"], ["Igreja", "igreja", "cream"], ["Ímã", "ima", "peach"]] },
  { letter: "O", note: 5, words: [["Ovo", "ovo", "peach"], ["Ovelha", "ovelha", "rose"],
    ["Óculos", "oculos", "mint"], ["Onda", "onda", "sky"], ["Osso", "osso", "cream"]] },
  { letter: "U", note: 6, words: [["Urso", "urso", "rose"], ["Uva", "uva", "peach"],
    ["Unicórnio", "unicornio", "cream"], ["Ukulele", "ukulele", "mint"], ["Universo", "universo", "sky"]] },
];
let round = 0;
let selected = 0;
const visited = new Set([0]);

const vowelButtons = vowels.map(({ letter }, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = letter;
  onPress(button, () => selectVowel(index));
  picker.append(button);
  return button;
});

function animateFigure() {
  illustration.classList.remove("play-word");
  void illustration.offsetWidth;
  illustration.classList.add("play-word");
}

function showWord() {
  const { letter, words } = vowels[selected];
  const [word, id, palette] = words[round];
  const [background, soft, accent, edge] = palettes[palette];
  stage.style.cssText = `--paper:${background}; --soft:${soft}; --ink:${accent}; --edge:${edge}`;
  stage.dataset.vowel = letter;
  currentVowel.textContent = letter;
  currentVowel.setAttribute("aria-label", `Vogal ${letter} de ${word}. Toque para ouvir novamente.`);
  figure.setAttribute("aria-label", `${word}. Toque na figura para animar e ouvir o som suave.`);
  illustration.src = `assets/${id}.svg`;
  const initial = document.createElement("strong");
  initial.textContent = word[0];
  wordLabel.replaceChildren(initial, word.slice(1));
  vowelButtons.forEach((button, index) => {
    const vowel = vowels[index];
    const [label, , theme] = vowel.words[round];
    const [background, , accent, edge] = palettes[theme];
    button.setAttribute("aria-label", `Letra ${vowel.letter}, ${label}`);
    button.setAttribute("aria-pressed", String(index === selected));
    button.toggleAttribute("data-visited", visited.has(index));
    button.style.cssText = `--paper:${background}; --ink:${accent}; --edge:${edge}`;
  });
  nextWords.hidden = visited.size !== vowels.length;
  animateFigure();
}

function repeatWord() {
  playChime(vowels[selected].note);
  animateFigure();
}

function selectVowel(index) {
  selected = index;
  visited.add(index);
  playChime(vowels[selected].note);
  showWord();
}

onPress(currentVowel, repeatWord);
onPress(figure, repeatWord);
onPress(nextWords, (event) => {
  playSound("success");
  round = (round + 1) % vowels[0].words.length;
  selected = 0;
  visited.clear();
  visited.add(0);
  showWord();
  if (event.type === "click") vowelButtons[0].focus();
});
showWord();
