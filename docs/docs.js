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

const impactDemo = document.querySelector("#docs-impact-demo");
const impactStatus = document.querySelector("#docs-impact-status");

if (impactDemo && impactStatus) {
  const nodes = [...impactDemo.querySelectorAll("[data-impact-node]")];
  const edges = [...impactDemo.querySelectorAll("[data-impact-edge]")];
  const callers = new Map();
  const labels = new Map(nodes.map((node) => [node.dataset.impactNode, node.dataset.label]));
  let selected = "account-mapper";

  edges.forEach((edge) => {
    const targetCallers = callers.get(edge.dataset.to) ?? new Set();
    targetCallers.add(edge.dataset.from);
    callers.set(edge.dataset.to, targetCallers);
  });

  function getCallers(id) {
    const result = new Set();
    const pending = [id];
    while (pending.length) {
      for (const caller of callers.get(pending.pop()) ?? []) {
        if (!result.has(caller)) {
          result.add(caller);
          pending.push(caller);
        }
      }
    }
    return result;
  }

  function render() {
    const impacted = getCallers(selected);
    const active = new Set([selected, ...impacted]);

    nodes.forEach((node) => {
      const graph = node.closest("[data-impact-graph]").dataset.impactGraph;
      const id = node.dataset.impactNode;
      node.classList.toggle("is-selected", id === selected);
      node.classList.toggle("is-impacted", graph === "impact" && impacted.has(id));
      node.classList.toggle("is-muted", graph === "impact" && !active.has(id));
      node.setAttribute("aria-pressed", String(id === selected));
    });

    edges.forEach((edge) => {
      const graph = edge.closest("[data-impact-graph]").dataset.impactGraph;
      const path = impacted.has(edge.dataset.from) && active.has(edge.dataset.to);
      edge.classList.toggle("is-impact-path", graph === "impact" && path);
      edge.classList.toggle("is-muted", graph === "impact" && !path);
    });

    const names = [...impacted].map((id) => labels.get(id));
    impactStatus.textContent = names.length
      ? `If ${labels.get(selected)} changes, ${names.join(" and ")} may be impacted. Simplified sample graph.`
      : `If ${labels.get(selected)} changes, no callers are connected in this sample graph.`;
  }

  nodes.forEach((node) => {
    const select = () => {
      selected = node.dataset.impactNode;
      render();
    };
    node.addEventListener("click", select);
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select();
      }
    });
  });

  render();
}
