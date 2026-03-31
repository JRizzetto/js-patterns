// Common Real-World Uses of split()

// 1. Reading CSV Files
// API returns CSV data
const csvData =
  "name,email,age\nJohn,john@email.com,25\nAnna,anna@email.com,30";
const rows = csvData.split("\n");
// console.log(rows);

// 2. Parsing URL Parameters
const url = "https://example.com/products?category=shoes&size=42&color=blue";
const queryString = url.split("?")[1];
const params = queryString.split("&");
// console.log(params);

// 3. Processing Log Files
const logLine = "2024-03-30 10:30:45 ERROR Database connection failed";
const parts = logLine.split(" ");
const date = parts[0]; // "2024-03-30"
const time = parts[1]; // "10:30:45"
const level = parts[2]; // "ERROR"
const message = parts.slice(3).join(" ");
// console.log(message);

// 4. Extracting File Extension
const filename = "document.pdf";
const parts1 = filename.split(".");
const extension = parts1.slice(-1).join("");
const nameDoc = parts1.slice(0, 1).join("");
// console.log(extension);
// console.log(nameDoc);

// 5. Parsing User Input (Tags, Emails, etc.)
// User types comma-separated tags
const userInput = "javascript,react,node,typescript";
const tags = userInput.split(",");
// console.log(tags);

// Multiple emails
const emails = "john@email.com;anna@email.com;pedro@email.com";
const emailList = emails.split(";");
// console.log(emailList);

// 6. Reading Command Line Arguments (Node.js)
// Command: node app.js --name John --age 25
const args = process.argv.slice(2);
// ["--name", "John", "--age", "25"]

// Parse key-value pairs
const config = {};
args.forEach((arg) => {
  const [key, value] = arg.split("=");
  if (value) config[key.replace("--", "")] = value;
});
// { name: "John", age: "25" }

// console.log(config);

// 7. Formatting Phone Numbers
const phone = "5511499998888";
const parts2 = phone.split("");
const formatted = `${parts2[0]}${parts2[1]}-${parts2[2]}${parts2[3]}-${parts2.slice(4).join("")}`;
// console.log(formatted);

// 8. Parsing Configuration Files
const envContent = "DB_HOST=localhost\nDB_PORT=5432\nDB_NAME=mydb";
const lines = envContent.split("\n");

const config1 = {};

lines.forEach((line) => {
  const [key, value] = line.split("=");
  if (key && value) config1[key] = value;
});
// console.log(config1);

// 9. Cleaning User Input
const userInput1 = "  apple , banana , orange  ";
const cleaned = userInput1.split(",").map((item) => item.trim());
console.log(cleaned);

// 10. Building Slug URLs
const title = "My Awesome Article Title";
const slug = title.toLowerCase().split(" ").join("-");
console.log(slug);
