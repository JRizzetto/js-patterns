// Você tem um array de números:
const numeros = [45, 12, 78, 33, 90, 21, 67];

// Use o reduce para encontrar o MAIOR número do array.
// Não vale usar Math.max()! Use a lógica do reduce.

// Resultado esperado: 90

// Escreva sua solução:
const maiorNumero = numeros.reduce((acc, num) => {
  if (num > acc) {
    acc = num;
  }

  return acc;
}, numeros[0]);

console.log(maiorNumero);
