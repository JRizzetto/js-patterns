// Você tem um array de temperaturas em Celsius:
// Use o map para converter todas para Fahrenheit.
// Fórmula: Fahrenheit = (Celsius * 9/5) + 32
// Resultado esperado: [32, 50, 68, 86, 104]

const temperaturasCelsius = [0, 10, 20, 30, 40];

const temperaturasFahrenheit = temperaturasCelsius.map(
  (temp) => temp * (9 / 5) + 32,
);

console.log(temperaturasFahrenheit);
