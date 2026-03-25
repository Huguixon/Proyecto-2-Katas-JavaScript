const streamers = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

const inputFiltro = document.querySelector('[Función="filtroDeStreamers"]');

inputFiltro.addEventListener("input", (evento) => {
  const textoEscrito = evento.target.value.toLowerCase();

  const streamersFiltrados = streamers.filter((streamer) => {
    return streamer.name.toLowerCase().includes(textoEscrito);
  });

  console.log(streamersFiltrados);
});