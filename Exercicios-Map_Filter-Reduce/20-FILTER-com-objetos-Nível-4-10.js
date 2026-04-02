// Você tem um array de alunos:
const alunos = [
  { nome: "Ana", nota: 8.5, faltas: 2 },
  { nome: "João", nota: 5.0, faltas: 5 },
  { nome: "Maria", nota: 7.0, faltas: 1 },
  { nome: "Pedro", nota: 4.5, faltas: 8 },
  { nome: "Carla", nota: 9.0, faltas: 0 },
];

// Use filter para retornar os alunos APROVADOS.
// Critérios de aprovação:
// - Nota maior ou igual a 6 E faltas menores que 3
// OU
// - Nota maior ou igual a 7 (independente das faltas)

// Resultado esperado: [{ nome: "Ana", ... }, { nome: "Maria", ... }, { nome: "Carla", ... }]

// Escreva sua solução:
const alunosAprovados = alunos.filter((aluno) => {
  return (aluno.nota >= 6 && aluno.faltas < 3) || aluno.nota >= 7;
});

console.log(alunosAprovados);
