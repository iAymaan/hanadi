"use strict";
const dialog = document.querySelector("#artwork");
if (dialog && typeof dialog.showModal === "function") {
  const image = dialog.querySelector("img");
  const title = dialog.querySelector("#artwork-title");
  let opener;
  for (const link of document.querySelectorAll(".gallery-link")) {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      image.alt = link.querySelector("img").alt;
      title.textContent = image.alt;
      image.src = link.href;
      dialog.showModal();
    });
  }
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => opener?.focus());
}
