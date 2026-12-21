const students = [
    { name: "Arun", mark: 85 },
    { name: "Priya", mark: 92 },
    { name: "Kaviya", mark: 45 },
    { name: "Rahul", mark: 68 },
    { name: "Divya", mark: 78 }
];

let total = 0;
let passed = 0;
let failed = 0;
let highest = 0;

console.log("===== STUDENT RESULT REPORT =====");

for (const student of students) {

    let grade;

    // Grade calculation
    if (student.mark >= 90) {
        grade = "A";
    } else if (student.mark >= 75) {
        grade = "B";
    } else if (student.mark >= 50) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    // Pass or fail using ternary
    let result = student.mark >= 50 ? "Pass" : "Fail";

    // Count passed and failed students
    if (result === "Pass") {
        passed++;
    } else {
        failed++;
    }

    // Calculate total
    total += student.mark;

    // Find highest mark
    if (student.mark > highest) {
        highest = student.mark;
    }

    console.log("---------------------------");
    console.log("Name:", student.name);
    console.log("Mark:", student.mark);
    console.log("Grade:", grade);
    console.log("Result:", result);
}

let average = total / students.length;

console.log("===========================");
console.log("Total students:", students.length);
console.log("Total marks:", total);
console.log("Average marks:", average);
console.log("Passed:", passed);
console.log("Failed:", failed);
console.log("Highest mark:", highest);


