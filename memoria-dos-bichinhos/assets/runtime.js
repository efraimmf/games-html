// Pointer Events keep the same input path for mouse, touch and pen.
function onPress(button, action) {
  button.addEventListener("pointerdown", (event) => {
    if (event.button === 0) action(event);
  });

  button.addEventListener("click", (event) => {
    if (event.detail === 0 || !window.PointerEvent) action(event);
  });
}

const gameSounds = Object.fromEntries(
  [...document.querySelectorAll("audio[data-sound]")].map((audio) => {
    audio.volume = Number(audio.dataset.volume);
    return [audio.dataset.sound, audio];
  }),
);

let pendingSound;

function playSound(name) {
  if (navigator.userActivation?.isActive === false) {
    pendingSound = name;
    return;
  }

  pendingSound = undefined;
  const audio = gameSounds[name];
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

// A touch may update the game on pointerdown before the browser allows audio.
function playPendingSound() {
  if (pendingSound) playSound(pendingSound);
}

document.addEventListener("pointerup", playPendingSound, true);
document.addEventListener("touchend", playPendingSound, true);
document.addEventListener("click", playPendingSound, true);
document.addEventListener("pointercancel", () => { pendingSound = undefined; }, true);
