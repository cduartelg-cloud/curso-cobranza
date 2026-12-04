const form = document.querySelector("#registro-form");
const bienvenida = document.querySelector("#bienvenida");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nombre = form.elements.namedItem("nombre").value.trim();
    sessionStorage.setItem("curso-cobranza-nombre", nombre);
    window.location.assign("curso.html");
  });
}

if (bienvenida) {
  const params = new URLSearchParams(window.location.search);
  const nombre = sessionStorage.getItem("curso-cobranza-nombre") || params.get("nombre");

  if (nombre) {
    bienvenida.textContent = `Bienvenido, ${nombre}. Tu capacitacion ha comenzado.`;
  }
}