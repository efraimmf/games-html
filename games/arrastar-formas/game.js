const board = document.querySelector(".shapes");
const pieces = board.querySelector(".pieces");
const targets = board.querySelector(".targets");
const roundLabel = board.querySelector(".round");
const celebration = board.querySelector(".celebration");
const svgNamespace = "http://www.w3.org/2000/svg";

const shapes = [
  ["circle", "Círculo", "var(--zen-pink)", "circle", { cx: 48, cy: 48, r: 44 }],
  ["square", "Quadrado", "var(--zen-yellow)", "rect", { x: 4, y: 4, width: 88, height: 88, rx: 14 }],
  ["triangle", "Triângulo", "var(--zen-green)", "polygon", { points: "48,4 92,92 4,92" }],
  ["star", "Estrela", "#b2ebf2", "polygon", { points: "48,5 61,35 94,35 68,54 78,85 48,65 18,85 28,54 2,35 35,35" }],
  ["diamond", "Losango", "#e1bee7", "polygon", { points: "48,5 92,48 48,91 4,48" }],
  ["plus", "Sinal de Mais", "#ffcc80", "polygon", { points: "32,4 64,4 64,32 92,32 92,64 64,64 64,92 32,92 32,64 4,64 4,32 32,32" }],
  ["egg", "Ovo", "#ffab91", "path", { d: "M48 8C68 8 84 40 84 64C84 84 66 90 48 90C30 90 12 84 12 64C12 40 28 8 48 8Z" }],
  ["pentagon", "Pentágono", "#a5d6a7", "polygon", { points: "48,4 92,38 75,92 21,92 4,38" }],
  ["blob", "Amoeba", "#bcaaa4", "path", { d: "M55 12C85 10 92 40 80 65S80 90 45 88 8 60 18 35 25 14 55 12Z" }],
  ["flower", "Flor", "#f48fb1", "path", { d: "M48 38C25 5 5 25 38 48 5 71 25 91 48 58 71 91 91 71 58 48 91 25 71 5 48 38Z" }],
  ["star4", "Estrela Guia", "#90caf9", "polygon", { points: "48,4 56,40 92,48 56,56 48,92 40,56 4,48 40,40" }],
].map(([id, label, color, tag, attributes]) => ({ id, label, color, tag, attributes }));

const advancedIds = ["blob", "egg", "flower", "star4"];
const xPositions = {
  3: [20, 50, 80],
  4: [28, 72, 28, 72],
  5: [20, 50, 80, 35, 65],
};
const startRows = { 3: [25, 25, 25], 4: [15, 15, 36, 36], 5: [15, 15, 15, 36, 36] };
const targetRows = { 3: [78, 78, 78], 4: [66, 66, 88, 88], 5: [66, 66, 66, 88, 88] };

let round = 1;
let drag;
let selectedPiece;

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function roundShapes() {
  if (round <= 3) return shuffle(shapes.slice(0, 5)).slice(0, 3);
  if (round <= 7) return shuffle(shapes.slice(0, 8)).slice(0, 4);

  const advanced = shapes.filter((shape) => advancedIds.includes(shape.id));
  const guaranteed = shuffle(advanced).slice(0, 2);
  const rest = shuffle(shapes.filter((shape) => !guaranteed.includes(shape)));
  return shuffle([...guaranteed, ...rest.slice(0, 3)]);
}

function shapeIcon(shape, outline = false) {
  const svg = document.createElementNS(svgNamespace, "svg");
  svg.setAttribute("viewBox", "0 0 96 96");
  svg.setAttribute("aria-hidden", "true");
  const figure = document.createElementNS(svgNamespace, shape.tag);
  for (const [key, value] of Object.entries(shape.attributes)) figure.setAttribute(key, value);

  figure.setAttribute("fill", outline ? "none" : shape.color);
  if (outline) {
    figure.setAttribute("stroke", "var(--zen-gray)");
    figure.setAttribute("stroke-width", "4");
    figure.setAttribute("stroke-dasharray", "8 8");
    figure.setAttribute("stroke-linejoin", "round");
    figure.setAttribute("opacity", ".45");
  }
  svg.append(figure);
  return svg;
}

function position(element, index, total, rows) {
  element.style.left = `${xPositions[total][index]}%`;
  element.style.top = `${rows[total][index]}%`;
}

function matchShape(piece, target) {
  if (!piece.isConnected || target.disabled) return;

  const focusInBoard = document.activeElement === piece || document.activeElement === target;
  playSound("success");
  target.replaceChildren(piece.firstElementChild);
  target.dataset.matched = "";
  target.disabled = true;
  piece.remove();
  if (selectedPiece === piece) selectPiece(null);

  const nextPiece = pieces.querySelector("button");
  if (nextPiece) {
    if (focusInBoard) nextPiece.focus({ preventScroll: true });
    return;
  }

  celebration.textContent = "Parabéns!";
  celebration.dataset.visible = "";
  window.setTimeout(() => {
    round = round % 11 + 1;
    drawRound();
    if (focusInBoard && document.activeElement === document.body) {
      pieces.querySelector("button").focus({ preventScroll: true });
    }
  }, 2000);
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

  const { piece, target } = drag;
  if (checkMatch) moveDrag(event);
  drag = undefined;
  const pieceRect = piece.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const x = pieceRect.left + pieceRect.width / 2;
  const y = pieceRect.top + pieceRect.height / 2;
  if (checkMatch && x >= targetRect.left && x <= targetRect.right && y >= targetRect.top && y <= targetRect.bottom) {
    matchShape(piece, target);
    return;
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
    drag = { piece, target, pointerId: event.pointerId, x: event.clientX, y: event.clientY };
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
  roundLabel.textContent = `Rodada ${round}`;
  celebration.textContent = "";
  delete celebration.dataset.visible;
  const active = roundShapes();
  const targetMap = new Map();

  targets.replaceChildren(...shuffle(active).map((shape, index) => {
    const target = document.createElement("button");
    target.type = "button";
    target.className = "target";
    target.dataset.shape = shape.id;
    target.setAttribute("aria-label", `Encaixe: ${shape.label}`);
    target.append(shapeIcon(shape, true));
    position(target, index, active.length, targetRows);
    target.addEventListener("click", () => {
      if (!drag && selectedPiece?.dataset.shape === shape.id) matchShape(selectedPiece, target);
    });
    targetMap.set(shape.id, target);
    return target;
  }));

  pieces.replaceChildren(...shuffle(active).map((shape, index) =>
    makePiece(shape, targetMap.get(shape.id), index, active.length),
  ));
}

drawRound();
