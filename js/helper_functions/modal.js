import { state } from "../state.js";

export function renderModal() {
  const hero = state.selectedHero;
  const modalBody =
    document.querySelector("#modal-body");
  modalBody.innerHTML = `

    <div class="hero-image-panel">
        <img
        src="${hero.images.lg}"
        alt="${hero.name}"
        >

        <h2 class="hero-name">${hero.name}</h2>
    </div>

    <h2 class="hero-section-title">Appearance</h2>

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

    <h2 class="hero-section-title">Powerstats</h2>
    <div class="hero-info-panel">

    <p class="hero-stat-label">
      Intelligence:
      <span class="hero-stat-value">${hero.powerstats.intelligence}</span>
    </p>

    <p class="hero-stat-label">
      Strength:
      <span class="hero-stat-value">${hero.powerstats.strength}</span>
    </p>

    <p class="hero-stat-label">
      Speed:
      <span class="hero-stat-value">${hero.powerstats.speed}</span>
    </p>

    <p class="hero-stat-label">
      Durability:
      <span class="hero-stat-value">${hero.powerstats.durability}</span>
    </p>

    <p class="hero-stat-label">
      Power:
      <span class="hero-stat-value">${hero.powerstats.power}</span>
    </p>

    <p class="hero-stat-label">
      Combat:
      <span class="hero-stat-value">${hero.powerstats.combat}</span>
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
