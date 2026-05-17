import { state } from "./state.js";
import { fetchHeroes } from "./helper_functions/fetchData.js";
import {
  renderHeaders,
  renderRows
} from "./helper_functions/renderTable.js";
import {
  filterHeroes,
  setupSearch
} from "./helper_functions/searchData.js";


function render() {
  const filteredHeroes = filterHeroes();
  renderRows(filteredHeroes);
}

async function init() {
  state.heroes = await fetchHeroes();
  renderHeaders();
  setupSearch(render);
  render();
}

init();