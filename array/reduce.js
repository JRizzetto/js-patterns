// O reduce é um método que reduz um array a um único valor, acumulando o resultado a cada iteração.
// Sintaxe básica:

// const resultado = array.reduce((acumulador, elemento, indice, array) => {
//   // Lógica para atualizar o acumulador
//   return acumuladorAtualizado;
// }, valorInicial);

// 1. Soma simples (o clássico)
const numeros = [10, 20, 30, 40, 50];
// Somar todos os números
const soma = numeros.reduce((acc, num) => {
  return acc + num;
}, 0);
// console.log(soma);

// 2. Cálculo de média
const notas = [7.5, 8.0, 6.5, 9.0, 7.0];
const media = notas.reduce((acc, num, index, array) => {
  acc += num;

  if (index === array.length - 1) {
    return acc / array.length;
  }

  return acc;
}, 0);
// console.log(media);

// 3. Agrupar dados por categoria (muito comum)
const produtos = [
  { nome: "Notebook", categoria: "eletrônicos", preco: 2500 },
  { nome: "Mouse", categoria: "eletrônicos", preco: 50 },
  { nome: "Cadeira", categoria: "móveis", preco: 300 },
  { nome: "Mesa", categoria: "móveis", preco: 450 },
  { nome: "Celular", categoria: "eletrônicos", preco: 1500 },
];

const produtosPorCategoria = produtos.reduce((acc, produto) => {
  if (!acc[produto.categoria]) {
    acc[produto.categoria] = [];
  }
  acc[produto.categoria].push(produto);
  return acc;
}, {});
// console.log(produtosPorCategoria);

// 4. Calcular total do carrinho de compras
const carrinho = [
  { produto: "Camiseta", preco: 50, quantidade: 2 },
  { produto: "Calça", preco: 120, quantidade: 1 },
  { produto: "Tênis", preco: 200, quantidade: 1 },
  { produto: "Meia", preco: 15, quantidade: 3 },
];

const totalCarrinho = carrinho.reduce((acc, item) => {
  return acc + item.preco * item.quantidade;
}, 0);
// console.log(totalCarrinho);

// 5. Contar frequência de elementos
const frutas = ["maçã", "banana", "maçã", "laranja", "banana", "maçã"];
const contagemFrutas = frutas.reduce((acc, fruta) => {
  acc[fruta] = (acc[fruta] || 0) + 1;
  return acc;
}, {});
// console.log(contagemFrutas);

// 6. Transformar array em objeto
const usuarios = [
  { id: 1, nome: "Ana", idade: 25 },
  { id: 2, nome: "João", idade: 30 },
  { id: 3, nome: "Maria", idade: 28 },
];

const usuariosPorId = usuarios.reduce((acc, usuario) => {
  acc[usuario.id] = usuario;
  return acc;
}, {});
// console.log(usuariosPorId);

// 7. Encontrar valor máximo/mínimo
const vendas = [150, 320, 95, 420, 280, 510, 190];

// Maior venda
const maiorVenda = vendas.reduce((max, valor) => {
  return valor > max ? valor : max;
}, vendas[0]);

// Menor venda
const menorVenda = vendas.reduce((min, valor) => {
  return valor < min ? valor : min;
}, vendas[0]);

// console.log(`Maior: ${maiorVenda}, Menor: ${menorVenda}`);
// Maior: 510, Menor: 95

// 8. Remover duplicatas
const numerosDuplicados = [1, 2, 2, 3, 3, 3, 4, 5, 5, 5, 5];

const numerosUnicos = numerosDuplicados.reduce((acc, numero) => {
  if (!acc.includes(numero)) {
    acc.push(numero);
  }
  return acc;
}, []);

// console.log(numerosUnicos); // [1, 2, 3, 4, 5]

// 9. Processar dados aninhados
const pedidos = [
  {
    id: 1,
    itens: [
      { nome: "Pizza", preco: 45 },
      { nome: "Refri", preco: 8 },
    ],
  },
  {
    id: 2,
    itens: [
      { nome: "Hambúrguer", preco: 25 },
      { nome: "Batata", preco: 12 },
      { nome: "Suco", preco: 7 },
    ],
  },
];

// Calcular total de todos os pedidos
const totalGeral = pedidos.reduce((total, pedido) => {
  const totalPedido = pedido.itens.reduce(
    (subtotal, item) => subtotal + item.preco,
    0,
  );
  return total + totalPedido;
}, 0);

// console.log(`Total geral: R$ ${totalGeral}`); // Total geral: R$ 97

// 10. Compor funções (programação funcional)
const adicionarImposto = (valor) => valor * 1.1;
const aplicarDesconto = (valor) => valor * 0.9;
const formatarMoeda = (valor) => `R$ ${valor.toFixed(2)}`;

const transformacoes = [adicionarImposto, aplicarDesconto, formatarMoeda];

const precoOriginal = 100;
const precoFinal = transformacoes.reduce((valor, transformacao) => {
  return transformacao(valor);
}, precoOriginal);

// console.log(precoFinal); // R$ 99.00

// 11. Criar pipe/encadeamento de funções
const usuarios1 = [
  { nome: "Ana", idade: 17, ativo: true },
  { nome: "João", idade: 25, ativo: false },
  { nome: "Maria", idade: 32, ativo: true },
  { nome: "Pedro", idade: 19, ativo: true },
];

// Pipeline de transformações com reduce
const resultado = usuarios1.reduce((acc, usuario) => {
  // Filtrar apenas ativos
  if (!usuario.ativo) return acc;

  // Transformar dados
  const usuarioProcessado = {
    nome: usuario.nome.toUpperCase(),
    idade: usuario.idade,
    categoria: usuario.idade >= 18 ? "adulto" : "menor",
  };

  acc.push(usuarioProcessado);
  return acc;
}, []);

// console.log(resultado);

// 12. Análise de dados complexos
const transacoes = [
  { tipo: "entrada", valor: 1000, categoria: "salário", data: "2024-01-01" },
  { tipo: "saida", valor: 200, categoria: "alimentação", data: "2024-01-02" },
  { tipo: "saida", valor: 500, categoria: "aluguel", data: "2024-01-03" },
  { tipo: "entrada", valor: 300, categoria: "freela", data: "2024-01-05" },
  { tipo: "saida", valor: 100, categoria: "transporte", data: "2024-01-06" },
];

const analiseFinanceira = transacoes.reduce(
  (analise, transacao) => {
    // Atualizar saldo
    if (transacao.tipo === "entrada") {
      analise.saldo += transacao.valor;
      analise.totalEntradas += transacao.valor;
    } else {
      analise.saldo -= transacao.valor;
      analise.totalSaidas += transacao.valor;
    }

    // Contar por categoria
    analise.porCategoria[transacao.categoria] =
      (analise.porCategoria[transacao.categoria] || 0) + transacao.valor;

    return analise;
  },
  { saldo: 0, totalEntradas: 0, totalSaidas: 0, porCategoria: {} },
);

console.log(analiseFinanceira);
