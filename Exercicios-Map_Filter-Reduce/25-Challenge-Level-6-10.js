// You have an array of orders from an e-commerce:
const orders = [
  {
    id: 1,
    customer: "Ana",
    amount: 100,
    status: "delivered",
    date: "2024-01-10",
  },
  {
    id: 2,
    customer: "John",
    amount: 250,
    status: "pending",
    date: "2024-01-11",
  },
  {
    id: 3,
    customer: "Maria",
    amount: 75,
    status: "delivered",
    date: "2024-01-12",
  },
  {
    id: 4,
    customer: "Ana",
    amount: 300,
    status: "delivered",
    date: "2024-01-13",
  },
  {
    id: 5,
    customer: "Peter",
    amount: 150,
    status: "canceled",
    date: "2024-01-14",
  },
  {
    id: 6,
    customer: "John",
    amount: 200,
    status: "delivered",
    date: "2024-01-15",
  },
  {
    id: 7,
    customer: "Maria",
    amount: 400,
    status: "pending",
    date: "2024-01-16",
  },
];

// Create a report with the following requirements:
// 1. Filter ONLY orders with status "delivered"
// 2. Calculate the total amount spent by each customer (use reduce)
// 3. Find which customer spent the most money
// 4. Calculate the average order value for delivered orders

// Expected result:
// {
//   totalPerCustomer: { Ana: 400, John: 200, Maria: 75 },
//   topCustomer: "Ana",
//   averageOrderValue: (100 + 75 + 300 + 200) / 4 = 168.75
// }

// Write your solution:
const orderReport = orders
  .filter((order) => order.status === "delivered")
  .reduce(
    (acc, client) => {
      //   if (!acc.totalPerCustomer[client.customer]) {
      //     acc.totalPerCustomer[client.customer] = 0;
      //   }
      //   acc.totalPerCustomer[client.customer] += client.amount;

      acc.totalPerCustomer[client.customer] =
        (acc.totalPerCustomer[client.customer] || 0) + client.amount;

      acc.averageOrderValue.push(client.amount);

      return acc;
    },
    { totalPerCustomer: {}, averageOrderValue: [] },
  );

let topCustomer = Object.entries(orderReport.totalPerCustomer)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 1)
  .map((item) => item[0]);

let averageOrderValue =
  orderReport.averageOrderValue.reduce((acc, value) => (acc += value)) /
  orderReport.averageOrderValue.length;

let result = {
  totalPerCustomer: orderReport.totalPerCustomer,
  topCustomer: String(topCustomer),
  averageOrderValue: averageOrderValue,
};

console.log(result);
