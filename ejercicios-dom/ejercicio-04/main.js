//1.1
const botonDeClick = document.querySelector("#btnToClick");

botonDeClick.addEventListener("click", (evento) => {
  console.log("Información del evento click:", evento);
});

//1.2
const inputFocus = document.querySelector(".focus");

inputFocus.addEventListener("focus", (evento) => {
  console.log("Has hecho focus. El valor del input es:", evento.target.value);
});

//1.3
const inputDeValor = document.querySelector(".value");

inputDeValor.addEventListener("input", (evento) => {
  console.log("Estás escribiendo. El valor actual es:", evento.target.value);
});