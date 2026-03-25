function rollDice(caras) {
  const resultado = Math.floor(Math.random() * caras) + 1;
  return resultado;
}

console.log("Tirada de un dado normal (6 caras):", rollDice(6));
console.log("Tirada de un dado de rol (20 caras):", rollDice(20));