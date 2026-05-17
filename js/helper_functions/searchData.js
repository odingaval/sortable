import { state } from "../state.js";

export function filterHeroes() {
    const term = state.searchTerm
        .trim()
        .toLowerCase();

    if (!term) {
        return state.heroes;
    }

    return state.heroes.filter(hero => {
        return hero.name
            .toLowerCase()
            .includes(term);
    });
}

export function setupSearch(render) {
    const input = document.querySelector("#search");
    input.addEventListener("input", event => {
        state.searchTerm = event.target.value;
        state.currentPage = 1; // Reset to page 1 on new search
        render();
    });
}
