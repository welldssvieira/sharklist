import { especies } from "../../../../data/species.js";


export function createSpecie() {

    const specieContainer = document.getElementById("header_specie");

    if (!specieContainer) return;

    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];

    specieContainer.innerHTML = `
        <div class="specie_order_family">
            <p class="order">${especie.order}</p>
            <span class="point"></span>
            <p class="family">${especie.family}</p>
        </div>

        <div class="specie_name">
            <h1 class="nome_comum">${especie.name}</h1>
            <h2 class="nome_cientifico">${especie.scientificName}</h2>
        </div>

        <div class="badge_status">
            <span class="badge">
                IUCN ${especie.iucn.status}
            </span>

            <p class="status_conservacao">
                ${especie.iucn.label}
            </p>
        </div>
    `;
}