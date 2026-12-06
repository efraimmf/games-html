const garden = document.querySelector(".garden");
const plantArea = garden.querySelector(".plant-area");
const petals = ["var(--zen-pink)", "var(--zen-yellow)", "var(--zen-cream)", "var(--zen-blue)"];
const centers = ["var(--zen-yellow)", "var(--zen-green)", "var(--zen-pink)"];
const flowers = [];
const MAX_FLOWERS = 25;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function randomColor(colors) {
  return colors[Math.floor(Math.random() * colors.length)];
}

function plantFlower(event) {
  const bounds = plantArea.getBoundingClientRect();
  const hasPosition = event.type === "pointerdown" || event.detail > 0;
  const x = hasPosition ? ((event.clientX - bounds.left) / bounds.width) * 100 : 18 + Math.random() * 64;
  const y = hasPosition ? ((event.clientY - bounds.top) / bounds.height) * 100 : 18 + Math.random() * 64;
  const size = 62 + Math.random() * 42;
  const flower = document.createElement("button");
  flower.type = "button";
  flower.className = "flower";
  flower.setAttribute("aria-label", "Flor do jardim");
  flower.style.left = `${Math.max(5, Math.min(95, x))}%`;
  flower.style.top = `${Math.max(8, Math.min(95, y))}%`;
  flower.style.width = flower.style.height = `${size}px`;
  flower.style.setProperty("--petal", randomColor(petals));
  flower.style.setProperty("--center", randomColor(centers));

  const blossom = document.createElement("span");
  blossom.className = "blossom";
  blossom.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 5; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--angle", `${72 * i}deg`);
    blossom.append(petal);
  }
  const center = document.createElement("span");
  center.className = "flower-center";
  blossom.append(center);
  flower.append(blossom);

  let pulse;
  onPress(flower, () => {
    if (flower.disabled) return;
    playSound("pop");
    if (reducedMotion.matches) return;
    pulse?.cancel();
    pulse = blossom.animate([{ scale: 1 }, { scale: 1.02 }, { scale: 1 }], { duration: 750, easing: "ease-in-out" });
  });

  playSound("pop");
  garden.append(flower);
  flowers.push(flower);
  if (flowers.length > MAX_FLOWERS) {
    const oldest = flowers.shift();
    oldest.disabled = true;
    oldest.dataset.leaving = "";
    setTimeout(() => oldest.remove(), 700);
  }
}

onPress(plantArea, plantFlower);
