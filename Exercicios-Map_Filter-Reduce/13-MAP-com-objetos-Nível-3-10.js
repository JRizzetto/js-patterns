// Você tem um array de produtos com preços antigos:
const produtos = [
  { nome: "Notebook", preco: 2500 },
  { nome: "Mouse", preco: 50 },
  { nome: "Teclado", preco: 150 },
  { nome: "Monitor", preco: 800 },
];

// Use o map para criar um NOVO array com os mesmos produtos,
// mas aplicando um desconto de 10% em cada preço.
// O novo objeto deve ter as propriedades: nome, precoOriginal, precoComDesconto

// Resultado esperado:
// [
//   { nome: "Notebook", precoOriginal: 2500, precoComDesconto: 2250 },
//   { nome: "Mouse", precoOriginal: 50, precoComDesconto: 45 },
//   { nome: "Teclado", precoOriginal: 150, precoComDesconto: 135 },
//   { nome: "Monitor", precoOriginal: 800, precoComDesconto: 720 }
// ]

// Escreva sua solução:
const produtosComDesconto = produtos.map((produto) => ({
  nome: produto.nome,
  precoOriginal: produto.preco,
  precoComDesconto: produto.preco * 0.9,
}));
console.log(produtosComDesconto);
