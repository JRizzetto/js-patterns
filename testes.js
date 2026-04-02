let vendedorDestaque = {
  Ana: 2100,
  Carlos: 1700,
  Mariana: 1600,
  João: 700,
  Fernanda: 1100,
};

let ordenado = Object.entries(vendedorDestaque)
  .sort((a, b) => b[1] - a[1])
  .reduce((obj, [key, value]) => {
    obj[key] = value;
    return obj;
  }, {});

// console.log(Object.keys(ordenado)[0]);

const arrayTeste = [
  ["eletrônicos", 4],
  ["roupas", 3],
  ["alimentos", 2],
];

let result = arrayTeste.map((item) => item[0]);
console.log(result);
