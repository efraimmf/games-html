const board = document.querySelector(".shapes");
const pieces = board.querySelector(".pieces");
const targets = board.querySelector(".targets");
const roundLabel = board.querySelector(".round");
const celebration = board.querySelector(".celebration");
const restart = board.querySelector(".restart");
const totalRounds = 11;

const shapes = [
  ["circle", "Círculo"], ["square", "Quadrado"], ["triangle", "Triângulo"],
  ["star", "Estrela"], ["diamond", "Losango"], ["plus", "Mais"], ["egg", "Ovo"],
  ["pentagon", "Pentágono"], ["blob", "Nuvem"], ["flower", "Flor"], ["star4", "Estrela Guia"],
].map(([id, label]) => ({ id, label }));

const advancedIds = ["blob", "egg", "flower", "star4"];
const xPositions = {
  3: [20, 50, 80],
  4: [28, 72, 28, 72],
  5: [20, 50, 80, 35, 65],
};
const startRows = { 3: [25, 25, 25], 4: [15, 15, 36, 36], 5: [15, 15, 15, 36, 36] };
const targetRows = { 3: [50, 50, 50], 4: [26, 26, 74, 74], 5: [26, 26, 26, 74, 74] };

let round = 1;
let drag;
let selectedPiece;

let matchCount = 0;
let mismatchTimer;
let wrongTarget;

function roundShapes() {
  if (round === 1) return shapes.slice(0, 3);
  if (round <= 3) return shuffle(shapes.slice(0, 5)).slice(0, 3);
  if (round <= 7) return shuffle(shapes.slice(0, 8)).slice(0, 4);

  const advanced = shapes.filter((shape) => advancedIds.includes(shape.id));
  const guaranteed = shuffle(advanced).slice(0, 2);
  const rest = shuffle(shapes.filter((shape) => !guaranteed.includes(shape)));
  return shuffle([...guaranteed, ...rest.slice(0, 3)]);
}

function shapeIcon(shape, socket = false) {
  const image = new Image();
  image.src = `assets/${socket ? "encaixe" : "peca"}-${shape.id}.svg`;
  image.alt = "";
  image.draggable = false;
  return image;
}

function indicateMismatch(target) {
  playMismatch();
  clearTimeout(mismatchTimer);
  if (wrongTarget) delete wrongTarget.dataset.wrong;
  wrongTarget = target;
  wrongTarget.dataset.wrong = "";
  mismatchTimer = setTimeout(() => {
    delete wrongTarget.dataset.wrong;
    wrongTarget = undefined;
  }, 520);
}

function position(element, index, total, rows) {
  element.style.left = `${xPositions[total][index]}%`;
  element.style.top = `${rows[total][index]}%`;
}

function matchShape(piece, target) {
  if (!piece.isConnected || target.disabled) return;

  const focusInBoard = document.activeElement === piece || document.activeElement === target;
  matchCount++;
  target.replaceChildren(piece.firstElementChild);
  target.dataset.matched = "";
  target.disabled = true;
  piece.remove();
  if (selectedPiece === piece) selectPiece(null);

  const nextPiece = pieces.querySelector("button");
  if (nextPiece) {
    playChime(matchCount);
    if (focusInBoard) nextPiece.focus({ preventScroll: true });
    return;
  }

  playSound("success");
  celebration.textContent = "Muito bem!";
  celebration.dataset.visible = "";
  if (round === totalRounds) {
    setTimeout(() => {
      playNumberMelody(10);
      celebration.textContent = "Parabéns! Você encaixou todas as formas.";
      restart.hidden = false;
      if (focusInBoard && document.activeElement === document.body) restart.focus();
    }, 1050);
    return;
  }
  window.setTimeout(() => {
    round++;
    drawRound();
    if (focusInBoard && document.activeElement === document.body) {
      pieces.querySelector("button").focus({ preventScroll: true });
    }
  }, 1850);
}

function selectPiece(piece) {
  selectedPiece?.setAttribute("aria-pressed", "false");
  selectedPiece = piece;
  selectedPiece?.setAttribute("aria-pressed", "true");
}

