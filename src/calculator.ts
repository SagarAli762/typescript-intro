const add = (a: number, b: number): number => {
  return a + b;
};
const subtract = (a: number, b: number): number => {
  return a - b;
};
const multiply = (a: number, b: number): number => {
  return a * b;
};
const devided = (a: number, b: number): number => {
  if (b === 0) {
    throw new Error(` 0 cannot divided`);
  }
  return a / b;
};
const power = (base: number, exponent: number = 2): number => {
  return Math.pow(base, exponent);
};
function calculate(operation: string, a: number, b: number) {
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
