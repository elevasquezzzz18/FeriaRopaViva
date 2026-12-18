const botonMenu = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu-principal");

if (botonMenu && menu) {
  botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });

  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menu.classList.remove("abierto");
      botonMenu.setAttribute("aria-expanded", "false");
      botonMenu.setAttribute("aria-label", "Abrir menú");
    });
  });
}


const formulario = document.getElementById("form-inscripcion");
const mensaje = document.getElementById("mensaje-confirmacion");

if (formulario && mensaje) {
  formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const actividad = document.getElementById("actividad").value;

    mensaje.textContent = `¡Listo, ${nombre}! Tu inscripción simulada a "${actividad}" quedó registrada.`;
    mensaje.hidden = false;
    formulario.reset();
  });
}