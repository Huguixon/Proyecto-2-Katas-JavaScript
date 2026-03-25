const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];

function averageWord(list) {
  if (list.length === 0) {
    return 0;
  }

  let totalSum = 0;

  for (let i = 0; i < list.length; i++) {
    if (typeof list[i] === "number") {
      totalSum += list[i];
    } else if (typeof list[i] === "string") {
      totalSum += list[i].length;
    }
  }

  return totalSum / list.length;
}

console.log(averageWord(mixedElements));