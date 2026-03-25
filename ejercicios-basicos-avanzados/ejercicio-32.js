const xMen = [
  { name: "Wolverine", year: 1974 },
  { name: "Cyclops", year: 1963 },
  { name: "Storm", year: 1975 },
  { name: "Phoenix", year: 1961 },
  { name: "Beast", year: 1963 },
  { name: "Gambit", year: 1990 },
  { name: "Nightcrawler", year: 1975 },
  { name: "Magneto", year: 1963 },
  { name: "Professor X", year: 1963 },
  { name: "Mystique", year: 1978 },
];

function mayorXMen(listaHéroes) {
  let mayor = listaHéroes[0];

  for (const héroe of listaHéroes) {
    if (héroe.year < mayor.year) {
      mayor = héroe;
    }
  }

  return mayor;
}

console.log(mayorXMen(xMen));