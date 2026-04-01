// Você tem um array de transações bancárias:
// Use os métodos filter, map e reduce ENCADEADOS para:
// 1. Filtrar apenas as transações do tipo "deposito"
// 2. Mapear (transformar) cada depósito para ter o valor com 10% de bônus (valor * 1.10)
// 3. Reduzir (somar) todos os valores com bônus para obter o total
// Resultado esperado: 3795 (1000*1.10 + 300*1.10 + 150*1.10 + 2000*1.10 = 1100 + 330 + 165 + 2200 = 3795)

const transacoes = [
  {
    id: 1,
    tipo: "deposito",
    valor: 1000,
    categoria: "salario",
    data: "2024-01-01",
  },
  {
    id: 2,
    tipo: "saque",
    valor: 200,
    categoria: "alimentacao",
    data: "2024-01-02",
  },
  {
    id: 3,
    tipo: "deposito",
    valor: 300,
    categoria: "freela",
    data: "2024-01-03",
  },
  {
    id: 4,
    tipo: "saque",
    valor: 500,
    categoria: "aluguel",
    data: "2024-01-05",
  },
  {
    id: 5,
    tipo: "deposito",
    valor: 150,
    categoria: "presente",
    data: "2024-01-07",
  },
  {
    id: 6,
    tipo: "saque",
    valor: 100,
    categoria: "transporte",
    data: "2024-01-08",
  },
  { id: 7, tipo: "saque", valor: 80, categoria: "lazer", data: "2024-01-10" },
  {
    id: 8,
    tipo: "deposito",
    valor: 2000,
    categoria: "salario",
    data: "2024-01-15",
  },
];

const totalDepositosComBonus = transacoes
  .filter((transacao) => transacao.tipo === "deposito")
  .map((v) => ({
    ...v,
    valor: v.valor * 1.1,
  }))
  .reduce((acc, el) => (acc += el.valor), 0);

// console.log(totalDepositosComBonus);

const totalDepositosComBonus1 = transacoes
  .filter((transacao) => transacao.tipo === "deposito")
  .reduce((acc, el) => (acc += el.valor * 1.1), 0);

console.log(totalDepositosComBonus1);
