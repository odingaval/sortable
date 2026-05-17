import { state } from "../state.js";
import { getHeroValue } from "./utils.js";

/**
 * Checks if a value is considered "missing" (null, undefined, empty, or "-").
 *
 * @param {*} value - The value to check.
 * @returns {boolean}
 */
function isMissing(value) {
    return value == null || value === "" || value === "-" || value === "null";
}

/**
 * Extracts a numeric value from a string like "78 kg" or "180 cm".
 * Returns NaN if no number can be parsed.
 *
 * @param {*} value - The value to parse.
 * @returns {number}
 */
function parseNumeric(value) {
    if (isMissing(value)) return NaN;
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
 * Missing values are always sorted last, regardless of sort direction.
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

        const missingA = isMissing(valA);
        const missingB = isMissing(valB);

        // Missing values always go last, regardless of sort direction
        if (missingA && missingB) return 0;
        if (missingA) return 1;
        if (missingB) return -1;

        let result;

        if (isNumeric) {
            const numA = parseNumeric(valA);
            const numB = parseNumeric(valB);

            // Handle NaN (unparseable but non-missing) — treat as missing
            const nanA = isNaN(numA);
            const nanB = isNaN(numB);
            if (nanA && nanB) return 0;
            if (nanA) return 1;
            if (nanB) return -1;

            result = numA - numB;
        } else {
            const strA = valA.toString().toLowerCase();
            const strB = valB.toString().toLowerCase();

            if (strA < strB) result = -1;
            else if (strA > strB) result = 1;
            else result = 0;
        }

        return sortDirection === "asc" ? result : -result;
    });
}
