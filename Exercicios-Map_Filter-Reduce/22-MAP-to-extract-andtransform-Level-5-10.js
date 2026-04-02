// You have an array of products:
const inventory = [
  { name: "T-shirt", price: 50, quantity: 10 },
  { name: "Pants", price: 120, quantity: 5 },
  { name: "Sneakers", price: 200, quantity: 3 },
  { name: "Cap", price: 30, quantity: 8 },
];

// Use map to create a new array of strings in this format:
// "Product: T-SHIRT | Total value: $500.00"
// The total value is price * quantity
// The product name must be in uppercase letters

// Expected result:
// [
//   "Product: T-SHIRT | Total value: $500.00",
//   "Product: PANTS | Total value: $600.00",
//   "Product: SNEAKERS | Total value: $600.00",
//   "Product: CAP | Total value: $240.00"
// ]

// Write your solution:
const inventoryReport = inventory.map((product) => {
  return `Product: ${product.name.toUpperCase()} | Total value: ${product.price * product.quantity}`;
});

console.log(inventoryReport);
