// Common Daily Uses of slice()

const csvToArray = (str) => {
  let result = str.slice(3, 6);

  console.log(result);
};
// console.log(csvToArray("Jefferson"));

// 1. Copy an entire array (most common)
const original = [1, 2, 3, 4];
const copy = original.slice();
// console.log(copy);

// 2. Remove first element (like your exercise needs)
const rows = ["header", "row1", "row2"];
const withoutHeader = rows.slice(1, 2);
// console.log(withoutHeader);

// 3. Get last N elements
const items = [10, 20, 30, 40, 50];
const lastTwo = items.slice(-2);
// console.log(lastTwo);

// 4. Get a portion in the middle
const data = [1, 2, 3, 4, 5, 6];
const middle = data.slice(2, 4);
// console.log(middle);

// 5. Remove last element
const fruits = ["apple", "banana", "orange"];
const withoutLast = fruits.slice(0, -1);
// console.log(withoutLast);

// 6. Get elements after a specific position
const logs = ["error1", "error2", "success", "error3"];
const afterSuccess = logs.slice(logs.indexOf("success") + 1);
console.log(afterSuccess);
