import { state } from "../state.js";
import { columns, getHeroValue } from "./utils.js";

/**
 * Parses a search term into structured operators or a plain text search.
 *
 * Supported syntax:
 *   include:term        — rows where any field contains "term"
 *   exclude:term        — rows where no field contains "term"
 *   gt:column:value     — rows where column > value (numeric)
 *   lt:column:value     — rows where column < value (numeric)
 *   eq:column:value     — rows where column == value (numeric)
 *   neq:column:value    — rows where column != value (numeric)
 *   plain text          — rows where any field contains the text
 *
 * Column names for operators are case-insensitive and match the column label
 * (e.g. "weight", "height", "intelligence", "strength").
 *
 * @param {string} raw - The raw search input string.
 * @returns {Object} - Parsed search descriptor.
 */
function parseSearch(raw) {
    const term = raw.trim();
    if (!term) return { type: "none" };

    // Match operator patterns
    const operatorMatch = term.match(/^(include|exclude|gt|lt|eq|neq):(.+)/i);
    if (!operatorMatch) {
        return { type: "include", value: term.toLowerCase() };
    }

    const op = operatorMatch[1].toLowerCase();
    const rest = operatorMatch[2];

    // include:term / exclude:term — string operators on all fields
    if (op === "include" || op === "exclude") {
        return { type: op, value: rest.toLowerCase() };
    }

    // gt:column:value / lt:column:value / eq:column:value / neq:column:value
    const numMatch = rest.match(/^([^:]+):(.+)/);
    if (!numMatch) {
        // Fallback: treat as plain text search
        return { type: "include", value: term.toLowerCase() };
    }

    const colName = numMatch[1].toLowerCase().trim();
    const numValue = parseFloat(numMatch[2]);

    if (isNaN(numValue)) {
        return { type: "include", value: term.toLowerCase() };
    }

    // Find the matching column key
    const col = columns.find(c =>
        c.label.toLowerCase() === colName || c.key.toLowerCase() === colName
    );

    if (!col) {
        return { type: "include", value: term.toLowerCase() };
    }

    return { type: op, column: col.key, value: numValue };
}

/**
 * Extracts a numeric value from a hero field value (e.g. "78 kg" → 78).
 */
function extractNumber(value) {
    if (value == null || value === "-" || value === "") return NaN;
    const match = value.toString().match(/[\d.]+/);
    return match ? parseFloat(match[0]) : NaN;
}

/**
 * Filters heroes based on the current search term, supporting operators.
 *
 * @returns {Array} - Filtered array of heroes.
 */
export function filterHeroes() {
    const search = parseSearch(state.searchTerm);

    if (search.type === "none") {
        return state.heroes;
    }

    return state.heroes.filter(hero => {
        switch (search.type) {
            case "include":
                return columns.some(column => {
                    if (column.key === "image") return false;
                    const val = getHeroValue(hero, column.key);
                    if (val == null || val === "-") return false;
                    return val.toString().toLowerCase().includes(search.value);
                });

            case "exclude":
                return !columns.some(column => {
                    if (column.key === "image") return false;
                    const val = getHeroValue(hero, column.key);
                    if (val == null || val === "-") return false;
                    return val.toString().toLowerCase().includes(search.value);
                });

            case "gt": {
                const val = extractNumber(getHeroValue(hero, search.column));
                return !isNaN(val) && val > search.value;
            }

            case "lt": {
                const val = extractNumber(getHeroValue(hero, search.column));
                return !isNaN(val) && val < search.value;
            }

            case "eq": {
                const val = extractNumber(getHeroValue(hero, search.column));
                return !isNaN(val) && val === search.value;
            }

            case "neq": {
                const val = extractNumber(getHeroValue(hero, search.column));
                return !isNaN(val) && val !== search.value;
            }

            default:
                return true;
        }
    });
}

function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

export function setupSearch(render) {
    const input = document.querySelector("#search");

    const handleInput = debounce((event) => {
        state.searchTerm = event.target.value;
        state.currentPage = 1;
        render();
    }, 250); // 250ms debounce for better performance while typing

    input.addEventListener("input", handleInput);
}
