import { especies } from "../../../../data/species.js";

export function createCuriosities() {

    const curiosities_containers = document.querySelectorAll(".curiosities_containers");

    if (!curiosities_containers.length) return;

    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];

    if (!especie) return;

    curiosities_containers.forEach(container => {

        container.innerHTML = especie.facts.map((fact, index) => `
            <div class="curiosity_container">

                <div class="curiosity_count">
                    <span class="curiosity_number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>
                </div>

                <div class="curiosity_content">
                    <h1>${fact.title}</h1>
                    <p>${fact.description}</p>
                </div>

            </div>
        `).join("");

    });
}