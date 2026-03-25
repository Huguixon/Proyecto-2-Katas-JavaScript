//1.1
const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];
const ulCountries = document.createElement("ul");

countries.forEach((country) => {
  const li = document.createElement("li");
  li.textContent = country;
  ulCountries.appendChild(li);
});
document.body.appendChild(ulCountries);

//1.2
const elementoAEliminar = document.querySelector(".fn-remove-me");
if (elementoAEliminar) {
  elementoAEliminar.remove();
}

//1.3
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];
const divPrintHere = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement("ul");

cars.forEach((car) => {
  const li = document.createElement("li");
  li.textContent = car;
  ulCars.appendChild(li);
});
divPrintHere.appendChild(ulCars);

//1.4 (He cambiado el nombre de la variable a countriesData para no dar error con el ej 1.1)
const countriesData = [
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
];

countriesData.forEach((country) => {
  const div = document.createElement("div");
  div.classList.add("country-item");

  const h4 = document.createElement("h4");
  h4.textContent = country.title;

  const img = document.createElement("img");
  img.src = country.imgUrl;

  div.appendChild(h4);
  div.appendChild(img);
  document.body.appendChild(div);
});

//1.5
const btnRemoveLast = document.createElement("button");
btnRemoveLast.textContent = "Eliminar último país";
document.body.appendChild(btnRemoveLast);

btnRemoveLast.addEventListener("click", () => {
  const allCountryDivs = document.querySelectorAll(".country-item");
  if (allCountryDivs.length > 0) {
    allCountryDivs[allCountryDivs.length - 1].remove();
  }
});

//1.6
const allCountryDivsAgain = document.querySelectorAll(".country-item");

allCountryDivsAgain.forEach((div) => {
  const btnRemoveMe = document.createElement("button");
  btnRemoveMe.textContent = "¡Bórrame!";

  div.appendChild(btnRemoveMe);

  btnRemoveMe.addEventListener("click", () => {
    div.remove();
  });
});