//1.1
const botonShowme = document.querySelector(".showme");
console.log("El botón es:", botonShowme);

//1.2
const tituloPillado = document.querySelector("#pillado");
console.log("El h1 es:", tituloPillado);

//1.3
const todosLosParrafos = document.querySelectorAll("p");
console.log("Todos los párrafos:", todosLosParrafos);

//1.4
const todosLosPokemon = document.querySelectorAll(".pokemon");
console.log("Todos los pokemon:", todosLosPokemon);

//1.5
const elementosTestMe = document.querySelectorAll('[data-function="testMe"]');
console.log("Elementos testMe:", elementosTestMe);

//1.6
const tercerPersonaje = document.querySelectorAll(
  '[data-function="testMe"]',
)[2];
console.log("El tercer personaje es:", tercerPersonaje);