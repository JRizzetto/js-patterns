// Você tem um array de produtos:
// Use o map para criar um NOVO array onde cada produto seja transformado em uma string
// no seguinte formato: "PRODUTO: nome do produto | PREÇO: R$ X,XX | DISPONIBILIDADE: EM ESTOQUE / FORA DE ESTOQUE"
// Regras:
// 1. Nome do produto deve estar em letras MAIÚSCULAS
// 2. Preço deve ser formatado com 2 casas decimais (ex: R$ 2500,00)
// 3. Disponibilidade: se emEstoque for true -> "EM ESTOQUE", se false -> "FORA DE ESTOQUE"

const produtos = [
  { nome: "notebook", preco: 2500, emEstoque: true },
  { nome: "mouse", preco: 50, emEstoque: false },
  { nome: "teclado", preco: 150, emEstoque: true },
  { nome: "monitor", preco: 800, emEstoque: true },
  { nome: "cabo usb", preco: 20, emEstoque: false },
];

const produtosFormatados = produtos.map((produto) => {
  let precoFormatado = produto.preco.toFixed(2).replace(".", ",");

  return `PRODUTO: ${produto.nome.toUpperCase()} | PREÇO: R$ ${precoFormatado} | DISPONIBILIDADE ${produto.emEstoque ? "EM ESTOQUE" : "FORA DE ESTOQUE"}`;
});

console.log(produtosFormatados);
