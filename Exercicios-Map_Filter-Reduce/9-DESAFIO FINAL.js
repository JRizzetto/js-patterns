// Você tem um array de vendas de uma loja com múltiplas lojas:
// Crie um relatório final usando os métodos que aprendeu. O relatório deve ter:

// 1. totalVendasGeral: soma de todas as vendas
// 2. vendasPorLoja: objeto com total de vendas por loja
// 3. vendedorDestaque: nome do vendedor que mais vendeu (maior valor total)
// 4. categoriasMaisVendidas: array com as 2 categorias que mais venderam (maior valor total)
// 5. mediaVendasPorDia: número médio de vendas por dia (total de vendas / número de dias únicos)

// Resultado esperado:
// {
//   totalVendasGeral: 7200,
//   vendasPorLoja: { Norte: 2800, Sul: 2800, Leste: 1600 },
//   vendedorDestaque: "Ana",
//   categoriasMaisVendidas: ["eletrônicos", "roupas"],
//   mediaVendasPorDia: 1.8  // 9 vendas / 5 dias únicos
// }

const vendasLojas = [
  {
    loja: "Norte",
    vendedor: "Ana",
    valor: 1000,
    categoria: "eletrônicos",
    data: "2024-01-15",
  },
  {
    loja: "Sul",
    vendedor: "Carlos",
    valor: 800,
    categoria: "roupas",
    data: "2024-01-15",
  },
  {
    loja: "Norte",
    vendedor: "Ana",
    valor: 500,
    categoria: "roupas",
    data: "2024-01-16",
  },
  {
    loja: "Leste",
    vendedor: "Mariana",
    valor: 1200,
    categoria: "eletrônicos",
    data: "2024-01-16",
  },
  {
    loja: "Norte",
    vendedor: "João",
    valor: 700,
    categoria: "alimentos",
    data: "2024-01-17",
  },
  {
    loja: "Sul",
    vendedor: "Carlos",
    valor: 900,
    categoria: "eletrônicos",
    data: "2024-01-17",
  },
  {
    loja: "Norte",
    vendedor: "Ana",
    valor: 600,
    categoria: "alimentos",
    data: "2024-01-18",
  },
  {
    loja: "Leste",
    vendedor: "Mariana",
    valor: 400,
    categoria: "roupas",
    data: "2024-01-18",
  },
  {
    loja: "Sul",
    vendedor: "Fernanda",
    valor: 1100,
    categoria: "eletrônicos",
    data: "2024-01-19",
  },
];

const relatorioFinal = vendasLojas.reduce(
  (acc, el, i, array) => {
    // 1. Total geral de vendas
    acc.totalVendasGeral += el.valor;

    // 2. Vendas por loja
    if (!acc.vendasPorLoja[el.loja]) {
      acc.vendasPorLoja[el.loja] = 0;
    }
    acc.vendasPorLoja[el.loja] += el.valor;

    // 3. Vendas por vendedor (para descobrir o destaque depois)
    if (!acc.vendedorDestaque[el.vendedor]) {
      acc.vendedorDestaque[el.vendedor] = 0;
    }
    acc.vendedorDestaque[el.vendedor] += el.valor;

    // 4. Vendas por categoria (SOMA dos valores, não contagem!)
    if (!acc.categoriasMaisVendidas[el.categoria]) {
      acc.categoriasMaisVendidas[el.categoria] = 0;
    }
    acc.categoriasMaisVendidas[el.categoria]++;

    // 5. Dias únicos (para a média)
    if (!acc.mediaVendasPorDia.includes(el.data)) {
      acc.mediaVendasPorDia.push(el.data);
    }

    return acc;
  },
  {
    totalVendasGeral: 0,
    vendasPorLoja: {},
    vendedorDestaque: {},
    categoriasMaisVendidas: {}, // ["eletrônicos", "roupas"]
    mediaVendasPorDia: [], // 9 vendas / 5 dias únicos
  },
);

// 3. Encontrar o vendedor destaque (quem tem o maior valor)
let maiorVenda = 0;
let vendedorDestaque = "";

for (let vendedor in relatorioFinal.vendedorDestaque) {
  if (relatorioFinal.vendedorDestaque[vendedor] > maiorVenda) {
    maiorVenda = relatorioFinal.vendedorDestaque[vendedor];
    vendedorDestaque = vendedor;
  }
}

// 4. Encontrar as 2 categorias mais vendidas
let categoriaOrdenada = Object.entries(relatorioFinal.categoriasMaisVendidas)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 2)
  .map((item) => item[0]);

// 5. Calcular média de vendas por dia
let mediaVendasPorDia =
  relatorioFinal.totalVendasGeral / relatorioFinal.mediaVendasPorDia.length;

const resultado = {
  totalVendasGeral: relatorioFinal.totalVendasGeral,
  vendasPorLoja: relatorioFinal.vendasPorLoja,
  vendedorDestaque: vendedorDestaque,
  categoriasMaisVendidas: categoriaOrdenada,
  mediaVendasPorDia: mediaVendasPorDia,
};

console.log(resultado);
