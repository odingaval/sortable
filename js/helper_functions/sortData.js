import { state } from "../state.js";
import { getHeroValue } from "./utils.js";

/**
 * Sorts an array of heroes by the given column key and direction.
 *
 * @param {Array} heroes - The array of hero objects to sort.
 * @returns {Array} - A new sorted array.
 */
export function sortHeroes(heroes) {
    const { sortColumn, sortDirection } = state;

    return [...heroes].sort((a, b) => {
        const valA = getHeroValue(a, sortColumn);
        const valB = getHeroValue(b, sortColumn);

        // Convert to strings for comparison (basic alphabetical sort)
        const strA = (valA ?? "").toString().toLowerCase();
        const strB = (valB ?? "").toString().toLowerCase();

        let result;
        if (strA < strB) result = -1;
        else if (strA > strB) result = 1;
        else result = 0;

        return sortDirection === "asc" ? result : -result;
    });
}
