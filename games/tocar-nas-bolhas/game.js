const stage = document.querySelector(".bubbles");
const status = stage.querySelector("[role=status]");
const palettes = [
  ["#f8bbd08f", "#f8bbd0e6", "#f8bbd0"],
  ["#cdebfa9e", "#addbf5f2", "#bfe5f8"],
  ["#ffe0b294", "#ffd699e6", "#ffe0b2"],
  ["#e1ccf08a", "#d5baebe6", "#e1ccf0"],
  ["#d0eede94", "#b2e0c8e6", "#c4ead6"],
];
const bubbles = new Map();
let popped = 0;
let refillTimer;

function progression() {
  if (popped < 4) return { limit: 4, delay: 1650 };
  if (popped < 10) return { limit: 6, delay: 1450 };
  if (popped < 18) return { limit: 8, delay: 1250 };
  return { limit: 9, delay: 1100 };
}

function spawnBubble() {
  if (bubbles.size >= progression().limit) return;
  const { clientWidth: width, clientHeight: height } = stage;
  if (!width || !height) return;
  const size = Math.min(76 + Math.random() * 36, width, height);
  const margin = Math.min(width < 600 ? 16 : 42, (width - size) / 2, (height - size) / 2);
  let position;
  let bestDistance = -1;
  for (let attempt = 0; attempt < 6; attempt++) {
    const x = margin + Math.random() * (width - size - 2 * margin);
    const y = margin + Math.random() * (height - size - 2 * margin);
    const distance = [...bubbles.values()].reduce((closest, other) =>
      Math.min(closest, Math.hypot(x + size / 2 - other.x - other.size / 2,
        y + size / 2 - other.y - other.size / 2)), Infinity);
    if (distance > bestDistance) {
      position = { x, y, size };
      bestDistance = distance;
    }
    if (distance >= size * 1.15) break;
  }

  const [tint, rim, particle] = palettes[Math.floor(Math.random() * palettes.length)];
  const bubble = document.createElement("button");
  bubble.type = "button";
  bubble.className = "bubble";
  bubble.setAttribute("aria-label", "Bolha de sabão. Toque para estourar.");
  bubble.style.cssText = `--x:${position.x}px; --y:${position.y}px; --size:${size}px; --tint:${tint}; --rim:${rim}`;
  bubbles.set(bubble, position);
  onPress(bubble, () => popBubble(bubble, particle));
  stage.append(bubble);
}

function effect(className, x, y, color) {
  const element = document.createElement("span");
  element.className = className;
  element.setAttribute("aria-hidden", "true");
  element.style.cssText = `left:${x}px; top:${y}px; --color:${color}`;
  stage.append(element);
  setTimeout(() => element.remove(), 950);
  return element;
}

function popBubble(bubble, color) {
  if (!bubbles.delete(bubble)) return;
  const restoreFocus = document.activeElement === bubble;
  const rect = bubble.getBoundingClientRect();
  const field = stage.getBoundingClientRect();
  const x = rect.left - field.left - stage.clientLeft + rect.width / 2;
  const y = rect.top - field.top - stage.clientTop + rect.height / 2;
  const ring = effect("pop-ring", x, y, color);
  ring.style.setProperty("--size", `${rect.width}px`);

  for (let index = 0; index < 8; index++) {
    const angle = (index + Math.random() * .45) * Math.PI / 4;
    const distance = 25 + Math.random() * 45;
    const particle = effect("particle", x, y, color);
    particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
  }

  playSound("pop");
  status.textContent = `Bolhas estouradas: ${++popped}`;
  bubble.disabled = true;
  bubble.dataset.leaving = "";
  setTimeout(() => bubble.remove(), 550);
  if (restoreFocus) {
    const next = bubbles.keys().next().value;
    (next || stage).focus({ preventScroll: true });
  }
  if (bubbles.size === 0) {
    clearTimeout(refillTimer);
    refillTimer = setTimeout(() => {
      if (bubbles.size === 0) spawnBubble();
    }, 320);
  }
}

function tick() {
  spawnBubble();
  setTimeout(tick, progression().delay);
}

setTimeout(tick, 650);
