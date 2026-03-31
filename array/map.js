// O map é um método que cria um novo array a partir de um array existente

// Sintaxe básica:

let arrayOriginal = ["a", "b", "d", "e", "f"];
const novoArray = arrayOriginal.map((elemento, indice, array) => {
  return elemento;
});
// console.log(novoArray);

// 1. Formatação de dados de usuário
const usuarios = [
  { nome: "ana", sobrenome: "silva", idade: 25 },
  { nome: "joão", sobrenome: "santos", idade: 30 },
  { nome: "maria", sobrenome: "oliveira", idade: 28 },
];
// Criar nomes completos com primeira letra maiúscula
const nomesCompletos = usuarios.map((usuario) => {
  const nomeFormatado =
    usuario.nome.charAt(0).toUpperCase() + usuario.nome.slice(1);

  const sobrenomeFormatado =
    usuario.sobrenome.charAt(0).toUpperCase() + usuario.sobrenome.slice(1);

  return `${nomeFormatado} ${sobrenomeFormatado}`;
});
// console.log(nomesCompletos);

// 2. Extração de campos específicos
const produtos = [
  { id: 1, nome: "Notebook", preco: 2500, categoria: "eletrônicos" },
  { id: 2, nome: "Mouse", preco: 50, categoria: "eletrônicos" },
  { id: 3, nome: "Cadeira", preco: 300, categoria: "móveis" },
];

// Extrair apenas nomes dos produtos
const nomesProdutos = produtos.map((produto) => {
  return produto.nome;
});
// console.log(nomesProdutos);

// Extrair preços com desconto
const precosComDesconto = produtos.map((produto) => ({
  produto: produto.nome,
  precosComDesconto: produto.preco * 0.9,
}));
// console.log(precosComDesconto);

// 3. Transformação para exibição em UI
const pedidos = [
  { id: 101, itens: 3, total: 150.5, status: "entregue" },
  { id: 102, itens: 1, total: 45.9, status: "processando" },
  { id: 103, itens: 5, total: 320.0, status: "enviado" },
];
// Criar HTML para listar pedidos
const htmlPedidos = pedidos
  .map(
    (pedido) => `]
    <div class="pedido">
    <h3>Pedido #${pedido.id}</h3>
    <p>Itens: ${pedido.itens}</p>
    <p>Total: R$ ${pedido.total.toFixed(2)}</p>
    <span class="status ${pedido.status}">${pedido.status}</span>
    </div>
    `,
  )
  .join("");
// console.log(htmlPedidos);

// 4. Conversão de tipos
const stringsNumeros = ["10", "20", "30", "40", "50"];
// Converter strings para números
const numeros = stringsNumeros.map((str) => {
  return Number(str);
});
// console.log(numeros);

// 5. Filtro com transformação (combinado com filter)
const alunos = [
  { nome: "Ana", nota: 8.5, ativo: true },
  { nome: "João", nota: 5.0, ativo: true },
  { nome: "Maria", nota: 7.0, ativo: false },
  { nome: "Pedro", nota: 4.5, ativo: true },
];
// Apenas alunos ativos e criar mensagem personalizada

const alunoAtivo = alunos.filter((isAtivo) => {
  return isAtivo.ativo;
});

const mensagensAtivos = alunoAtivo.map((aluno) => {
  let status = aluno.nota >= 6 ? "aprovado" : "reprovado";

  return `${aluno.nome}: ${status.toUpperCase()} - Nota: ${aluno.nota}`;
});
// console.log(mensagensAtivos);

// 6. API de dados - tratamento de resposta
// Simulando dados de API
const apiResponse = [
  {
    user_id: 1,
    user_name: "ana123",
    user_email: "ana@email.com",
    created_at: "2024-01-15",
  },
  {
    user_id: 2,
    user_name: "joao456",
    user_email: "joao@email.com",
    created_at: "2024-02-20",
  },
];
// Transformar para o formato usado no frontend
const usuariosFrontend = apiResponse.map((usuario) => ({
  id: usuario.user_id,
  name: usuario.user_name,
  email: usuario.user_email,
  dataCadastro: new Date(usuario.created_at).toLocaleDateString("pt-br"),
  emailMascarado: usuario.user_email.replace(
    /(.{2})(.*)(@)/,
    (_, p1, p2, p3) => `${p1}${"*".repeat(p2.length)}${p3}`,
  ),
}));
// console.log(usuariosFrontend);

// 7. Cálculos e operações matemáticas
const precos = [100, 200, 300, 400, 500];
// Aplicar múltiplas transformações
const precosProcessados = precos.map((preco) => ({
  original: preco,
  comImposto: preco * 1.1,
  comDesconto: preco * 0.85,
  parcelado3x: preco / 3,
}));
// console.log(precosProcessados);

// 8. Manipulação de datas
const datasStrings = ["2024-01-15", "2024-02-20", "2024-03-10"];

const datasFormatadas = datasStrings.map((data) => {
  const dataObj = new Date(data);

  return {
    original: data,
    dia: dataObj.getDate(),
    mes: dataObj.getMonth() + 1,
    ano: dataObj.getFullYear(),
    formatada: dataObj.toLocaleDateString("pt-BR"),
    diaSemana: dataObj.toLocaleDateString("pt-BR", { weekday: "long" }),
  };
});
// console.log(datasFormatadas);

// Como "mapear" objetos?
// Opção 1: Object.entries() + map()
const usuario = {
  nome: "ana",
  idade: 25,
  cidade: "são paulo",
};
// Transformar valores
const usuarioTransformado = Object.entries(usuario).map(([chave, valor]) => {
  if (chave === "nome") return [chave, valor.toUpperCase()];
  if (chave === "cidade") return [chave, valor.toUpperCase()];
  return [chave, valor];
});
// console.log(usuarioTransformado);

// Converter de volta para objeto
const novoObjeto = Object.fromEntries(usuarioTransformado);
// console.log(novoObjeto);

// Opção 2: Object.keys() + map()
const precos1 = {
  notebook: 2500,
  mouse: 50,
  teclado: 150,
};

const precosComDesconto1 = Object.keys(precos1).map((chave) => ({
  produto: chave,
  precoOriginal: precos1[chave],
  precoComDesconto: precos1[chave] * 0.9,
}));

// console.log(precosComDesconto1);

// Opção 3: Object.values() + map()
const estoque = {
  camiseta: 50,
  calca: 30,
  tenis: 20,
};
// Transformar apenas os valores
const estoqueAtualizado = Object.values(estoque).map(
  (quantidade) => quantidade * 1.1,
);
// console.log(estoqueAtualizado);

// Opção 4: Reduce (mais flexível)
const produto = {
  nome: "notebook",
  preco: 2500,
  categoria: "eletrônicos",
  estoque: 10,
};
// Transformar propriedades específicas
const produtoTransformado = Object.entries(produto).reduce(
  (acc, [chave, valor]) => {
    if (chave === "preco") {
      acc[chave] = valor * 1.1;
    } else if (chave === "nome") {
      acc[chave] = valor.toUpperCase();
    } else {
      acc[chave] = valor;
    }

    return acc;
  },
  {},
);
console.log(produtoTransformado);
