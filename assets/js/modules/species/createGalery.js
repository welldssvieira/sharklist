import { especies } from "../../../../data/species.js";
export function createGallery() {

    const specieId = localStorage.getItem("especieId");

    const especie = especies[specieId];

    if (!especie) return;


    const gallery_total = document.querySelector("#gallery_total");
console.log(gallery_total);
console.log(especie.media.total);
    if (gallery_total) {
      gallery_total.textContent = `${especie.media.images.length} mídias disponíveis`;
    }

    const gallery_images = document.querySelector("#gallery_images");

    if (!gallery_images) return;

    gallery_images.innerHTML = especie.media.images.map(image => `
        <img 
            src="../../${image}" 
            alt="Imagem do ${especie.name}"
        >
    `).join("");

}