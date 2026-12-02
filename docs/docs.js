const matrix = document.querySelector("#docs-matrix");
const status = document.querySelector("#docs-matrix-status");

if (matrix && status) {
  const cells = [...matrix.querySelectorAll("button[data-cell]")];
  const byId = new Map(cells.map((cell) => [cell.dataset.cell, cell]));
  const idle = status.textContent;
  let selected = null;

  const ids = (value) => value.split(" ").filter(Boolean);
  const label = (cell) => cell.textContent;

  function render() {
    cells.forEach((cell) => {
      cell.classList.remove("is-selected", "is-called", "is-caller");
      cell.setAttribute("aria-pressed", String(cell === selected));
    });
    if (!selected) {
      status.textContent = idle;
      return;
    }
    const calls = ids(selected.dataset.calls).map((id) => byId.get(id));
    const callers = ids(selected.dataset.callers).map((id) => byId.get(id));
    selected.classList.add("is-selected");
    calls.forEach((cell) => cell.classList.add("is-called"));
    callers.forEach((cell) => cell.classList.add("is-caller"));
    const list = (items) => (items.length ? items.map(label).join(", ") : "nothing");
    status.textContent = `${label(selected)} calls ${list(calls)}. Called by ${list(callers)}.`;
  }

  cells.forEach((cell) => {
    cell.setAttribute("aria-pressed", "false");
    cell.addEventListener("click", () => {
      selected = selected === cell ? null : cell;
      render();
    });
  });
}
