const garden = document.querySelector(".garden");
const plantingArea = garden.querySelector(".plant-area");
const butterflies = [...garden.querySelectorAll(".butterfly")];
const flowerPalettes = [
  ["#f8bbd0", "#fde4ed", "#d48ba5", "#fff5b8"],
  ["#ffe0b2", "#fff2db", "#d8a35c", "#fff9c4"],
  ["#fff6bd", "#fffce3", "#d8c063", "#f0b974"],
  ["#cfeafa", "#ebf7fe", "#88b9d4", "#fff5b8"],
  ["#e5d2ed", "#f5ecf9", "#b796c7", "#fff6bd"],
  ["#ffd2c2", "#ffece5", "#d69882", "#fff9c4"],
];
const varieties = ["daisy", "tulip", "blossom", "sunflower", "cosmos"];
const waypoints = [
  [[22, 26], [74, 32]], [[44, 20], [54, 24]], [[32, 34], [68, 38]], [[18, 28], [80, 28]],
];
const pollenOffsets = [[-26, -32], [24, -36], [-8, -46], [32, -16], [-32, -14]];
const flowers = [];
let nextFlower = 1;
let skyTaps = 0;
let waypoint = 0;
let butterflyTimer;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function moveButterflies(spots) {
  butterflies.forEach((butterfly, index) => {
    butterfly.style.left = `${spots[index][0]}%`;
    butterfly.style.top = `${spots[index][1]}%`;
  });
}

function wander() {
  waypoint = (waypoint + 1) % waypoints.length;
  moveButterflies(waypoints[waypoint]);
}

butterflies.forEach((butterfly) => { butterfly.innerHTML = gardenIllustrations.butterfly; });
moveButterflies(waypoints[0]);
setInterval(() => {
  if (!butterflyTimer) wander();
}, 5800);

function scatterPollen(x, y, color) {
  pollenOffsets.forEach(([dx, dy], index) => {
    const mote = document.createElement("span");
    mote.className = "pollen";
    mote.setAttribute("aria-hidden", "true");
    mote.style.cssText = `left:${x}%; top:${y}%; --pollen:${color}; --dx:${dx}px; --dy:${dy}px; --delay:${index * .025}s`;
    garden.append(mote);
    setTimeout(() => mote.remove(), 950);
  });
}

function plantFlower(x, y, variety, palette, size, stem, initial = false) {
  const flower = document.createElement("button");
  const id = nextFlower++;
  const [petal, light, stroke, center] = palette;
  let pulse = 0;
  flower.type = "button";
  flower.className = "flower";
  flower.setAttribute("aria-label", "Flor do jardim. Toque para vê-la brilhar.");
  flower.style.cssText = `left:${x}%; top:${y}%; --size:${size}px; --stem:${stem}px; --petal:${petal}; --petal-light:${light}; --petal-stroke:${stroke}; --flower-center:${center}; --sway:${5.8 + Math.random() * 2.2}s`;
  flower.innerHTML = `<span class="flower-stem" aria-hidden="true"></span><span class="flower-head">${gardenIllustrations[variety]}</span>`;
  if (!initial) flower.classList.add("bloom");
  const head = flower.querySelector(".flower-head");
  onPress(flower, () => {
    playChime(id + ++pulse);
    scatterPollen(x, y, petal);
    head.classList.remove("wake");
    void head.offsetWidth;
    head.classList.add("wake");
  });
  garden.append(flower);
  flowers.push(flower);
  if (flowers.length > 24) flowers.shift().remove();
  return id;
}

function handleTap(x, y) {
  if (y < 56) {
    playChime(4 + ++skyTaps % 4);
    scatterPollen(x, y, "#fff9c4");
    garden.dataset.excited = "";
    moveButterflies([
      [clamp(x - 6, 10, 86), clamp(y - 3, 12, 48)],
      [clamp(x + 7, 14, 90), clamp(y + 4, 14, 50)],
    ]);
    clearTimeout(butterflyTimer);
    butterflyTimer = setTimeout(() => {
      butterflyTimer = undefined;
      delete garden.dataset.excited;
      wander();
    }, 2800);
    return;
  }

  const palette = flowerPalettes[Math.floor(Math.random() * flowerPalettes.length)];
  const variety = varieties[Math.floor(Math.random() * varieties.length)];
  const id = plantFlower(x, y, variety, palette, 62 + Math.random() * 28, 38 + Math.random() * 22);
  playChime(id);
  scatterPollen(x, y, palette[0]);
}

onPress(plantingArea, (event) => {
  if (event.type === "click") {
    handleTap(50, 72);
    return;
  }
  const bounds = plantingArea.getBoundingClientRect();
  const x = clamp((event.clientX - bounds.left) / bounds.width * 100, 7, 93);
  const y = clamp((event.clientY - bounds.top) / bounds.height * 100, 12, 89);
  handleTap(x, y);
});

plantFlower(22, 74, "blossom", flowerPalettes[0], 76, 46, true);
plantFlower(76, 72, "daisy", flowerPalettes[2], 80, 50, true);
plantFlower(62, 82, "tulip", flowerPalettes[1], 68, 40, true);
