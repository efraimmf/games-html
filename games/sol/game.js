const sky = document.querySelector(".sky");
const sun = sky.querySelector(".storybook-sun");
const status = sky.querySelector("[role=status]");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const spots = [[50, 36], [24, 26], [76, 26], [22, 50], [78, 48], [38, 23], [64, 44]];
const birdColors = [["#8daec0", "#7193a6"], ["#e7b0c2", "#d490a6"], ["#a6ba7a", "#8fa462"], ["#e8c49a", "#d6ac7d"]];
const planeColors = [["#f8bbd0", "#ef9fbb", "#cb7997"], ["#ffe0b2", "#f2c47f", "#c79351"],
  ["#cdebfa", "#a9d8ec", "#7da9bf"], ["#d4e6a5", "#b9d178", "#8fa462"]];
const sparkleColors = ["#fff9c4", "#ffe0b2", "#f8bbd0", "#fffde6"];
let spot = 0;
let shineCount = 0;
let shineTime = -Infinity;
let moveTimer;
let shineTimer;
let nextBirdId = 0;

function setPosition(element, x, y) {
  element.style.left = `${x}%`;
  element.style.top = `${y}%`;
}

function inRange(min, max) {
  return min + Math.random() * (max - min);
}

function choose(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function sparkle(x, y) {
  for (let index = 0; index < 10; index++) {
    const angle = index * Math.PI / 5;
    const distance = inRange(36, 77);
    const mote = document.createElement("span");
    mote.className = "sun-mote";
    mote.setAttribute("aria-hidden", "true");
    mote.textContent = "✦";
    mote.style.cssText = `--light:${sparkleColors[index % sparkleColors.length]}; --dx:${Math.cos(angle) * distance}px; --dy:${Math.sin(angle) * distance}px; --delay:${index * .025}s`;
    setPosition(mote, x, y);
    sky.append(mote);
    setTimeout(() => mote.remove(), 1500);
  }
}

onPress(sun, () => {
  const now = performance.now();
  if (now - shineTime < 260) return;
  shineTime = now;
  playChime(shineCount++);
  sky.dataset.shining = "";
  status.textContent = `O sol brilhou ${shineCount} ${shineCount === 1 ? "vez" : "vezes"}.`;
  sparkle(...spots[spot]);
  clearTimeout(moveTimer);
  clearTimeout(shineTimer);
  moveTimer = setTimeout(() => {
    const [x, y] = spots[spot];
    const distant = spots.filter(([nextX, nextY]) => Math.hypot(nextX - x, nextY - y) >= 24);
    const next = choose(distant.length ? distant : spots.filter((_, index) => index !== spot));
    spot = spots.indexOf(next);
    setPosition(sun, ...next);
  }, 480);
  shineTimer = setTimeout(() => { delete sky.dataset.shining; }, 1400);
});

function moveAcross(element, from, to, duration, onFinish, easing = "linear") {
  if (reducedMotion.matches) {
    setPosition(element, ...from);
    const timer = setTimeout(() => {
      setPosition(element, ...to);
      onFinish();
    }, duration);
    return { cancel: () => clearTimeout(timer), pause: () => {}, play: () => {} };
  }
  setPosition(element, ...to);
  const animation = element.animate([from, to].map(([left, top]) => ({
    left: `${left}%`, top: `${top}%`,
  })), { duration, easing });
  animation.onfinish = onFinish;
  return animation;
}

function relativePosition(element) {
  const field = sky.getBoundingClientRect();
  const rect = element.getBoundingClientRect();
  return [
    (rect.left + rect.width / 2 - field.left - sky.clientLeft) / sky.clientWidth * 100,
    (rect.top + rect.height / 2 - field.top - sky.clientTop) / sky.clientHeight * 100,
  ];
}

function makeFlyer(kind, direction, colors, name) {
  const flyer = document.createElement("button");
  flyer.type = "button";
  flyer.className = kind;
  flyer.setAttribute("aria-label", name);
  flyer.style.cssText = `--direction:${direction}; --body:${colors[0]}; --wing:${colors[1]}; --edge:${colors[2] || colors[1]}`;
  flyer.innerHTML = skyIllustrations[kind];
  sky.append(flyer);
  return flyer;
}

function spawnBird(direction, y, duration, finished) {
  const id = nextBirdId++;
  const bird = makeFlyer("bird", direction, choose(birdColors), "Toque no pássaro para vê-lo pousar");
  const from = direction === 1 ? -12 : 112;
  const to = direction === 1 ? 112 : -12;
  const finish = () => {
    bird.remove();
    finished();
  };
  const flight = moveAcross(bird, [reducedMotion.matches ? (direction === 1 ? 24 : 76) : from, y], [to, y - 4], duration, finish);
  bird.dataset.phase = "flying";

  onPress(bird, () => {
    playChime(5 + id % 3);
    if (bird.dataset.phase !== "flying") return;
    const [x, currentY] = relativePosition(bird);
    const landX = Math.max(16, Math.min(84, x + direction * 20));
    const landY = inRange(82, 87);
    const exitY = inRange(16, 34);
    const speed = 124 / (duration / 1000);
    const landing = Math.max(3, Math.min(5.2, Math.hypot(landX - x, landY - currentY) / (speed * 1.35)));
    const takeoff = Math.max(5.5, Math.min(10.5, Math.hypot(to - landX, exitY - landY) / (speed * 1.15)));
    flight.cancel();
    bird.dataset.phase = "landing";
    bird.setAttribute("aria-label", "Pássaro pousando");
    moveAcross(bird, [x, currentY], [landX, landY], landing * 1000, () => {
      bird.dataset.phase = "perched";
      bird.setAttribute("aria-label", "Pássaro no gramado");
      setTimeout(() => {
        bird.dataset.phase = "taking-off";
        bird.setAttribute("aria-label", "Pássaro levantando voo");
        moveAcross(bird, [landX, landY], [to, exitY], takeoff * 1000, finish, "ease-in-out");
      }, 3200);
    }, "ease-in-out");
  });
}

function spawnFlock() {
  const direction = Math.random() > .5 ? 1 : -1;
  const y = inRange(17, 40);
  const duration = inRange(13000, 16000);
  let remaining = Math.random() > .7 ? 2 : 1;
  const finished = () => {
    remaining--;
    if (remaining === 0) setTimeout(spawnFlock, inRange(10000, 16000));
  };
  if (remaining === 2) setTimeout(() => spawnBird(direction, y - 6, duration + 800, finished), 850);
  spawnBird(direction, y, duration, finished);
}

function spawnPlane() {
  const direction = Math.random() > .5 ? 1 : -1;
  const from = direction === 1 ? -15 : 115;
  const to = direction === 1 ? 115 : -15;
  const y = inRange(16, 28);
  const plane = makeFlyer("plane", direction, choose(planeColors), "Toque no avião para vê-lo fazer um loop suave no céu");
  const flight = moveAcross(plane, [reducedMotion.matches ? 48 : from, y], [to, y], inRange(24000, 29000), () => {
    plane.remove();
    setTimeout(spawnPlane, inRange(22000, 36000));
  });
  const image = plane.querySelector("svg");
  let looping = false;

  onPress(plane, () => {
    if (looping) return;
    playNumberMelody(3);
    if (reducedMotion.matches) return;
    looping = true;
    flight.pause();
    const frames = Array.from({ length: 49 }, (_, index) => {
      const turn = index / 48 * 2 * Math.PI;
      const x = Math.sin(turn) * 26 * direction;
      const y = (Math.cos(turn) - 1) * 26;
      return { transform: `translate(${x}px, ${y}px) rotate(${-turn * direction}rad)` };
    });
    const loop = image.animate(frames, { duration: 1880, easing: "ease-in-out" });
    loop.onfinish = () => {
      looping = false;
      flight.play();
    };
  });
}

setPosition(sun, ...spots[spot]);
setTimeout(spawnFlock, 3200);
setTimeout(spawnPlane, 9500);
