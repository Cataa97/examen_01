function alertaBienvenida() {
  alert("Bienvenido a la tienda de flores");
}

document
  .getElementById("enlace-flores")
  .addEventListener("mouseover", function () {
    cambiarEnlace();
  });

function cambiarEnlace() {
  let enlace = document.getElementById("enlace-flores");
  enlace.innerText = "Envía Bouquets";
}

function desaparecerBoton(idDelBoton) {
  let botonAELiminar = document.getElementById(idDelBoton);
  botonAELiminar.remove();
}
