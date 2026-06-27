"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const add = (a, b) => {
    return a + b;
};
const subtract = (a, b) => {
    return a - b;
};
const multiply = (a, b) => {
    return a * b;
};
const devided = (a, b) => {
    if (b === 0) {
        throw new Error(` 0 cannot divided`);
    }
    return a / b;
};
const power = (base, exponent = 2) => {
    return Math.pow(base, exponent);
};
function calculate(operation, a, b) {
    switch (operation) {
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            return devided(a, b);
        case "^":
            return power(a, b);
        default:
            throw new Error("Invalid Operation");
    }
}
console.log("Add", calculate("+", 20, 10));
console.log("subtract", calculate("-", 20, 10));
console.log("multiply", calculate("*", 20, 10));
console.log("devided", calculate("/", 20, 10));
console.log("power", calculate("^", 20, 10));
//# sourceMappingURL=calculator.js.map