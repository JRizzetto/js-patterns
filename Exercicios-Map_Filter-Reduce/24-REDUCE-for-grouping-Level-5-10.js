// You have an array of people:
const people = [
  { name: "Ana", city: "NY", age: 25 },
  { name: "John", city: "LA", age: 30 },
  { name: "Maria", city: "NY", age: 28 },
  { name: "Peter", city: "CHI", age: 22 },
  { name: "Carla", city: "LA", age: 35 },
];

// Use reduce to group people by city.
// The result should be an object where the key is the city,
// and the value is an array with the names of people from that city.

// Expected result:
// {
//   NY: ["Ana", "Maria"],
//   LA: ["John", "Carla"],
//   CHI: ["Peter"]
// }

// Write your solution:
const peopleByCity = people.reduce((acc, p) => {
  if (!acc[p.city]) {
    acc[p.city] = [];
  }

  acc[p.city].push(p.name);

  return acc;
}, {});

console.log(peopleByCity);
