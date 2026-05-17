import { state } from "./state.js";
import { fetchHeroes } from "./helper_functions/fetchData.js";
import { paginateData } from "./helper_functions/paginateData.js";
import { sortHeroes } from "./helper_functions/sortData.js";
import { setupModal } from "./helper_functions/modal.js";
import {
    filterHeroes,
    setupSearch
} from "./helper_functions/searchData.js";
import {
    renderHeaders,
    renderRows
} from "./helper_functions/renderTable.js";

function pushUrlState() {
    const params = new URLSearchParams();
    if (state.searchTerm) params.set("search", state.searchTerm);
    if (state.sortColumn !== "name") params.set("sort", state.sortColumn);
    if (state.sortDirection !== "asc") params.set("dir", state.sortDirection);
    if (state.currentPage !== 1) params.set("page", state.currentPage);
    if (state.pageSize !== 20 && state.pageSize !== "20") params.set("size", state.pageSize);

    const newUrl = params.toString() ? `?${params.toString()}` : window.location.pathname;
    window.history.replaceState(null, "", newUrl);
}

function parseUrlState() {
    const params = new URLSearchParams(window.location.search);
    if (params.has("search")) state.searchTerm = params.get("search");
    if (params.has("sort")) state.sortColumn = params.get("sort");
    if (params.has("dir")) state.sortDirection = params.get("dir");
    if (params.has("page")) state.currentPage = parseInt(params.get("page"), 10) || 1;
    if (params.has("size")) state.pageSize = params.get("size");

    // Sync UI immediately
    const searchInput = document.querySelector("#search");
    if (searchInput && state.searchTerm) searchInput.value = state.searchTerm;

    const sizeSelect = document.querySelector("#page-size");
    if (sizeSelect && state.pageSize) sizeSelect.value = state.pageSize;
}

function updatePaginationUI(filteredHeroes) {
    const pageInfo = document.getElementById("page-info");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");

    if (state.pageSize === 'all' || filteredHeroes.length === 0) {
        pageInfo.textContent = filteredHeroes.length === 0 ? 'No results' : 'All heroes';
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return;
    }

    const totalPages = Math.ceil(filteredHeroes.length / parseInt(state.pageSize, 10));

    if (state.currentPage > totalPages) {
        state.currentPage = totalPages || 1;
    }

    pageInfo.textContent = `Page ${state.currentPage} of ${totalPages}`;
    prevBtn.disabled = state.currentPage <= 1;
    nextBtn.disabled = state.currentPage >= totalPages;
}

function render() {
    const filteredHeroes = filterHeroes();
    const sortedHeroes = sortHeroes(filteredHeroes);
    const chunk = paginateData(sortedHeroes, state.pageSize, state.currentPage);
    renderHeaders();
    renderRows(chunk);
    updatePaginationUI(filteredHeroes);
    pushUrlState();
}

function setupEventListeners() {
    document.getElementById("next").addEventListener("click", () => {
        const filteredHeroes = filterHeroes();
        const totalPages = Math.ceil(filteredHeroes.length / parseInt(state.pageSize, 10));
        if (state.currentPage < totalPages) {
            state.currentPage++;
            render();
        }
    });

    document.getElementById("prev").addEventListener("click", () => {
        if (state.currentPage > 1) {
            state.currentPage--;
            render();
        }
    });

    document.getElementById("page-size").addEventListener("change", (e) => {
        state.pageSize = e.target.value;
        state.currentPage = 1;
        render();
    });

    // Table header click event listener for sorting (event delegation)
    document.getElementById("head").addEventListener("click", (e) => {
        const th = e.target.closest("th");
        if (!th || !th.classList.contains("sortable")) return;

        const key = th.dataset.key;
        if (!key) return;

        if (state.sortColumn === key) {
            state.sortDirection = state.sortDirection === "asc" ? "desc" : "asc";
        } else {
            state.sortColumn = key;
            state.sortDirection = "asc";
        }

        state.currentPage = 1;
        render();
    });

    // Listen for browser back/forward buttons
    window.addEventListener("popstate", () => {
        parseUrlState();
        render();
    });
}

async function init() {
    state.heroes = await fetchHeroes();
    parseUrlState();
    setupModal();
    renderHeaders();
    setupSearch(render);
    setupEventListeners();
    render();
}

init();
