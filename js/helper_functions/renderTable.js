import { columns, getHeroValue } from "./utils.js";
import { openModal } from "./modal.js";

export function renderHeaders() {
  const thead = document.getElementById("head");
  
  thead.innerHTML = "";
  
  const row = document.createElement("tr");
  columns.forEach(column => {
    const th = document.createElement("th");
    th.textContent = column.label;
    row.appendChild(th);
  });
  thead.appendChild(row);
}

export function renderRows(heroes) {
  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";
  heroes.forEach(hero => {
    const tr = document.createElement("tr");
    tr.addEventListener("click", () => {
      openModal(hero);
    });
    columns.forEach(column => {
      const td = document.createElement("td");
      const value = getHeroValue(hero, column.key);
      if (column.key === "image") {
        td.innerHTML = `
          <img
            src="${value}"
            alt="${hero.name}"
            width="50"
          >
        `;
      } else {
        td.textContent = value || "-";
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}