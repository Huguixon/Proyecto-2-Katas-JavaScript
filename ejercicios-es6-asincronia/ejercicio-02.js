//2.1
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsListCopy = [...pointsList];
console.log("Copia de array:", pointsListCopy);

//2.2
const toy = { name: "Bus laiyiar", date: "20-30-1995", color: "multicolor" };
const copiaToy = { ...toy };
console.log("Copia de objeto:", copiaToy);

//2.3
const pointsList3 = [32, 54, 21, 64, 75, 43];
const pointsLis2 = [54, 87, 99, 65, 32];
const arraysJuntados = [...pointsList3, ...pointsLis2];
console.log("Arrays juntados:", arraysJuntados);

// 2.4
const toy4 = { name: "Bus laiyiar", date: "20-30-1995", color: "multicolor" };
const toyUpdate = { lights: "rgb", power: ["Volar like a dragon", "MoonWalk"] };
const toysJuntados = { ...toy4, ...toyUpdate };
console.log("Objetos juntados:", toysJuntados);

//2.5
const colors = ["rojo", "azul", "amarillo", "verde", "naranja"];

const copiaColores = [...colors];
copiaColores.splice(2, 1);

console.log("Original intacto:", colors);
console.log("Copia sin la posición 2 ('amarillo'):", copiaColores);