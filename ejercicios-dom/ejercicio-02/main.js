//2.1
const divVacio = document.createElement("div");
document.body.appendChild(divVacio);

//2.2
const divConP = document.createElement("div");
const parrafoParaDiv = document.createElement("p");
divConP.appendChild(parrafoParaDiv);
document.body.appendChild(divConP);

//2.3
const divBucle = document.createElement("div");
for (let i = 0; i < 6; i++) {
  const pBucle = document.createElement("p");
  divBucle.appendChild(pBucle);
}
document.body.appendChild(divBucle);

//2.4
const pDinamico = document.createElement("p");
pDinamico.textContent = "Soy dinámico!";
document.body.appendChild(pDinamico);

//2.5
const h2Insert = document.querySelector("h2.fn-insert-here");
h2Insert.textContent = "Wubba Lubba dub dub";

//2.6
const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];
const listaUl = document.createElement("ul");

apps.forEach((app) => {
  const li = document.createElement("li");
  li.textContent = app;
  listaUl.appendChild(li);
});
document.body.appendChild(listaUl);

//2.7
const elementosAEliminar = document.querySelectorAll(".fn-remove-me");
elementosAEliminar.forEach((elemento) => {
  elemento.remove();
});

//2.8
const todosLosDivs = document.querySelectorAll("div");
const pMedio = document.createElement("p");
pMedio.textContent = "Voy en medio!";

document.body.insertBefore(pMedio, todosLosDivs[1]);

//2.9
const divsInsertHere = document.querySelectorAll("div.fn-insert-here");
divsInsertHere.forEach((div) => {
  const pDentro = document.createElement("p");
  pDentro.textContent = "Voy dentro!";
  div.appendChild(pDentro);
});