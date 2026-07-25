import { especies } from "../../../../data/species.js";

export function createTaxonomy() {

    const specie_taxonomy = document.getElementById("specie_taxonomy");

    if (!specie_taxonomy) return;


    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];


    specie_taxonomy.innerHTML = `
            <tbody>
                <tr>
                    <td>NOME COMUM</td>
                    <td class="nome_comum">${especie.name}</td>
                </tr>
                <tr>
                    <td>NOME CIENTÍFICO</td>
                    <td class="nome_cientifico">${especie.scientificName}</td>
                </tr>
                <tr>
                    <td>Família</td>
                    <td class="family">${especie.family}</td>
                </tr>
                <tr>
                    <td>ORDEM</td>
                    <td class="order">${especie.order}</td>
                </tr>

                <tr>
                    <td>CLASSE</td>
                    <td class="class">${especie.class}</td>
                </tr>
                <tr>
                    <td>CMS</td>
                    <td class="cms">${especie.cms.appendix}</td>
                </tr>
            </tbody>
    `;
}