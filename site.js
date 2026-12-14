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

const termUI = document.querySelector("#term-filter");
if (termUI) {
  const query = termUI.querySelector("input");
  const result = termUI.querySelector("[role=status]");
  const terms = Array.from(document.querySelectorAll("#glossary > div"));
  const normalize = s => s.toLocaleLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();
  const normalized = terms.map(e => normalize(e.textContent));
  function render() {
    const words = normalize(query.value).split(/\s+/).filter(Boolean);
    let count = 0;
    terms.forEach((e, i) => {
      const match = words.every(word => normalized[i].includes(word));
      e.hidden = !match;
      if (match) count++;
    });
    result.textContent = count ? "المصطلحات الظاهرة: " + count : "لا توجد نتائج. جرّب كلمة مختلفة.";
  }
  termUI.hidden = false;
  query.addEventListener("input", render);
  render();
}
