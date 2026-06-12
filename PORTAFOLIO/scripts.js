// ==================== PROYECTOS ====================
const proyectosInfo = {
    winkart: {
        titulo: "Winkart - Estudio de Pestañas",
        descripcion: "Una artista de pestañas tenía dificultades para gestionar sus citas. Los mensajes se perdían en WhatsApp, las clientas no recordaban sus horarios y el negocio perdía oportunidades. Necesitaba una forma profesional y automática de recibir reservas sin invertir en software caro. Este sitio web resuelve el caos de la gestión de citas manual con un sistema de reservas integrado donde las clientas pueden seleccionar servicio, fecha y hora. Cada reserva se guarda automáticamente en Google Sheets y se notifica por WhatsApp en tiempo real. El diseño elegante transmite confianza y aumenta la tasa de conversión.",
       
        imagenes: [
            "winkart1.png",
             "winkart2.png",
              "winkart3.png",
               "winkart4.png",
                "winkart5.png"
        ],
        enlace: "https://winkartlash.netlify.app/"
    },
    alquileres: {
        titulo: "Alquileres Vedado",
        descripcion: "Los propietarios de apartamentos en El Vedado publicaban sus alquileres en grupos de Facebook, donde la información se perdía rápidamente. Los inquilinos no podían filtrar por precio o habitaciones, y el proceso de búsqueda era frustrante. Este portal inmobiliario resuelve el problema con filtros inteligentes por precio, habitaciones, mascotas y tipo de propiedad. Cada inmueble tiene un modal con información detallada (medidas, baños, capacidad) y varias fotos. El contacto con el propietario es directo por WhatsApp, eliminando intermediarios. Ideal para asociaciones de propietarios o agencias inmobiliarias.",
       
        imagenes: [
            "alquiler1.png",
           "alquiler2.png",
            "alquiler3.png", 
             "alquiler4.png",
            "alquiler5.png"
              
        ],
        enlace: "https://alquiler-vedado.netlify.app/"
    },
    restaurante: {
        titulo: "Alma & Sazón",
        descripcion: "Un restaurante de fusión perdía reservas porque su único método era por teléfono, lo que generaba anotaciones manuales y errores de horario. Además, su menú era un PDF aburrido que no transmitía la experiencia gastronómica. Este sitio web transforma la experiencia del comensal con un menú dinámico por categorías que carga al instante. Cada plato tiene un modal con descripción detallada e ingredientes. El sistema de reservas por WhatsApp permite elegir fecha, hora y número de personas, enviando un mensaje formateado automáticamente. Incluye galería de ambiente y platos destacados. Perfecto para restaurantes que quieren profesionalizar su presencia online.",
       imagenes: [
            "rest1.png",
           "rest3.png",
           "rest4.png",
           "rest5.png",
           "rest6.png",
           "rest7.png"

        ] ,
        enlace: "https://restmexican.netlify.app/"
    },
    skincare: {
        titulo: "Aura Skin - Skincare",
        descripcion: "Una marca de productos naturales de skincare vendía únicamente por redes sociales, lo que dificultaba el seguimiento de pedidos y la organización. Los clientes pedían por mensaje directo, generando desorden y pérdida de ventas. Esta tienda online resuelve el problema con un catálogo completo y filtros por categorías (limpiadores, sérums, hidratantes, protectores solares, mascarillas, accesorios). Cada producto muestra precio, descripción, beneficios y tipo de piel recomendado. El carrito de compras permite agregar, eliminar y modificar cantidades, mostrando el total en tiempo real. Al finalizar, el pedido se envía formateado por WhatsApp al negocio. Ideal para emprendedores de belleza que quieren profesionalizar sus ventas online.",
        
        imagenes: [
            "aura1.png",
             "aura2.png",
              "aura3.png",
               "aura4.png",
               
        ],
        enlace: "https://aura-skinn.netlify.app/"
    },
    excel: {
        titulo: "Excel Pro Business",
        descripcion: "Un instructor de Excel tenía un curso grabado, pero no sabía cómo venderlo online. Los interesados le escribían por WhatsApp, y él perdía horas respondiendo las mismas preguntas. Esta landing page resuelve el problema presentando de forma clara los 5 módulos del programa, la duración total (12 horas) y los beneficios de cada módulo. Incluye un video de muestra gratuito para que el alumno potencial vea la calidad del contenido antes de comprar. El sistema de inscripción por WhatsApp captura nombre, teléfono, email y el curso seleccionado (completo o módulo individual), enviando un mensaje automático y formateado. También incluye testimonios y preguntas frecuentes para eliminar objeciones. Perfecto para profesionales que quieren vender sus conocimientos online.",
        
        imagenes: [
            "excel1.png",
            "excel2.png",
             "excel3.png",
             "excel4.png",
                  "excel5.png", 
      "excel6.png",
        ],
        enlace: "https://excelproyect.netlify.app/"
    }
};

