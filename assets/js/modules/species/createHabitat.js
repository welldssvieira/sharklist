import { especies } from "../../../../data/species.js";

export function createHabitat() {

    const informations_cards = document.querySelectorAll(".informations_cards.habits");

    if (!informations_cards.length) return;

    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];

    informations_cards.forEach(card => {

        card.innerHTML = `
            <div class="information_container">

                <div class="information_header">
                    <h3>HABITAT</h3>
                    <p class="habitat_info">
                        ${especie.habitat.description}
                    </p>
                </div>

                <div class="tags habitat">
                    ${especie.habitat.environments.map(tag => `
                        <span class="tag">${tag}</span>
                    `).join("")}
                </div>

            </div>

            <div class="information_container">

                <div class="information_header">
                    <h3>DISTRIBUIÇÃO GEOGRÁFICA</h3>
                    <p class="specie_distribution geographic">
                        ${especie.distribution.description}
                    </p>
                </div>

                <div class="tags distribuicao">
                    ${especie.distribution.regions.map(region => `
                        <span class="tag">${region}</span>
                    `).join("")}
                </div>

            </div>
        `;
    });
}