import { state } from "./state.js";
import { fetchHeroes } from "./helper_functions/fetchData.js";
import {
  renderHeaders,
  renderRows
} from "./helper_functions/renderTable.js";

function render() {
  renderRows(state.heroes);
}

async function init() {
  state.heroes = await fetchHeroes();
  renderHeaders();
  render();
}

init();