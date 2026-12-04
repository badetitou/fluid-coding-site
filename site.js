const headline = document.querySelector("#headline-text");
const headlineToggle = document.querySelector("#headline-toggle");
const phrases = [...document.querySelectorAll(".headline-measure")].map((element) => element.textContent);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let phraseIndex = 0;
let characterCount = phrases[0].length;
let deleting = true;
let animate = !reducedMotion.matches;
let headlineTimer;

function capture(event, properties) {
  window.posthog?.capture(event, properties);
}

function logInteraction(message, attributes) {
  window.posthog?.logger?.info(message, attributes);
}

function stopHeadline() {
  clearTimeout(headlineTimer);
  headline.classList.remove("is-animating");
}

function typeHeadline() {
  const phrase = phrases[phraseIndex];
  characterCount += deleting ? -1 : 1;
  headline.textContent = phrase.slice(0, characterCount);
  let delay = deleting ? 35 : 75;
  if (characterCount === 0) {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    deleting = false;
    delay = 350;
  } else if (characterCount === phrase.length && !deleting) {
    deleting = true;
    delay = 2800;
  }
  headlineTimer = setTimeout(typeHeadline, delay);
}

function syncHeadline() {
  stopHeadline();
  headlineToggle.hidden = false;
  headlineToggle.textContent = animate ? "Pause animation" : "Play animation";
  if (!animate) {
    phraseIndex = 0;
    characterCount = phrases[0].length;
    deleting = true;
    headline.textContent = phrases[0];
    return;
  }
  if (!document.hidden) {
    headline.classList.add("is-animating");
    headlineTimer = setTimeout(typeHeadline, 2800);
  }
}

headlineToggle.addEventListener("click", () => {
  animate = !animate;
  capture("headline_animation_toggled", { animation_enabled: animate });
  logInteraction("headline animation preference changed", { animation_enabled: animate });
  syncHeadline();
});
reducedMotion.addEventListener("change", () => {
  animate = !reducedMotion.matches;
  syncHeadline();
});
document.addEventListener("visibilitychange", syncHeadline);
syncHeadline();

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
    description.textContent = "Select a cell to follow its dependencies.";
    legend.textContent = "3 layers · 3 domains";
    return;
  }

  if (isImpact) {
    const names = [...dependents].map(cellName);
    description.textContent = `${cellName(activeCell)} changed. ${names.length ? `Affected callers: ${names.join(", ")}.` : "No callers in this example."}`;
    legend.textContent = "Orange: changed · Blue: affected callers";
  } else {
    const names = [...dependencies].map(cellName);
    description.textContent = `${cellName(activeCell)} → ${names.length ? names.join(", ") : "no outgoing dependencies"}. ${dependents.size} calling ${dependents.size === 1 ? "cell" : "cells"}.`;
    legend.textContent = "Green: selection and dependencies · Blue: callers";
  }
}

for (const cell of cells) {
  cell.addEventListener("click", () => {
    selectedCell = selectedCell === cell.dataset.cell && currentView === "architecture" ? null : cell.dataset.cell;
    capture("architecture_cell_selected", {
      cell: cell.dataset.cell,
      selection_action: selectedCell ? "selected" : "cleared",
    });
    logInteraction("architecture cell selection changed", {
      cell: cell.dataset.cell,
      selection_action: selectedCell ? "selected" : "cleared",
    });
    renderMatrix();
  });
}

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    currentView = button.dataset.view;
    selectedCell = null;
    capture("architecture_view_selected", { view: currentView });
    logInteraction("architecture view selected", { view: currentView });
    for (const viewButton of viewButtons) {
      viewButton.setAttribute("aria-pressed", String(viewButton === button));
    }
    renderMatrix();
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link) return;

  const destination = new URL(link.href).hostname;
  if (destination === window.location.hostname) return;

  capture("outbound_link_followed", {
    destination: destination === "github.com" ? "github" : destination === "fluid.badetitou.fr" ? "fluid_demo" : "other",
  });
});
