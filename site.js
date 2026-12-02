const cells = [...document.querySelectorAll("[data-cell]")];
const viewButtons = [...document.querySelectorAll("[data-view]")];
const description = document.querySelector("#matrix-description");
const legend = document.querySelector("#matrix-legend");

// An illustrative graph, not the output of an analysis of the visitor's code.
const calls = new Map([
  ["entry-account", ["business-account"]],
  ["entry-catalog", ["business-catalog"]],
  ["entry-order", ["business-order"]],
  ["business-account", ["persistence-account"]],
  ["business-catalog", ["persistence-catalog"]],
  ["business-order", ["persistence-order", "business-account", "business-catalog"]],
  ["persistence-account", []],
  ["persistence-catalog", []],
  ["persistence-order", []],
]);

let currentView = "architecture";
let selectedCell = null;

function connectedTo(start, reverse = false) {
  const found = new Set();
  const pending = [start];
  while (pending.length) {
    const node = pending.shift();
    const neighbors = reverse
      ? [...calls].filter(([, targets]) => targets.includes(node)).map(([key]) => key)
      : calls.get(node);
    for (const neighbor of neighbors) {
      if (neighbor !== start && !found.has(neighbor)) {
        found.add(neighbor);
        pending.push(neighbor);
      }
    }
  }
  return found;
}

function cellName(key) {
  return cells.find((cell) => cell.dataset.cell === key).querySelector("strong").textContent;
}

function renderMatrix() {
  const isImpact = currentView === "impact";
  const activeCell = isImpact ? (selectedCell ?? "persistence-account") : selectedCell;
  const dependencies = activeCell ? connectedTo(activeCell) : new Set();
  const dependents = activeCell ? connectedTo(activeCell, true) : new Set();

  for (const cell of cells) {
    const key = cell.dataset.cell;
    const isActive = key === activeCell;
    cell.classList.toggle("is-selected", isActive && !isImpact);
    cell.classList.toggle("is-changed", isActive && isImpact);
    cell.classList.toggle("is-dependent", dependents.has(key));
    cell.classList.toggle("is-dimmed", Boolean(activeCell) && !isActive && !dependents.has(key) && (isImpact || !dependencies.has(key)));
    cell.setAttribute("aria-pressed", String(isActive));
  }

  if (!activeCell) {
    description.textContent = "Sélectionnez une cellule pour suivre ses dépendances.";
    legend.textContent = "3 couches · 3 domaines";
    return;
  }

  if (isImpact) {
    const names = [...dependents].map(cellName);
    description.textContent = `${cellName(activeCell)} modifié. ${names.length ? `Appelants affectés : ${names.join(", ")}.` : "Aucun appelant dans cet exemple."}`;
    legend.textContent = "Orange : modifié · Bleu : appelants affectés";
  } else {
    const names = [...dependencies].map(cellName);
    description.textContent = `${cellName(activeCell)} → ${names.length ? names.join(", ") : "aucune dépendance sortante"}. ${dependents.size} cellule(s) appelante(s).`;
    legend.textContent = "Vert : sélection et dépendances · Bleu : appelants";
  }
}

for (const cell of cells) {
  cell.addEventListener("click", () => {
    selectedCell = selectedCell === cell.dataset.cell && currentView === "architecture" ? null : cell.dataset.cell;
    renderMatrix();
  });
}

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    currentView = button.dataset.view;
    selectedCell = null;
    for (const viewButton of viewButtons) {
      viewButton.setAttribute("aria-pressed", String(viewButton === button));
    }
    renderMatrix();
  });
}
