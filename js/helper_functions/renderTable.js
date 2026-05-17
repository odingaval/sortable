import { state } from "../state.js";
import { columns, getHeroValue } from "./utils.js";

/**
 * Returns the sort indicator arrow for a column.
 * Shows ▲ for ascending, ▼ for descending on the active sort column.
 *
 * @param {string} columnKey - The column key to check.
 * @returns {string} - The arrow string or empty string.
 */
function getSortIndicator(columnKey) {
    if (state.sortColumn !== columnKey) return "";
    return state.sortDirection === "asc" ? " ▲" : " ▼";
}

/**
 * Renders clickable table headers with sort indicators.
 * Clicking a header sets state.sortColumn and toggles state.sortDirection
 * on consecutive clicks, then re-renders.
 *
 * @param {Function} render - The render callback to call after sort change.
 */
export function renderHeaders(render) {
    const thead = document.getElementById("head");

    thead.innerHTML = "";

    const row = document.createElement("tr");
    columns.forEach(column => {
        const th = document.createElement("th");
        th.textContent = column.label + getSortIndicator(column.key);
        th.style.cursor = "pointer";

        th.addEventListener("click", () => {
            if (state.sortColumn === column.key) {
                state.sortDirection = state.sortDirection === "asc" ? "desc" : "asc";
            } else {
                state.sortColumn = column.key;
                state.sortDirection = "asc";
            }
            state.currentPage = 1;
            render();
        });

        row.appendChild(th);
    });
    thead.appendChild(row);
}

export function renderRows(heroes) {
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";
    heroes.forEach(hero => {
        const tr = document.createElement("tr");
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
