import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/card/card.js";
import "@awesome.me/webawesome/dist/components/badge/badge.js";
import "@awesome.me/webawesome/dist/components/details/details.js";
import "@awesome.me/webawesome/dist/translations/en.js";

// Enhance native HTML so content and navigation still work without this bundle.
for (const link of document.querySelectorAll("a.button, a.header-cta")) {
  const button = document.createElement("wa-button");
  for (const { name, value } of link.attributes) button.setAttribute(name, value);
  button.setAttribute("size", "s");
  button.setAttribute("appearance", link.matches(".header-cta") ? "outlined" : "accent");
  button.append(...link.childNodes);
  link.replaceWith(button);
}

for (const article of document.querySelectorAll("article.project-card")) {
  const card = document.createElement("wa-card");
  card.className = "project-shell";
  if (article.classList.contains("fluid-card")) card.classList.add("fluid-shell");
  article.before(card);
  card.append(article);
}

for (const pill of document.querySelectorAll(".pill, .feature-tag")) {
  const badge = document.createElement("wa-badge");
  badge.className = pill.className;
  badge.setAttribute("variant", "success");
  badge.setAttribute("appearance", "outlined");
  badge.append(...pill.childNodes);
  pill.replaceWith(badge);
}

for (const details of document.querySelectorAll(".faq-list details")) {
  const disclosure = document.createElement("wa-details");
  disclosure.setAttribute("appearance", "plain");
  disclosure.setAttribute("summary", details.querySelector("summary").textContent);
  disclosure.open = details.open;
  details.querySelector("summary").remove();
  for (const [slot, symbol] of [["expand-icon", "+"], ["collapse-icon", "−"]]) {
    const icon = document.createElement("span");
    icon.slot = slot;
    icon.textContent = symbol;
    icon.setAttribute("aria-hidden", "true");
    disclosure.append(icon);
  }
  disclosure.append(...details.childNodes);
  details.replaceWith(disclosure);
}
