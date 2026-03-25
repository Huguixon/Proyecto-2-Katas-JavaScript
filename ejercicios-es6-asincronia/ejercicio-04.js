//4.1
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const adultos = ages.filter((edad) => edad > 18);
console.log("Mayores de 18:", adultos);

//4.2
const ages2 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const edadesPares = ages2.filter((edad) => edad % 2 === 0);
console.log("Edades pares:", edadesPares);

//4.3
const streamers = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];
const lolStreamers = streamers.filter(
  (streamer) => streamer.gameMorePlayed === "League of Legends",
);
console.log("Juegan al LoL:", lolStreamers);

//4.4
const streamers2 = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];
const uStreamers = streamers2.filter((streamer) =>
  streamer.name.toLowerCase().includes("u"),
);
console.log("Nombres con 'u':", uStreamers);

//4.5
const streamers3 = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

const veteranosLoleros = streamers3
  .filter((streamer) => streamer.gameMorePlayed.includes("Legends"))
  .map((streamer) => {
    if (streamer.age > 35) {
      return {
        ...streamer,
        gameMorePlayed: streamer.gameMorePlayed.toUpperCase(),
      };
    }
    return streamer;
  });

console.log("Veteranos Loleros:", veteranosLoleros);