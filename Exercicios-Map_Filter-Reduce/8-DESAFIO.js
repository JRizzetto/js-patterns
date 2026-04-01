// Você tem um array de pedidos com itens:
// Use os métodos aprendidos para:
// 1. Filtrar apenas pedidos com status "entregue"
// 2. Para cada pedido entregue, calcular o total do pedido (soma de preco * quantidade de cada item)
// 3. Criar um array de objetos com: { cliente, totalPedido }
// 4. Ordenar esse array do maior totalPedido para o menor
// 5. Extrair apenas os 2 primeiros (os maiores compradores)

// Resultado esperado:
// [
//   { cliente: "Maria", totalPedido: 2600 },
//   { cliente: "Ana", totalPedido: 220 }
// ]

const pedidosComItens = [
  {
    id: 1,
    cliente: "Ana",
    itens: [
      { nome: "Camiseta", preco: 50, quantidade: 2 },
      { nome: "Calça", preco: 120, quantidade: 1 },
    ],
    status: "entregue",
  },
  {
    id: 2,
    cliente: "João",
    itens: [
      { nome: "Tênis", preco: 200, quantidade: 1 },
      { nome: "Meia", preco: 15, quantidade: 3 },
    ],
    status: "pendente",
  },
  {
    id: 3,
    cliente: "Maria",
    itens: [
      { nome: "Notebook", preco: 2500, quantidade: 1 },
      { nome: "Mouse", preco: 50, quantidade: 2 },
    ],
    status: "entregue",
  },
];

const maioresCompradores = pedidosComItens
  .filter((pedido) => pedido.status === "entregue")
  .map((item) => ({
    cliente: item.cliente,
    totalPedido: item.itens.reduce(
      (acc, el) => (acc += el.preco * el.quantidade),
      0,
    ),
  }))
  .sort((a, b) => b.totalPedido - a.totalPedido)
  .slice(0, 2);

console.log(maioresCompradores);
