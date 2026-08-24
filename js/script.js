// =========================================
// MENÚ RESPONSIVE
// =========================================

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {

    menuBtn.addEventListener("click", function () {

        menu.classList.toggle("mostrar");

    });

}


// =========================================
// CERRAR MENÚ AL HACER CLICK EN UN ENLACE
// =========================================

const enlacesMenu = document.querySelectorAll(".menu a");

enlacesMenu.forEach(function (enlace) {

    enlace.addEventListener("click", function () {

        if (menu) {

            menu.classList.remove("mostrar");

        }

    });

});


// =========================================
// FORMULARIO
// =========================================

const formulario =
    document.getElementById("formContacto");

const mensajeFormulario =
    document.getElementById("mensajeFormulario");


if (formulario) {

    formulario.addEventListener("submit", function (evento) {

        // Evitamos que el formulario recargue la página
        evento.preventDefault();


        // Obtenemos los datos del formulario

        const nombre =
            document.getElementById("nombre").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const mensaje =
            document.getElementById("mensaje").value.trim();


        // =========================================
        // VALIDAR NOMBRE
        // =========================================

        if (nombre === "") {

            mensajeFormulario.textContent =
                "Por favor, ingresá tu nombre.";

            mensajeFormulario.style.color =
                "#E51B2A";

            return;

        }


        // =========================================
        // VALIDAR EMAIL
        // =========================================

        if (!email.includes("@")) {

            mensajeFormulario.textContent =
                "Por favor, ingresá un email válido.";

            mensajeFormulario.style.color =
                "#E51B2A";

            return;

        }


        // =========================================
        // VALIDAR MENSAJE
        // =========================================

        if (mensaje.length < 10) {

            mensajeFormulario.textContent =
                "El mensaje debe tener al menos 10 caracteres.";

            mensajeFormulario.style.color =
                "#E51B2A";

            return;

        }


        // =========================================
        // MENSAJE CORRECTO
        // =========================================

        mensajeFormulario.textContent =
            "¡Gracias " + nombre +
            "! Recibimos tu mensaje.";


        mensajeFormulario.style.color =
            "#799B16";


        // Limpiamos el formulario

        formulario.reset();

    });

}
// =========================================
// BOTÓN PARA VOLVER ARRIBA
// =========================================

const botonArriba = document.createElement("button");

botonArriba.textContent = "↑";

botonArriba.classList.add("volver-arriba");

document.body.appendChild(botonArriba);


// Mostrar el botón cuando bajamos por la página

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        botonArriba.classList.add("mostrar");

    } else {

        botonArriba.classList.remove("mostrar");

    }

});


// Volver arriba al hacer clic

botonArriba.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});