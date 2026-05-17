import { state } from "../state.js";
import { getHeroValue } from "./utils.js";

/**
 * Extracts a numeric value from a string like "78 kg" or "180 cm".
 * Returns NaN if no number can be parsed.
 *
 * @param {*} value - The value to parse.
 * @returns {number}
 */
function parseNumeric(value) {
    if (value == null) return NaN;
    const str = value.toString().trim();
    const match = str.match(/[\d.]+/);
    return match ? parseFloat(match[0]) : NaN;
}

/**
 * Determines if a column should be sorted numerically.
 */
const numericColumns = new Set([
    "intelligence", "strength", "speed", "durability", "power", "combat",
    "height", "weight"
]);

/**
 * Sorts an array of heroes by the given column key and direction.
 *
 * @param {Array} heroes - The array of hero objects to sort.
 * @returns {Array} - A new sorted array.
 */
export function sortHeroes(heroes) {
    const { sortColumn, sortDirection } = state;
    const isNumeric = numericColumns.has(sortColumn);

    return [...heroes].sort((a, b) => {
        const valA = getHeroValue(a, sortColumn);
        const valB = getHeroValue(b, sortColumn);

        let result;

        if (isNumeric) {
            const numA = parseNumeric(valA);
            const numB = parseNumeric(valB);
            result = numA - numB;
            // Handle NaN comparisons
            if (isNaN(result)) result = isNaN(numA) ? 1 : -1;
        } else {
            const strA = (valA ?? "").toString().toLowerCase();
            const strB = (valB ?? "").toString().toLowerCase();

            if (strA < strB) result = -1;
            else if (strA > strB) result = 1;
            else result = 0;
        }

        return sortDirection === "asc" ? result : -result;
    });
}
