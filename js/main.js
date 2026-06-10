// ========================================================
// 1. EFECTOS ATMOSFÉRICOS DE TERROR (Estática y Glitch)
// ========================================================
const titulo = document.getElementById('glitch-title');
const body = document.body;

function efectosTerror() {
    const random = Math.random();

    // Parpadeo sutil del título (Flicker)
    if (random > 0.90) {
        titulo.style.opacity = '0.2';
        setTimeout(() => { 
            titulo.style.opacity = '1'; 
        }, 60);
    }

    // Desplazamiento del título (Glitch de movimiento de frecuencias)
    if (random > 0.96) {
        titulo.style.transform = `translate(${Math.random() * 8 - 4}px, ${Math.random() * 4 - 2}px)`;
        setTimeout(() => { 
            titulo.style.transform = 'translate(0, 0)'; 
        }, 50);
    }

    // Interferencia de brillo en toda la pantalla (Bajones de luz ambientales)
    if (random > 0.98) {
        body.style.filter = 'brightness(1.4) contrast(1.2)';
        setTimeout(() => { 
            body.style.filter = 'none'; 
        }, 40);
    }
}

// Ejecuta el bucle de efectos constantemente cada 150 milisegundos
setInterval(efectosTerror, 150);


// ========================================================
// 2. LÓGICA DEL LIGHTBOX (Agrandar imágenes de la galería)
// ========================================================

// Seleccionamos los elementos de la ventana flotante
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTexto = document.getElementById('lightbox-texto');
const botonCerrar = document.getElementById('lightbox-cerrar');

// Buscamos todas las imágenes dentro de los bloques de la galería
const imagenesGaleria = document.querySelectorAll('.galeria-item img');

// Escuchamos el clic en cada una de las imágenes
imagenesGaleria.forEach(imagen => {
    imagen.addEventListener('click', () => {
        lightbox.classList.add('lightbox-visible'); // Muestra el contenedor usando CSS
        lightboxImg.src = imagen.src;               // Clona la ruta de la imagen seleccionada
        lightboxTexto.innerText = imagen.alt;       // Inyecta el texto alternativo (alt) como pie de foto
    });
});

// Función para cerrar la ventana grande al darle a la 'X'
botonCerrar.addEventListener('click', () => {
    lightbox.classList.remove('lightbox-visible');
});

// Extra: Si hacen clic en el fondo oscuro (fuera de la foto), también se cierra
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('lightbox-visible');
    }
});