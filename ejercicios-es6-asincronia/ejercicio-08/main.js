const selectPersonajes = document.querySelector("#character-list");
const imagenPersonaje = document.querySelector(".character-image");

async function obtenerPersonajes() {
  try {
    const respuesta = await fetch("https://thronesapi.com/api/v2/Characters");

    const personajes = await respuesta.json();

    personajes.forEach((personaje) => {
      const option = document.createElement("option");

      option.textContent = personaje.fullName;

      option.value = personaje.imageUrl;

      selectPersonajes.appendChild(option);
    });
  } catch (error) {
    console.error("Error de conexión:", error);
  }
}

obtenerPersonajes();

selectPersonajes.addEventListener("change", (evento) => {
  imagenPersonaje.src = evento.target.value;
});