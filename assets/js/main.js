const byId = (id) => document.getElementById(id);

/* Synthline views */

const viewButtons = document.querySelectorAll("[data-view]");

function showView(name) {
  for (const button of viewButtons) {
    const selected = button.dataset.view === name;
    button.setAttribute("aria-pressed", String(selected));
    byId(button.dataset.view).hidden = !selected;
  }
}

for (const button of viewButtons) {
  button.addEventListener("click", () => showView(button.dataset.view));
}

/* Copy the SDK example */

const copyButton = byId("copy-code");
const copyLabel = copyButton.textContent;

copyButton.addEventListener("click", async () => {
  const snippet = byId("sdk-example");
  try {
    await navigator.clipboard.writeText(snippet.textContent);
    copyButton.textContent = "Copied";
  } catch {
    getSelection().selectAllChildren(snippet);
    copyButton.textContent = "Selected";
  }
  setTimeout(() => {
    copyButton.textContent = copyLabel;
  }, 1800);
});
