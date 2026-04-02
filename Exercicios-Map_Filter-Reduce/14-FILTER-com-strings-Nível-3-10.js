// Você tem um array de nomes de usuários:
const usuarios = [
  "ana_silva",
  "joao123",
  "maria_admin",
  "pedro_santos",
  "admin_root",
  "carla_lima",
];

// Use o filter para retornar apenas os nomes que NÃO contêm a palavra "admin"
// Dica: use o método includes() para verificar se a string contém "admin"

// Resultado esperado: ["ana_silva", "joao123", "pedro_santos", "carla_lima"]

// Escreva sua solução:
const usuariosSemAdmin = usuarios.filter(
  (usuario) => !usuario.includes("admin"),
);

console.log(usuariosSemAdmin);
