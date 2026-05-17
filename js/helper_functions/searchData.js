import { state } from "../state.js";
import { columns, getHeroValue } from "./utils.js";

/**
 * Filters heroes by a search term across all visible columns (not just name).
 * The search is case-insensitive and matches any column containing the term.
 *
 * @returns {Array} - Filtered array of heroes.
 */
export function filterHeroes() {
    const term = state.searchTerm
        .trim()
        .toLowerCase();

    if (!term) {
        return state.heroes;
    }

    return state.heroes.filter(hero => {
        return columns.some(column => {
            // Skip the image column — it's a URL, not searchable text
            if (column.key === "image") return false;

            const value = getHeroValue(hero, column.key);
            if (value == null || value === "-") return false;

            return value
                .toString()
                .toLowerCase()
                .includes(term);
        });
    });
}

export function setupSearch(render) {
    const input = document.querySelector("#search");
    input.addEventListener("input", event => {
        state.searchTerm = event.target.value;
        state.currentPage = 1;
        render();
    });
}
