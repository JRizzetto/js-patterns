// Você tem um array de palavras:
const palavras = [
  "casa",
  "carro",
  "casa",
  "moto",
  "carro",
  "casa",
  "bicicleta",
];

// Use o reduce para contar quantas vezes cada palavra aparece.
// Dica: Use um objeto como acumulador, onde a chave é a palavra e o valor é a contagem

// Resultado esperado:
// {
//   casa: 3,
//   carro: 2,
//   moto: 1,
//   bicicleta: 1
// }

// Escreva sua solução:
const contagemPalavras = palavras.reduce((acc, palavra) => {
  if (!acc[palavra]) {
    acc[palavra] = 0;
  }

  acc[palavra]++;

  return acc;
}, {});

console.log(contagemPalavras);
