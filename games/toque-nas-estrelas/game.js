const sky = document.querySelector(".star-field");
const constellation = sky.querySelector(".stars");
const status = sky.querySelector("[role=status]");
const awake = new Set();
let layout = 0;
let touched = 0;

function positionStar(element, x, y) {
  element.style.left = `${x}%`;
  element.style.top = `${y}%`;
}

for (const dot of distantStars) {
  const element = document.createElement("span");
  element.className = "distant-star";
  element.setAttribute("aria-hidden", "true");
  element.style.cssText = `--light:${dot.color}; --size:${dot.size}px; --duration:${dot.duration}s; --delay:${dot.delay}s`;
  positionStar(element, dot.x, dot.y);
  sky.prepend(element);
}

function sprinkle(star, theme) {
  for (let index = 0; index < 6; index++) {
    const mote = document.createElement("span");
    const angle = index * Math.PI / 3;
    const distance = index % 2 ? 52 : 36;
    const color = [theme.fill, "#fff9c4", "#ffe0b2", "#f8bbd0"][index % 4];
    mote.className = "star-mote";
    mote.setAttribute("aria-hidden", "true");
    mote.innerHTML = starIllustrations.mini;
    mote.style.cssText = `--star-fill:${color}; --size:${index % 2 ? 16 : 22}px; --dx:${Math.cos(angle) * distance}px; --dy:${Math.sin(angle) * distance}px`;
    positionStar(mote, parseFloat(star.style.left), parseFloat(star.style.top));
    sky.append(mote);
    setTimeout(() => mote.remove(), 950);
  }
}

function rearrange() {
  playSound("success");
  layout = (layout + 1) % starLayouts.length;
  const positions = shuffle(starLayouts[layout]);
  awake.clear();
  stars.forEach((star, index) => {
    star.setAttribute("aria-pressed", "false");
    star.innerHTML = starIllustrations.calm;
    positionStar(star, ...positions[index]);
  });
  status.textContent = "Um novo desenho apareceu no céu.";
}

function activateStar(star, theme) {
  playChime(theme.id);
  status.textContent = `Estrelas tocadas: ${++touched}`;
  const firstTouch = !awake.has(theme.id);
  awake.add(theme.id);
  star.setAttribute("aria-pressed", "true");
  star.innerHTML = starIllustrations.awake;
  sprinkle(star, theme);
  if (firstTouch && awake.size === stars.length) setTimeout(rearrange, 1000);
}

const stars = starThemes.map((theme, index) => {
  const star = document.createElement("button");
  star.type = "button";
  star.className = "play-star";
  star.setAttribute("aria-label", theme.name);
  star.setAttribute("aria-pressed", "false");
  star.style.cssText = `--star-fill:${theme.fill}; --star-stroke:${theme.stroke}; --glow:${theme.glow}; --size:${theme.size}px; --duration:${theme.floatDuration}s; --delay:${theme.floatDelay}s`;
  star.innerHTML = starIllustrations.calm;
  positionStar(star, ...starLayouts[0][index]);
  onPress(star, () => activateStar(star, theme));
  constellation.append(star);
  return star;
});
