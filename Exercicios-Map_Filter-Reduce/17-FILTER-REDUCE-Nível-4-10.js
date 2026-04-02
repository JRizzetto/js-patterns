// Você tem um array de números:
const numerosMix = [5, 12, 8, 130, 44, 3, 7, 20];

// Use filter e reduce ENCADEADOS para:
// 1. Filtrar apenas os números pares
// 2. Somar esses números pares

// Resultado esperado: 12 + 8 + 130 + 44 + 20 = 214

// Escreva sua solução:
const somaPares = numerosMix
  .filter((num) => num % 2 === 0)
  .reduce((acc, numero) => (acc += numero), 0);

console.log(somaPares);
