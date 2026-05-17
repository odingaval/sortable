import { columns, getHeroValue } from "./utils.js";
import { openModal } from "./modal.js";
import { state } from "../state.js";

export function renderHeaders() {
    const thead = document.getElementById("head");

    thead.innerHTML = "";

    const row = document.createElement("tr");
    columns.forEach(column => {
        const th = document.createElement("th");
        th.textContent = column.label;
        th.dataset.key = column.key;

        // Icon column is not sortable
        if (column.key !== "image") {
            th.classList.add("sortable");

            // If this is the active sorted column, add indicators
            if (column.key === state.sortColumn) {
                th.classList.add("sort-active");
                th.classList.add(`sort-${state.sortDirection}`);
            }
        }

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

                // Add dynamic alignment classes for standards-compliant styling
                if (column.key === "alignment" && value) {
                    td.classList.add(`alignment-${value.toLowerCase()}`);
                }
            }
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
}