function moveDrag(event) {
  if (drag?.pointerId !== event.pointerId) return;
  drag.piece.style.setProperty("--dx", `${event.clientX - drag.x}px`);
  drag.piece.style.setProperty("--dy", `${event.clientY - drag.y}px`);
}

function endDrag(event, checkMatch) {
  if (drag?.pointerId !== event.pointerId) return;

  const { piece } = drag;
  if (checkMatch) moveDrag(event);
  drag = undefined;
  const pieceRect = piece.getBoundingClientRect();
  const x = pieceRect.left + pieceRect.width / 2;
  const y = pieceRect.top + pieceRect.height / 2;
  if (checkMatch) {
    const nearby = [...targets.querySelectorAll("button:not(:disabled)")].map((target) => {
      const bounds = target.getBoundingClientRect();
      const correct = target.dataset.shape === piece.dataset.shape;
      const distance = Math.hypot(x - bounds.left - bounds.width / 2, y - bounds.top - bounds.height / 2);
      return { target, correct, distance, tolerance: bounds.width * (correct ? .62 : .52) };
    }).filter(({ distance, tolerance }) => distance <= tolerance)
      .sort((first, second) => first.distance - second.distance)[0];
    if (nearby?.correct) {
      matchShape(piece, nearby.target);
      return;
    }
    if (nearby) indicateMismatch(nearby.target);
  }

  delete piece.dataset.dragging;
  piece.style.removeProperty("--dx");
  piece.style.removeProperty("--dy");
}

function makePiece(shape, target, index, total) {
  const piece = document.createElement("button");
  piece.type = "button";
  piece.className = "piece";
  piece.dataset.shape = shape.id;
  piece.setAttribute("aria-label", shape.label);
  piece.setAttribute("aria-pressed", "false");
  piece.append(shapeIcon(shape));
  position(piece, index, total, startRows);

  piece.addEventListener("click", (event) => {
    if (event.detail !== 0 || drag) return;
    playSound("pop");
    selectPiece(selectedPiece === piece ? null : piece);
    if (selectedPiece) target.focus({ preventScroll: true });
  });

  piece.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || drag) return;
    selectPiece(null);
    playSound("pop");
    drag = { piece, pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    piece.dataset.dragging = "";
    piece.setPointerCapture(event.pointerId);
  });

  piece.addEventListener("pointermove", moveDrag);
  piece.addEventListener("pointerup", (event) => endDrag(event, true));
  piece.addEventListener("pointercancel", (event) => endDrag(event, false));
  piece.addEventListener("lostpointercapture", (event) => endDrag(event, false));
  return piece;
}

function drawRound() {
  roundLabel.textContent = `Rodada ${round} de ${totalRounds}`;
  matchCount = 0;
  restart.hidden = true;
  celebration.textContent = "";
  delete celebration.dataset.visible;
  const active = roundShapes();
  const targetMap = new Map();

  const starts = round === 1 ? active : shuffle(active);
  let sockets = round === 1 ? [...active.slice(1), active[0]] : shuffle(active);
  if (sockets.every((shape, index) => shape === starts[index])) {
    sockets = [...sockets.slice(1), sockets[0]];
  }

  targets.replaceChildren(...sockets.map((shape, index) => {
    const target = document.createElement("button");
    target.type = "button";
    target.className = "target";
    target.dataset.shape = shape.id;
    target.setAttribute("aria-label", `Encaixe: ${shape.label}`);
    target.append(shapeIcon(shape, true));
    position(target, index, active.length, targetRows);
    target.addEventListener("click", () => {
      if (drag || !selectedPiece) return;
      if (selectedPiece.dataset.shape === shape.id) matchShape(selectedPiece, target);
      else indicateMismatch(target);
    });
    targetMap.set(shape.id, target);
    return target;
  }));

  pieces.replaceChildren(...starts.map((shape, index) =>
    makePiece(shape, targetMap.get(shape.id), index, active.length),
  ));
}

onPress(restart, (event) => {
  round = 1;
  playChime(0);
  drawRound();
  if (event.type === "click") pieces.querySelector("button").focus();
});

drawRound();
