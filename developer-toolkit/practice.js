const student = {
    name: "Narmatha",
    course: "MCA",
    college: "PSG",
    marks: 95
};

for (const key in student) {
    console.log(key, ":", student[key]);
}
console.log("Name:", student.name);

// function greet(name) {
//     console.log("Hello " + name);
// }

// greet();

const greet = function() {
    return "Hello";
};

console.log(greet());

var x;
console.log(x);


const add = (a,b) =>{
    return a+b;   //Explicit return
}
console.log(add(5,10));

const multiply =(a,b) => a*b; //implicit return function (without return)
console.log(multiply(5,10));

const getStudent = () => ({
    name: "Narmatha",
    course: "MCA"
});

console.log(getStudent());


//callback function
function get(name) {
    console.log("Hello " + name);
}

function processUser(callback) {
    callback("Narmatha");
}

processUser(get);

function calculate(a, b, callback) {

    let result = a + b;

    callback(result);
}

calculate(10, 20, (answer) => {
    console.log("Result:", answer);
});

function outer() {

    let message = "Hello";

    function inner() {
        console.log(message);
    }

    return inner;
}

const result = outer();

result();

//object destruction
const user = {
    nname: "Arun",
    aage: 24,
    ccity: "Chennai"
};

// const { nname, aage, ccity } = user;

// console.log(nname);
// console.log(aage);
// console.log(ccity);

const { ccity, nname } = user;
console.log(ccity);
console.log(nname);

const numbers = [10, 20, 30, 40];

const [first, , third] = numbers;

console.log(first); // 10
console.log(third); // 30

const product = {
    name: "Laptop",
    price: 50000
};

const updated = {
    ...product,
    price: 45000
};

console.log(updated)