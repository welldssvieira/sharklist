import { especies } from "../../../../data/species.js";


export function createReproduction() {

    const tableContainer = document.getElementsByClassName("information_table");

    if (!tableContainer) return;


    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];

    tableContainer.innerHTML = `            
                <tbody>
                    <tr>
                        <td>TIPO DE REPRODUÇÃO</td>
                        <td class="tipoReproducao">${especie.reproduction.type}</td>
                    </tr>
                    <tr>
                        <td>PERÍODO DE GESTAÇÃO</td>
                        <td class="periodoGestacao">${especie.reproduction.gestation}</td>
                    </tr>
                    <tr>
                        <td>QUANTIDADE DE FILHOTES</td>
                        <td class="quantidadeFilhotes">${especie.reproduction.offspring}</td>
                    </tr>
                    <tr>
                        <td>INTERVALO GESTACIONAL</td>
                        <td class="intervaloGestacional">${especie.reproduction.interval}</td>
                    </tr>

                    <tr>
                        <td>MATURIDADE SEX. MACHO</td>
                        <td class="maturidadeSexualMacho">${especie.reproduction.malematurity}</td>
                    </tr>
                    <tr>
                        <td>MATURIDADE SEX. FÊMEA</td>
                        <td class="maturidadeSexualFemea">${especie.reproduction.femalematurity}</td>
                    </tr>
                </tbody>
    `;
}