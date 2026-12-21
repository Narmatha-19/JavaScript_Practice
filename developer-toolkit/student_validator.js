const student = {
    name: "Narmatha",
    age: "21",
    course: "MCA",
    email: "student@example.com",
    isRegistered: true
};

console.log("Name:", student.name);
console.log("Name type:", typeof student.name);
console.log("Age type:", typeof student.age);
console.log("Registration type:", typeof student.isRegistered);

const age = Number(student.age);

console.log("Converted age:", age);
console.log("Converted type:", typeof age);

if (student.name) {
    console.log("Name is available");
} else {
    console.log("Name is required");
}

if (Number.isFinite(age) && age >= 18) {
    console.log("Eligible for registration");
} else {
    console.log("Not eligible");
}

//isFinite - checks whether the age is real, valid number. 

if (student.isRegistered === true) {
    console.log("Already registered");
} else {
    console.log("Registration pending");
}

const course = student.course || "Not specified";

console.log("Course:", course);

//run using node student_validator.js  or update on the package.json file under scripts and run using npm start