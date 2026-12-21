const calculator = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => {
    if (b === 0) return "Error: Division by zero";
    return a / b;
  },
  "%": (a, b) => a % b,
  "**": (a, b) => a ** b,
};

function calculate(num1, operator, num2) {
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return "Error: Inputs must be numbers";
  }

  if (!Object.prototype.hasOwnProperty.call(calculator, operator)) {
    return `Error: Unsupported operator "${operator}"`;
  }

  return calculator[operator](num1, num2);
}

// Examples
console.log(calculate(10, "+", 5));   // 15
console.log(calculate(10, "-", 3));   // 7
console.log(calculate(4, "*", 6));    // 24
console.log(calculate(20, "/", 4));   // 5
console.log(calculate(10, "/", 0));   // Error: Division by zero
console.log(calculate(2, "**", 3));   // 8
console.log(calculate(10, "^", 2));   // Error: Unsupported operator "^"