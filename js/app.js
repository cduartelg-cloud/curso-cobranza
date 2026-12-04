const form = document.querySelector("#registro-form");
const bienvenida = document.querySelector("#bienvenida");
const evaluacionForm = document.querySelector("#evaluacion-form");
const evaluacionBienvenida = document.querySelector("#evaluacion-bienvenida");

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

if (evaluacionBienvenida) {
  const nombre = sessionStorage.getItem("curso-cobranza-nombre");

  if (nombre) {
    evaluacionBienvenida.textContent = `Evaluacion para ${nombre}.`;
  }
}

if (evaluacionForm) {
  evaluacionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let correctas = 0;
    evaluacionForm.querySelectorAll("fieldset").forEach((pregunta) => {
      const respuesta = pregunta.querySelector("input[type=radio]:checked");

      if (respuesta && respuesta.value === pregunta.dataset.correct) {
        correctas += 1;
      }
    });

    const aprobada = correctas >= 2;
    sessionStorage.setItem("curso-cobranza-evaluacion-completada", String(aprobada));
    sessionStorage.setItem("curso-cobranza-evaluacion-puntaje", String(correctas));

    const resultado = document.querySelector("#resultado-evaluacion");
    resultado.textContent = aprobada
      ? `Aprobado: obtuviste ${correctas} de 3 respuestas correctas.`
      : `Aun no aprobaste: obtuviste ${correctas} de 3. Revisa la capacitacion e intenta de nuevo.`;
  });
}