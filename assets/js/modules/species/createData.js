import { especies } from "../../../../data/species.js";


export function createData() {

    const specie_data = document.getElementById("specie_data");

    if (!specie_data) return;


    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];

    specie_data.innerHTML = `
        <div class="data_info">
            <p> COMPRIMENTO MÁX</p>
            <h3 class="comprimento_max">${especie.size.maxLength} m</h3>
            <p class="peso_max">até ${especie.size.maxWeight} Kg</p>
        </div>
        <div class="data_info">
            <p> VELOCIDADE MÁX</p>
            <h3 class="velocidade_max">${especie.speed.max} Km/h</h3>
            <p>${especie.speed.note}</p>
        </div>
        <div class="data_info">
            <p> PROFUNDIDADE MÁX</p>
            <h3 class="profundidade_max">${especie.depth.max} m</h3>
            <p class="zona_profundidade">${especie.depth.zone}</p>
        </div>
        <div class="data_info">
            <p> EXPECTATIVA DE VIDA</p>
            <h3 class="expectativa_vida">${especie.lifespan.average} anos</h3>
            <p>aproximadamente</p>
        </div>
        
    `;
}