// Você tem um array de usuários:
const usuariosLista = [
  { id: 1, nome: "Ana", cidade: "São Paulo" },
  { id: 2, nome: "João", cidade: "Rio de Janeiro" },
  { id: 3, nome: "Maria", cidade: "Belo Horizonte" },
];

// Use o reduce para transformar este array em um objeto ONDE:
// A chave é o id do usuário e o valor é o nome do usuário

// Resultado esperado:
// {
//   1: "Ana",
//   2: "João",
//   3: "Maria"
// }

// Escreva sua solução:
const usuariosMap = usuariosLista.reduce((acc, user) => {
  acc[user.id] = user.nome;

  return acc;
}, {});

console.log(usuariosMap);
