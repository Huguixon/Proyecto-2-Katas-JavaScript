const mutants = [
  { name: "Wolverine", power: "regeneration" },
  { name: "Magneto", power: "magnetism" },
  { name: "Professor X", power: "telepathy" },
  { name: "Jean Grey", power: "telekinesis" },
  { name: "Rogue", power: "power absorption" },
  { name: "Storm", power: "weather manipulation" },
  { name: "Mystique", power: "shape-shifting" },
  { name: "Beast", power: "superhuman strength" },
  { name: "Colossus", power: "steel skin" },
  { name: "Nightcrawler", power: "teleportation" },
];

function findMutantByPower(mutantList, powerToSearch) {
  const encuentraNombres = [];

  for (const mutante of mutantList) {
    if (mutante.power === powerToSearch) {
      encuentraNombres.push(mutante.name);
    }
  }

  if (encuentraNombres.length > 0) {
    return `Mutantes con '${powerToSearch}': ${encuentraNombres.join(", ")}.`;
  } else {
    return `No se ha encontrado a ningún mutante con '${powerToSearch}'.`;
  }
}

console.log(findMutantByPower(mutants, "regeneration"));

console.log(findMutantByPower(mutants, "flight"));