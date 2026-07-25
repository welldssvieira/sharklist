import { especies } from "../../../../data/species.js";

export function createAlimentation() {

    const informationAlimentation = document.querySelector(".information_container.alimentacao");

    if (!informationAlimentation) return;

    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];

    if (!especie) return;

    informationAlimentation.innerHTML = `
        <div class="information_header">
            <h3>DIETA PRINCIPAL</h3>

            <p class="alimentacao_info">
                ${especie.diet.description}
            </p>
        </div>

        <div class="tags alimentacao">
            ${especie.diet.foods.map(food => `
                <span class="tag">${food}</span>
            `).join("")}
        </div>
    `;
}