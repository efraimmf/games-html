// Os jogos compartilham os controles e o áudio, com uma cópia em cada pacote.
const soundControls = document.querySelector(".sound-toggle");
const fullscreenControl = document.querySelector(".fullscreen-toggle");
const player = document.querySelector(".player");
const gameSounds = Object.fromEntries(
  [...document.querySelectorAll("audio[data-sound]")].map((audio) => {
    audio.volume = Number(audio.dataset.volume);
    return [audio.dataset.sound, audio];
  }),
);
const pentatonicNotes = [196, 220, 261.63, 293.66, 329.63, 392, 440, 246.94];
const numberMelodies = [
  [[196], "sine", .12, .65],
  [[196, 261.63], "triangle", .14, .55],
  [[196, 246.94, 293.66], "sine", .11, .55],
  [[220, 261.63, 293.66, 329.63], "triangle", .10, .50],
  [[174.61, 220, 261.63], "sine", .06, .75],
  [[261.63, 293.66, 329.63, 261.63, 329.63, 392], "sine", .08, .45],
  [[196, 220, 261.63, 293.66, 329.63], "triangle", .09, .60],
  [[329.63, 293.66, 261.63, 220, 261.63, 329.63], "sine", .08, .50],
  [[196, 246.94, 293.66, 369.99], "triangle", .09, .70],
  [[196, 261.63, 329.63, 392], "sine", .10, .85],
];

let muted = false;
let pendingSound;
let audioContext;
let masterGain;

function onPress(button, action) {
  button.addEventListener("pointerdown", (event) => {
    if (event.button === 0 && !button.disabled) action(event);
  });
  button.addEventListener("click", (event) => {
    if ((event.detail === 0 || !window.PointerEvent) && !button.disabled) action(event);
  });
}

function runSound(action) {
  if (muted) return;
  if (navigator.userActivation?.isActive === false) {
    pendingSound = action;
    return;
  }
  pendingSound = undefined;
  action();
}

function playAudio(name, rate = 1) {
  const audio = gameSounds[name];
  if (!audio) return;
  audio.currentTime = 0;
  audio.playbackRate = rate;
  audio.play().catch(() => {});
}

function playSound(name) {
  runSound(() => playAudio(name));
}

function getAudioContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  if (!audioContext) {
    audioContext = new AudioContext();
    masterGain = audioContext.createGain();
    masterGain.connect(audioContext.destination);
  }
  if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
  return audioContext;
}

function playTone(context, frequency, start, duration, wave, cutoff, volume) {
  const oscillator = context.createOscillator();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();
  oscillator.type = wave;
  oscillator.frequency.value = frequency;
  filter.type = "lowpass";
  filter.frequency.value = cutoff;
  envelope.gain.setValueAtTime(.001, start);
  envelope.gain.exponentialRampToValueAtTime(volume, start + .025);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
  oscillator.connect(filter).connect(envelope).connect(masterGain);
  oscillator.start(start);
  oscillator.stop(start + duration + .05);
}

function playChime(index) {
  runSound(() => {
    const note = index % pentatonicNotes.length;
    playAudio("pop", [.85, .92, 1, 1.08, 1.15, 1.22, .96, 1.12][note]);
    const context = getAudioContext();
    if (!context) return;
    const frequency = pentatonicNotes[note];
    const start = context.currentTime;
    playTone(context, frequency, start, .85, "sine", 650, .13);
    playTone(context, frequency / 2, start, .85, "triangle", 650, .035);
  });
}

function playNumberMelody(number) {
  runSound(() => {
    playAudio("pop", .78 + (number % 10) * .045);
    const context = getAudioContext();
    if (!context) return;
    const [notes, wave, spacing, duration] = numberMelodies[number - 1];
    const start = context.currentTime;
    notes.forEach((note, index) => playTone(context, note, start + index * spacing, duration, wave, 650, .14));
  });
}

function playMismatch() {
  runSound(() => {
    const context = getAudioContext();
    if (!context) return;
    const start = context.currentTime;
    playTone(context, 215, start, .24, "triangle", 460, .15);
    playTone(context, 162, start + .11, .24, "triangle", 460, .15);
  });
}

// Em telas de toque, o navegador pode liberar o áudio só quando o dedo é levantado.
function flushSound() {
  if (pendingSound) runSound(pendingSound);
}
for (const eventName of ["pointerup", "touchend", "click"]) {
  document.addEventListener(eventName, flushSound, true);
}
document.addEventListener("pointercancel", () => { pendingSound = undefined; }, true);

soundControls.addEventListener("click", () => {
  muted = !muted;
  pendingSound = undefined;
  for (const audio of Object.values(gameSounds)) audio.muted = muted;
  if (masterGain) masterGain.gain.value = muted ? 0 : 1;
  soundControls.setAttribute("aria-pressed", String(muted));
  soundControls.textContent = muted ? "Som desligado" : "Som ligado";
});

function showExpanded(expanded) {
  player.toggleAttribute("data-expanded", expanded);
  fullscreenControl.setAttribute("aria-pressed", String(expanded));
  fullscreenControl.textContent = expanded ? "Sair da tela cheia" : "Tela cheia";
}

fullscreenControl.addEventListener("click", async () => {
  if (document.fullscreenElement === player) {
    await document.exitFullscreen();
    return;
  }
  if (player.hasAttribute("data-expanded")) {
    showExpanded(false);
    return;
  }
  if (player.requestFullscreen) {
    try {
      await player.requestFullscreen();
      return;
    } catch {
      // WebViews e navegadores móveis podem restringir a API de tela cheia.
    }
  }
  showExpanded(true);
});

document.addEventListener("fullscreenchange", () => showExpanded(document.fullscreenElement === player));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !document.fullscreenElement) showExpanded(false);
});

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const next = Math.floor(Math.random() * (index + 1));
    [result[index], result[next]] = [result[next], result[index]];
  }
  return result;
}
