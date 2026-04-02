// FOR LOOP - Traditional loop with counter
for (let i = 0; i < 5; i++) {
    console.log("For Loop: " + i);
}

// WHILE LOOP - Executes while condition is true
let j = 0;
while (j < 5) {
    console.log("While Loop: " + j);
    j++;
}

// DO...WHILE LOOP - Executes at least once, then checks condition
let k = 0;
do {
    console.log("Do While Loop: " + k);
    k++;
} while (k < 5);

// FOR...OF LOOP - Iterates over array values
const arr = ["a", "b", "c"];
for (const val of arr) {
    console.log("For...Of Loop: " + val);
}

// FOR...IN LOOP - Iterates over object keys/array indices
const obj = { name: "John", age: 30 };
for (const key in obj) {
    console.log("For...In Loop: " + key + " = " + obj[key]);
}

// FOREACH LOOP - Array method, executes function for each element
arr.forEach((item, index) => {
    console.log("ForEach Loop: " + index + " = " + item);
});