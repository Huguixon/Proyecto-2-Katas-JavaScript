const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

const peliculaPequeña = [];
const peliculaMediana = [];
const peliculaGrande = [];

for (const peli of movies) {
  if (peli.durationInMinutes < 100) {
    peliculaPequeña.push(peli);
  } else if (peli.durationInMinutes >= 100 && peli.durationInMinutes < 200) {
    peliculaMediana.push(peli);
  } else if (peli.durationInMinutes >= 200) {
    peliculaGrande.push(peli);
  }
}

console.log("--- Películas Pequeñas ---");
console.log(peliculaPequeña);

console.log("--- Películas Medianas ---");
console.log(peliculaMediana);

console.log("--- Películas Grandes ---");
console.log(peliculaGrande);