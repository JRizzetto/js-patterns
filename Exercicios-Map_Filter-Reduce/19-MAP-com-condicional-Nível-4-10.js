// Você tem um array de números:
const valores = [10, 25, 30, 45, 50, 65, 70];

// Use o map para criar um novo array onde:
// - Se o número for menor que 40, mantenha o valor original
// - Se o número for maior ou igual a 40, dobre o valor

// Resultado esperado: [10, 25, 30, 90, 100, 130, 140]

// Escreva sua solução:
const valoresTransformados = valores.map((value) =>
  value < 40 ? value : value * 2,
);

console.log(valoresTransformados);
