import { especies } from "../../../../data/species.js";


export function createVision() {

    const vision = document.getElementById("vision_specie");

    if (!vision) return;


    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];


    if (!especie) return;

    vision.innerHTML = `
        <div class="specie_description">
            <h2>Visão Geral</h2>
            <p class="visao_geral">${especie.overview}</p>
        </div>

        <div class="specie_distribution">
            <h2>DISTRIBUIÇÃO PELO GLOBO</h2>
            <img class="specie_map" src="${especie.imageMap}" alt="Mapa de distribuição do ${especie.name}">
            <div class="specie_dustribution_status">
                <span class="point"></span>
                <p>Presença confirmada</p>
            </div>
        </div>
        
    `;
}