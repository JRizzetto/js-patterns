// Você tem um array de notas de um aluno:
// Use o reduce para calcular a média das notas.
// Média = soma de todas as notas / quantidade de notas

// Resultado esperado: 7.4

const notas = [7, 8, 6, 9, 7];

const media = notas.reduce((acc, nota) => (acc += nota)) / notas.length;

console.log(media);
