// Use o reduce para criar um objeto de relatório com:
// 1. totalVendas: soma de todos os valores
// 2. totalComissoes: soma de todas as comissões (valor * comissao)
// 3. vendasPorVendedor: objeto com o total vendido por cada vendedor
// 4. categorias: array com as categorias únicas que apareceram nas vendas

const vendas = [
  { vendedor: "Ana", valor: 150, categoria: "eletrônicos", comissao: 0.05 },
  { vendedor: "João", valor: 80, categoria: "roupas", comissao: 0.08 },
  { vendedor: "Ana", valor: 200, categoria: "eletrônicos", comissao: 0.05 },
  { vendedor: "Maria", valor: 50, categoria: "alimentos", comissao: 0.03 },
  { vendedor: "João", valor: 300, categoria: "eletrônicos", comissao: 0.05 },
  { vendedor: "Ana", valor: 120, categoria: "roupas", comissao: 0.08 },
  { vendedor: "Maria", valor: 90, categoria: "alimentos", comissao: 0.03 },
];

const relatorioVendas = vendas.reduce(
  (acc, venda) => {
    acc.totalVendas += venda.valor;
    acc.totalComissoes += venda.comissao * venda.valor;

    if (!acc.vendasPorVendedor[venda.vendedor]) {
      acc.vendasPorVendedor[venda.vendedor] = 0;
    }

    acc.vendasPorVendedor[venda.vendedor] += venda.valor;

    if (!acc.categorias.includes(venda.categoria)) {
      acc.categorias.push(venda.categoria);
    }

    return acc;
  },
  {
    totalVendas: 0,
    totalComissoes: 0,
    vendasPorVendedor: {},
    categorias: [],
  },
);

console.log(relatorioVendas);
