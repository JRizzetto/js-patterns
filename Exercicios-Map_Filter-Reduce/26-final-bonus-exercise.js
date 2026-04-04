// You have a list of students with multiple test scores:
const students = [
  { name: "Ana", scores: [8, 7, 9] },
  { name: "John", scores: [5, 6, 4] },
  { name: "Maria", scores: [10, 9, 8] },
  { name: "Peter", scores: [6, 5, 7] },
];

// Create a report that:
// 1. Calculates the average score for each student
// 2. Filters students with average >= 7 (approved)
// 3. Returns an array of approved student names in uppercase
// 4. Sorts them alphabetically

// Expected result: ["ANA", "MARIA"]

// Write your solution (chain all methods!):
const approvedStudents = students
  .map((student) => ({
    name: student.name,
    average:
      student.scores.reduce((acc, score) => (acc += score), 0) /
      student.scores.length,
  }))
  .filter((value) => value.average >= 7);

let result = [];

for (let student of approvedStudents) {
  result.push(student.name.toUpperCase());
}

console.log(result);
