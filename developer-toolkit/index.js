console.log("Javascript Toolkit");
const name = "Narmatha";
console.log("Hello " + name + "!");

const os = require("os");

console.log("Operating System:", os.type());
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("Total Memory:", os.totalmem());
console.log("Free Memory:", os.freemem());

const chalk = require("chalk");

console.log(chalk.green("Welcome to Developer Toolkit!"));

console.log(chalk.blue("Learning Node.js and npm"));

console.log(chalk.red("Git basics coming next!"));

let tasks = ["Learning", "Writing", "Coding", "Debugging"];
console.log(tasks);
for (let task of tasks) {
  console.log(chalk.yellow(task));
}

const student = {
  name: "Narmatha",
  course: "MCA",
  age: 21,
  isStudent: true,
};

console.log(student);
console.log(student.name);
console.log(["name"]);

let fruits = ["Apple", "Mango"];

console.log(typeof fruits);

console.log(Array.isArray(fruits));

console.log(typeof("10" / 5));