// Seleccionamos los elementos del HTML
const botonAbrir = document.getElementById("abrirMensaje");
const botonVolver = document.getElementById("volverInicio");
const ventana = document.getElementById("ventana");

// Creamos la función para abrir la ventana
function abrirVentana() {
    ventana.style.display = "flex";
}

// Creamos la función para volver al inicio
function cerrarVentana() {
    ventana.style.display = "none";
}

// Indicamos cuándo se ejecutan las funciones
botonAbrir.addEventListener("click", abrirVentana);
botonVolver.addEventListener("click", cerrarVentana);