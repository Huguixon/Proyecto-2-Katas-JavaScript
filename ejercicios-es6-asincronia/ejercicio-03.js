//3.1
const users = [
  { id: 1, name: "Abel" },
  { id: 2, name: "Julia" },
  { id: 3, name: "Pedro" },
  { id: 4, name: "Amanda" },
];

const nombresUsuarios = users.map((user) => user.name);
console.log("Nombres de usuarios:", nombresUsuarios);

//3.2
const users2 = [
  { id: 1, name: "Abel" },
  { id: 2, name: "Julia" },
  { id: 3, name: "Pedro" },
  { id: 4, name: "Amanda" },
];

const Nombresmodificados = users2.map((user) => {
  if (user.name.startsWith("A")) {
    return "Anacleto";
  } else {
    return user.name;
  }
});
console.log("Nombres modificados:", Nombresmodificados);

//3.3
const cities = [
  { isVisited: true, name: "Tokyo" },
  { isVisited: false, name: "Madagascar" },
  { isVisited: true, name: "Amsterdam" },
  { isVisited: false, name: "Seul" },
];

const situaciónCiudad = cities.map((ciudad) => {
  if (ciudad.isVisited) {
    return `${ciudad.name} (Visitado)`;
  } else {
    return ciudad.name;
  }
});
console.log("Estado de ciudades:", situaciónCiudad);