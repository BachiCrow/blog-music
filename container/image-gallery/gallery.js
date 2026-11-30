
/* ================================
   RETRO IMAGE GALLERY
   Image navigation
================================ */


/* Lista de imágenes */

const GALLERY_IMAGES = [

    "https://bachicrow.github.io/blog-music/image-gallery/images/photo01.jpg",

    "https://bachicrow.github.io/blog-music/image-gallery/images/photo02.jpg",

    "https://bachicrow.github.io/blog-music/image-gallery/images/photo03.jpg"

];


/* Elementos de la galería */

const galleryImage = document.getElementById("gallery-image");

const galleryPrev = document.getElementById("gallery-prev");

const galleryNext = document.getElementById("gallery-next");


/* Imagen actual */

let galleryIndex = 0;


/* Mostrar imagen */

function showGalleryImage(index) {

    galleryImage.src = GALLERY_IMAGES[index];

}


/* Avanzar */

function nextGalleryImage() {

    galleryIndex++;

    if (galleryIndex >= GALLERY_IMAGES.length) {

        galleryIndex = 0;

    }

    showGalleryImage(galleryIndex);

}


/* Retroceder */

function prevGalleryImage() {

    galleryIndex--;

    if (galleryIndex < 0) {

        galleryIndex = GALLERY_IMAGES.length - 1;

    }

    showGalleryImage(galleryIndex);

}


/* Botones */

galleryNext.addEventListener("click", nextGalleryImage);

galleryPrev.addEventListener("click", prevGalleryImage);


/* Imagen inicial */

showGalleryImage(galleryIndex);

