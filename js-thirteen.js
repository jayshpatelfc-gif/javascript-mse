// Ternary Operator: condition ? valueIfTrue : valueIfFalse

// Example 1: Simple age check
const age = 20;
const statuse = age >= 18 ? "Adult" : "Minor";
console.log(`Age ${age}: ${statuse}`);

// Example 2: Number classification
const num = 15;
const type = num > 0 ? "Positive" : num < 0 ? "Negative" : "Zero";
console.log(`Number ${num}: ${type}`);


const score = 85;
const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
console.log(`Score ${score}: Grade ${grade}`);

// Example 4: Login message
const isLoggedIn = true;
const message = isLoggedIn ? "Welcome back!" : "Please login first";
console.log(message);

// Example 5: Discount calculation
const purchaseAmount = 150;
const discount = purchaseAmount > 100 ? purchaseAmount * 0.1 : 0;
console.log(`Amount: $${purchaseAmount}, Discount: $${discount}`);