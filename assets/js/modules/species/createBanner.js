import { especies } from "../../../../data/species.js";

export function createBanner() {

    const mainContent = document.querySelector("#main_content_specie");

    if (!mainContent) return;

    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];


    const lowercaseName = especie.scientificName.toLowerCase().replace(/\s+/g, "_");

    mainContent.style.background = `url("../../assets/images/sharks/${lowercaseName}/${especie.imageBanner}")`;
    mainContent.style.backgroundSize = "cover"; 
    mainContent.style.backgroundPosition = "center";
    mainContent.style.backgroundRepeat = "no-repeat";

}