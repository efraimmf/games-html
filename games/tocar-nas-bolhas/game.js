const stage = document.querySelector(".bubbles");
const status = stage.querySelector("[role=status]");
const colors = ["var(--zen-blue)", "var(--zen-pink)", "var(--zen-yellow)", "var(--zen-cream)"];
const bubbles = [];
let spawnInterval = 2000;
let spawnTimer;
let popped = 0;

function scheduleBubble() {
  clearTimeout(spawnTimer);
  const delay = spawnInterval * (0.6 + Math.random() * 0.8);
  spawnTimer = setTimeout(() => {
    spawnBubble();
    if (Math.random() > 0.8) setTimeout(spawnBubble, 250);
    scheduleBubble();
  }, delay);
}

function spawnBubble() {
  const { clientWidth: width, clientHeight: height } = stage;
  const size = Math.min(80 + Math.random() * 50, width, height);
  const margin = width < 600 ? 15 : 40;
  const x = margin + Math.random() * Math.max(0, width - size - 2 * margin);
  const y = margin + Math.random() * Math.max(0, height - size - 2 * margin);
  const color = colors[Math.floor(Math.random() * colors.length)];

  const bubble = document.createElement("button");
  bubble.type = "button";
  bubble.className = "bubble";
  bubble.setAttribute("aria-label", "Estourar bolha");
  bubble.style.setProperty("--size", `${size}px`);
  bubble.style.setProperty("--x", `${x}px`);
  bubble.style.setProperty("--y", `${y}px`);
  bubble.style.setProperty("--color", color);
  onPress(bubble, () => popBubble(bubble, color));
  stage.append(bubble);
  bubbles.push(bubble);

  const limit = spawnInterval < 1000 ? 10 : 6;
  if (bubbles.length > limit) dismiss(bubbles.shift());
}

function dismiss(bubble) {
  bubble.dataset.leaving = "";
  bubble.disabled = true;
  setTimeout(() => bubble.remove(), 600);
}

function popBubble(bubble, color) {
  const index = bubbles.indexOf(bubble);
  if (index === -1) return;

  playSound("pop");
  navigator.vibrate?.(10);
  status.textContent = `Bolhas estouradas: ${++popped}`;
  spawnInterval = Math.max(600, spawnInterval - 50);
  scheduleBubble();

  const rect = bubble.getBoundingClientRect();
  const field = stage.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.setAttribute("aria-hidden", "true");
    particle.style.left = `${rect.left - field.left - stage.clientLeft + rect.width / 2}px`;
    particle.style.top = `${rect.top - field.top - stage.clientTop + rect.height / 2}px`;
    particle.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
    particle.style.setProperty("--dy", `${(Math.random() - 0.5) * 120}px`);
    particle.style.setProperty("--color", color);
    stage.append(particle);
    setTimeout(() => particle.remove(), 600);
  }

  bubbles.splice(index, 1);
  dismiss(bubble);
}

scheduleBubble();
