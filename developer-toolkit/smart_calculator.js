function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

const multiply = function(a, b) {
    return a * b;
};

const divide = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a / b;
};

function calculate(a, b, operation) {

    const result = operation(a, b);

    console.log("Result: ", operation.name, ":", result);

}

calculate(20, 10, add);
calculate(20, 10, subtract);
calculate(20, 10, multiply);
calculate(20, 10, divide);


//counter
function createCounter() {

    let count = 0;

    return {

        increase: () => {
            count++;
            return count;
        },

        decrease: () => {
            count--;
            return count;
        },

        reset: () => {
            count = 0;
            return count;
        }

    };
}

const counter = createCounter();

console.log("Increase:", counter.increase());
console.log("Increase:", counter.increase());
console.log("Increase:", counter.increase());

console.log("Decrease:", counter.decrease());

console.log("Reset:", counter.reset());