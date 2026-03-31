// Use filter e map ENCADEADOS para:
// 1. Filtrar apenas os pedidos com status "entregue"
// 2. Transformar (mapear) cada pedido filtrado em um objeto com o seguinte formato:
//    {
//      id: 1,
//      cliente: "Ana",
//      valorComTaxa: valor * 1.1 (acrescentar 10% de taxa),
//      dataFormatada: "15/01/2024" (formato brasileiro)
//    }

const pedidos = [
  { id: 1, cliente: "Ana", valor: 150, status: "entregue", data: "2024-01-15" },
  { id: 2, cliente: "João", valor: 80, status: "pendente", data: "2024-01-16" },
  {
    id: 3,
    cliente: "Maria",
    valor: 200,
    status: "entregue",
    data: "2024-01-16",
  },
  {
    id: 4,
    cliente: "Pedro",
    valor: 50,
    status: "cancelado",
    data: "2024-01-17",
  },
  {
    id: 5,
    cliente: "Carla",
    valor: 300,
    status: "entregue",
    data: "2024-01-17",
  },
  {
    id: 6,
    cliente: "Lucas",
    valor: 120,
    status: "pendente",
    data: "2024-01-18",
  },
];

const pedidosEntregues = pedidos
  .filter((produto) => produto.status === "entregue")
  .map((p) => {
    const dataBr = new Date(p.data).toLocaleDateString("pt-BR");

    return {
      id: p.id,
      cliente: p.cliente,
      valorComTaxa: p.valor * 1.1,
      dataFormatada: dataBr,
    };
  });

console.log(pedidosEntregues);
