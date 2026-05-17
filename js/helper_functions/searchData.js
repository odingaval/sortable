import { state } from "./state.js";

export function filterHeroes() {
  if (!state.searchTerm) {
    return state.heroes;
  }
  return state.heroes.filter(hero => {
    return hero.name
      .toLowerCase()
      .includes(state.searchTerm.toLowerCase());
  });
}

