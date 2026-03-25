//Parte 1
function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

console.log("Índice de Han Solo:", findArrayIndex(mainCharacters, "Han Solo"));
console.log("Índice de Rey:", findArrayIndex(mainCharacters, "Rey"));

//Parte 2
function removeItem(array, text) {
  const indexToRemove = findArrayIndex(array, text);

  if (indexToRemove !== -1) {
    array.splice(indexToRemove, 1);
  }

  return array;
}

console.log("Array sin Leia:", removeItem(mainCharacters, "Leia"));
console.log("Array sin Anakin:", removeItem(mainCharacters, "Anakin"));