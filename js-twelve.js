const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter first number: ", (num1) => {
  rl.question("Enter second number: ", (num2) => {
    num1 = Number(num1);
    num2 = Number(num2);

    if (num1 > 0 && num2 > 0) {
      console.log("Both numbers are positive.");
    } else if (num1 > 0 || num2 > 0) {
      console.log("At least one number is positive.");
    } else {
      console.log("Neither number is positive.");
    }

    rl.close();
  });
});