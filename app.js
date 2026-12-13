const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
const boton = formulario.querySelector(".boton-principal");
 
function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = "mensaje " + tipo;
}
 
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  formulario.classList.add("validado");
 
  if (!formulario.checkValidity()) {
    mostrarMensaje("Revisa los campos marcados en rojo.", "error");
    formulario.querySelector("input:invalid, select:invalid").focus();
    return;
  }
 
  boton.disabled = true;
  boton.textContent = "Enviando...";
  mostrarMensaje("Guardando el registro...", "info");
 
  setTimeout(function () {
    boton.disabled = false;
    boton.textContent = "Registrar nota";
    const curso = document.getElementById("curso").value;
    const semanas = document.getElementById("semanas").value;
    mostrarMensaje("Se ha guardado la nota para el curso " + curso + " de las semanas " + semanas + ".", "exito");
  }, 1500);
});
 
formulario.addEventListener("reset", function (evento) {
  if (!confirm("¿Seguro que quieres borrar todos los datos del formulario?")) {
    evento.preventDefault();
    return;
  }
  formulario.classList.remove("validado");
  mostrarMensaje("Formulario limpio. Puedes empezar de nuevo.", "info");
});