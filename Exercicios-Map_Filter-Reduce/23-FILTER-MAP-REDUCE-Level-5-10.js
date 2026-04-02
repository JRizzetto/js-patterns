// You have an array of transactions:
const accountTransactions = [
  { type: "deposit", amount: 500 },
  { type: "withdraw", amount: 200 },
  { type: "deposit", amount: 300 },
  { type: "withdraw", amount: 100 },
  { type: "withdraw", amount: 50 },
  { type: "deposit", amount: 400 },
];

// Calculate the FINAL BALANCE using filter, map, and reduce.
// Rules:
// - Deposits: add (+)
// - Withdrawals: subtract (-)

// Expected result: 500 - 200 + 300 - 100 - 50 + 400 = 850

// Write your solution (chain the methods):
const finalBalance = accountTransactions
  .map((transition) =>
    transition.type === "deposit" ? transition.amount : -transition.amount,
  )
  .reduce((acc, value) => (acc += value));

console.log(finalBalance);
