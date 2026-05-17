import { state } from "../state.js";

export function renderModal() {
  const hero = state.selectedHero;
  const modalBody =
    document.querySelector("#modal-body");
  modalBody.innerHTML = `

    <img
      src="${hero.images.lg}"
      alt="${hero.name}"
    >

    <h2>${hero.name}</h2>

    <h3>Appearance</h3>

    <p>
      <strong>Race:</strong>
      ${hero.appearance.race}
    </p>

    <p>
      <strong>Gender:</strong>
      ${hero.appearance.gender}
    </p>

    <p>
      <strong>Height:</strong>
      ${hero.appearance.height[1]}
    </p>

    <p>
      <strong>Weight:</strong>
      ${hero.appearance.weight[1]}
    </p>

    <h3>Powerstats</h3>
    <div class="powerstats">
    <p>
      Intelligence:
      ${hero.powerstats.intelligence}
    </p>

    <p>
      Strength:
      ${hero.powerstats.strength}
    </p>

    <p>
      Speed:
      ${hero.powerstats.speed}
    </p>

    <p>
      Durability:
      ${hero.powerstats.durability}
    </p>

    <p>
      Power:
      ${hero.powerstats.power}
    </p>

    <p>
      Combat:
      ${hero.powerstats.combat}
    </p>
  </div>`;
}

// close modal
export function closeModal() {
  state.selectedHero = null;
  document
    .querySelector("#modal")
    .classList.add("hidden");
}

// logic
export function setupModal() {
  const closeBtn =
    document.querySelector("#close-modal");
  closeBtn.addEventListener("click", closeModal);
  // close when clicking outside
  document
    .querySelector("#modal")
    .addEventListener("click", event => {
      if (event.target.id === "modal") {
        closeModal();
      }
    });
}

// open modal
export function openModal(hero) {
  state.selectedHero = hero;
  renderModal();
  document
    .querySelector("#modal")
    .classList.remove("hidden");
}
