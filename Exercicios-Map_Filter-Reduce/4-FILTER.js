// Use o filter para retornar APENAS os estudantes que:
// 1. São da turma "A"
// 2. Têm MÉDIA de notas maior ou igual a 7

// Calcule a média das notas (soma das notas dividido pela quantidade)

const estudantes = [
  { nome: "Ana", notas: [7, 8, 9], turma: "A" },
  { nome: "João", notas: [5, 6, 4], turma: "B" },
  { nome: "Maria", notas: [9, 9, 10], turma: "A" },
  { nome: "Pedro", notas: [4, 5, 3], turma: "B" },
  { nome: "Carla", notas: [8, 7, 8], turma: "A" },
  { nome: "Lucas", notas: [6, 5, 7], turma: "B" },
];

const estudantesAprovadosTurmaA = estudantes.filter((estudante) => {
  let mediaNota = estudante.notas.reduce((acc, nota) => (acc += nota), 0);
  const media = mediaNota / estudante.notas.length >= 7;

  return media && estudante.turma === "A";
});

console.log(estudantesAprovadosTurmaA);
