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
}

async function init() {
  state.heroes = await fetchHeroes();
  setupModal();
  renderHeaders();
  setupSearch(render);
  setupEventListeners();
  render();
}

init();