let currentProyecto = null;
let currentPhotoIndex = 0;

// ==================== ABRIR MODAL ====================
function abrirModal(id) {
    currentProyecto = proyectosInfo[id];
    if (!currentProyecto) return;

    currentPhotoIndex = 0;
    actualizarModal();

    const modal = document.getElementById("projectModal");

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}
// ==================== ACTUALIZAR MODAL ====================
function actualizarModal() {
    if (!currentProyecto) return;
    
    document.getElementById("modalTitle").innerText = currentProyecto.titulo;
    document.getElementById("modalDesc").innerText = currentProyecto.descripcion;
    document.getElementById("modalImage").src = currentProyecto.imagenes[currentPhotoIndex];
    document.getElementById("carouselCounter").innerText = `${currentPhotoIndex + 1} / ${currentProyecto.imagenes.length}`;
    document.getElementById("modalLink").href = currentProyecto.enlace;
    
    }
// ==================== FOTOS SIGUIENTE/ANTERIOR ====================
function nextPhoto() {
    if (currentPhotoIndex < currentProyecto.imagenes.length - 1) {
        currentPhotoIndex++;
        actualizarModal();
    }
}

function prevPhoto() {
    if (currentPhotoIndex > 0) {
        currentPhotoIndex--;
        actualizarModal();
    }
}

// ==================== CERRAR MODAL ====================
// ==================== CERRAR MODAL ====================
function cerrarModal() {
    const modal = document.getElementById("projectModal");
    // Simplemente remueve la clase 'show' para ocultarlo con la transición CSS
    modal.classList.remove("show");
    // Reactiva el scroll de la página
    document.body.style.overflow = "auto";
}
// ==================== FORMULARIO CONTACTO ====================
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById("nombreContacto").value;
        const mensaje = document.getElementById("mensajeContacto").value;
        
       const mensajeWhatsApp = `Hola Sheila, soy ${nombre}.

Mi proyecto: ${mensaje}`;
const url = `https://wa.me/5358536942?text=${encodeURIComponent(mensajeWhatsApp)}`;
        const mensajeDiv = document.getElementById("mensajeConfirmacion");
        mensajeDiv.innerHTML = '<p style="color: #F59E0B;">Redirigiendo a WhatsApp...</p>';
        
        setTimeout(() => {
            window.open(url, "_blank");
            contactForm.reset();
            setTimeout(() => {
                mensajeDiv.innerHTML = "";
            }, 5000);
        }, 500);
    });
}

// ==================== CARRUSEL Y MODAL EVENTOS ====================
const modalCloseBtns = document.querySelectorAll(".modal-close");
modalCloseBtns.forEach(btn => {
    btn.addEventListener("click", cerrarModal);
});

window.addEventListener("click", (e) => {
    const modal = document.getElementById("projectModal");
    if (e.target === modal) cerrarModal();
});

const prevBtns = document.querySelectorAll(".prev-btn");
prevBtns.forEach(btn => {
    btn.addEventListener("click", prevPhoto);
});

const nextBtns = document.querySelectorAll(".next-btn");
nextBtns.forEach(btn => {
    btn.addEventListener("click", nextPhoto);
});

// ==================== GRÁFICOS CIRCULARES ====================
const circles = document.querySelectorAll(".circle-about");
circles.forEach(circle => {
    const percent = parseInt(circle.dataset.percent);
    const angle = (percent / 100) * 360;
    circle.style.background = `conic-gradient(#6B21A8 0deg ${angle}deg, #F59E0B ${angle}deg 360deg)`;
});

// ==================== MENÚ MÓVIL ====================
const mobileMenu = document.querySelector(".mobile-menu");
if (mobileMenu) {
    mobileMenu.addEventListener("click", () => {
        const navLinks = document.querySelector(".nav-links");
        if (navLinks.style.display === "flex") {
            navLinks.style.display = "none";
        } else {
            navLinks.style.display = "flex";
            navLinks.style.flexDirection = "column";
            navLinks.style.position = "absolute";
            navLinks.style.top = "70px";
            navLinks.style.left = "0";
            navLinks.style.width = "100%";
            navLinks.style.backgroundColor = "#0A0E1A";
            navLinks.style.padding = "20px";
            navLinks.style.gap = "16px";
            navLinks.style.zIndex = "999";
            navLinks.style.backdropFilter = "blur(10px)";
        }
    });
}

// ==================== SCROLL SUAVE ====================
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
    });
