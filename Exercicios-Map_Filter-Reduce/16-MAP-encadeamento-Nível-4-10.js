// Você tem um array de frases:
const frases = [
  "javascript é muito legal",
  "programação é divertida",
  "map filter reduce são úteis",
];

// Use o map para:
// 1. Transformar cada frase em um array de palavras (use split(' '))
// 2. Retornar a quantidade de palavras de cada frase

// Resultado esperado: [4, 3, 4]

// Escreva sua solução:
const quantidadesPalavras = frases.map((frase) => frase.split(" ").length);

console.log(quantidadesPalavras);
