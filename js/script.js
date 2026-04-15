

// Seleccionamos solo los slides que tienen una imagen adentro
const interactiveSlides = document.querySelectorAll('.slide img');

interactiveSlides.forEach(img => {
    const slide = img.parentElement; // Obtenemos el div .slide
    
    slide.addEventListener('click', () => {
        // Limpiamos todos
        document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
        
        // Activamos el actual
        slide.classList.add('active');
    });
});

//activacion de las secciones de las slides
document.addEventListener("DOMContentLoaded", () => {
    // Seleccionamos solo los slides que tienen contenido (del 2do al 4to)
    const interactiveSlides = document.querySelectorAll('.slide:not(:first-child):not(:last-child)');
    
    // Mapeo manual para asegurar precisión técnica
    const sectionIds = ["servicios", "proyectos", "cotizar"];

    interactiveSlides.forEach((slide, index) => {
        slide.addEventListener('click', () => {
            // 1. Manejo visual de los slides
            document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
            slide.classList.add('active');

            // 2. Navegación hacia la sección correspondiente
            const targetId = sectionIds[index];
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                // Desplazamiento suave (Smooth Scroll)
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
