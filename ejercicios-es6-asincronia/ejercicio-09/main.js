const imagenPokemon = document.querySelector(".random-image");

async function obtenerPokemonAleatorio() {
  try {
    const idAleatorio = Math.floor(Math.random() * 151) + 1;

    const url = `https://pokeapi.co/api/v2/pokemon/${idAleatorio}`;

    const respuesta = await fetch(url);
    const pokemon = await respuesta.json();

    const urlImagenAltaCalidad =
      pokemon.sprites.other["official-artwork"].front_default;

    imagenPokemon.src = urlImagenAltaCalidad;
  } catch (error) {
    console.error("¡El Pokémon ha huido! Error de conexión:", error);
  }
}

obtenerPokemonAleatorio();