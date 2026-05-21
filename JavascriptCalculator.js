// Function to add two numbers
function calculateSum(num1, num2) {
  return num1 + num2;
}

// Testing sum function
console.log(calculateSum(2, 5));
console.log(calculateSum(10, 10));
console.log(calculateSum(5, 5));


// Function to subtract second number from first
function calculateDifference(num1, num2) {
  return num1 - num2;
}

// Testing difference function
console.log(calculateDifference(22, 5));
console.log(calculateDifference(12, 1));
console.log(calculateDifference(17, 9));


// Function to multiply two numbers
function calculateProduct(num1, num2) {
  return num1 * num2;
}

// Testing product function
console.log(calculateProduct(13, 5));


// Function to divide two numbers with zero-check protection
function calculateQuotient(num1, num2) {
  return num2 === 0 ? "Error: Division by zero" : num1 / num2;
}

// Testing quotient function
console.log(calculateQuotient(7, 11));
console.log(calculateQuotient(3, 0));


// Function to square a number
function calculateSquare(num) {
  return num ** 2;
}

// Testing square function
console.log(calculateSquare(2));
console.log(calculateSquare(9));


// Function to calculate square root using Math library
function calculateSquareRoot(num) {
  return Math.sqrt(num);
}

// Testing square root function
console.log(calculateSquareRoot(25));
console.log(calculateSquareRoot(100));