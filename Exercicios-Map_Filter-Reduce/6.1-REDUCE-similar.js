// Você tem um array de funcionários e suas horas trabalhadas:
// Use o reduce para criar um objeto de relatório com:
// 1. totalFolha: soma total paga a todos (horas * valorHora)
// 2. totalHoras: soma total de horas trabalhadas
// 3. salarioPorFuncionario: objeto com o salário (horas * valorHora) de cada funcionário
// 4. departamentos: array com os nomes dos departamentos únicos

const funcionarios = [
  { nome: "Carlos", departamento: "TI", horas: 40, valorHora: 50 },
  { nome: "Ana", departamento: "RH", horas: 35, valorHora: 45 },
  { nome: "Bruno", departamento: "TI", horas: 42, valorHora: 50 },
  { nome: "Daniela", departamento: "Vendas", horas: 38, valorHora: 40 },
  { nome: "Eduardo", departamento: "TI", horas: 45, valorHora: 50 },
  { nome: "Fernanda", departamento: "RH", horas: 40, valorHora: 45 },
  { nome: "Gustavo", departamento: "Vendas", horas: 42, valorHora: 40 },
];

const relatorioFuncionarios = funcionarios.reduce(
  (acc, funcionario) => {
    acc.totalFolha += funcionario.horas * funcionario.valorHora;
    acc.totalHoras += funcionario.horas;

    if (!acc.salarioPorFuncionario[funcionario.nome]) {
      acc.salarioPorFuncionario[funcionario.nome] = 0;
    }

    acc.salarioPorFuncionario[funcionario.nome] +=
      funcionario.horas * funcionario.valorHora;

    if (!acc.departamentos.includes(funcionario.departamento)) {
      acc.departamentos.push(funcionario.departamento);
    }

    return acc;
  },
  {
    totalFolha: 0,
    totalHoras: 0,
    salarioPorFuncionario: {},
    departamentos: [],
  },
);

console.log(relatorioFuncionarios);
