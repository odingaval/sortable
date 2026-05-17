import { state } from "./state.js";
import { fetchHeroes } from "./helper_functions/fetchData.js";
import { paginateData } from "./helper_functions/paginateData.js";
import {
  renderHeaders,
  renderRows
} from "./helper_functions/renderTable.js";

function updatePaginationUI() {
  const pageInfo = document.getElementById("page-info");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  
  if (state.pageSize === 'all' || state.heroes.length === 0) {
      pageInfo.textContent = `All heroes`;
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
  }
  
  const totalPages = Math.ceil(state.heroes.length / parseInt(state.pageSize, 10));
  pageInfo.textContent = `Page ${state.currentPage} of ${totalPages}`;
  
  prevBtn.disabled = state.currentPage <= 1;
  nextBtn.disabled = state.currentPage >= totalPages;
}

function render() {
  const chunk = paginateData(state.heroes, state.pageSize, state.currentPage);
  renderRows(chunk);
  updatePaginationUI();
}

function setupEventListeners() {
  document.getElementById("next").addEventListener("click", () => {
    const totalPages = Math.ceil(state.heroes.length / parseInt(state.pageSize, 10));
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
    state.currentPage = 1; // Reset to page 1 on resize
    render();
  });
}

async function init() {
  state.heroes = await fetchHeroes();
  renderHeaders();
  setupEventListeners();
  render();
}

init();