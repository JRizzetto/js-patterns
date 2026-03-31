// Você tem um array de usuários:
// Use o map para criar um NOVO array contendo apenas os nomes dos usuários,
// mas com a primeira letra maiúscula e o restante minúsculo.
// Resultado esperado: ["Ana", "Joao", "Maria", "Pedro"]

const usuarios = [
  { nome: "ana", idade: 25, cidade: "sao paulo" },
  { nome: "joao", idade: 30, cidade: "rio de janeiro" },
  { nome: "maria", idade: 28, cidade: "belo horizonte" },
  { nome: "pedro", idade: 22, cidade: "curitiba" },
];

const nomesFormatados = usuarios.map(
  (user) => user.nome.charAt(0).toUpperCase() + user.nome.slice(1),
);

console.log(nomesFormatados);
