
/* ================================
   RETRO IMAGE GALLERY
   Image navigation
================================ */


/* Lista de imágenes */

const GALLERY_IMAGES = [

    "https://bachicrow.github.io/blog-music/container/image-gallery/images/9itr4tg.gif",

    "https://bachicrow.github.io/blog-music/container/image-gallery/images/ii7yfd44f.gif",

    "https://bachicrow.github.io/blog-music/container/image-gallery/images/jbigui.gif",

    "https://bachicrow.github.io/blog-music/container/image-gallery/images/uut677hjj.gif",

    "https://bachicrow.github.io/blog-music/container/image-gallery/images/snakes-stims.gif"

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

