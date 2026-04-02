// Sets - Store unique values
const mySet = new Set();
mySet.add(10);
mySet.add(20);
mySet.add(30);
mySet.add(20); // Duplicate, won't be added
console.log("Set:");
console.log(mySet);

// Arrays (similar to lists)
const myArray = [1, 2, 3, 4, 5];
console.log("\nArray:");
console.log(myArray);

// Objects (similar to maps/dictionaries)
const myObject = {
    name: "John",
    age: 25,
    city: "New York"
};
console.log("\nObject:");
console.log(myObject);

// Map - Key-value pairs
const myMap = new Map();
myMap.set("key1", "value1");
myMap.set("key2", "value2");
myMap.set("key3", "value3");
console.log("\nMap:");
console.log(myMap);

// WeakSet - Stores objects only
const myWeakSet = new WeakSet();
const obj1 = { id: 1 };
const obj2 = { id: 2 };
myWeakSet.add(obj1);
myWeakSet.add(obj2);
console.log("\nWeakSet:");
console.log(myWeakSet);

// Array of Arrays (2D Array)
const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log("\n2D Array (Matrix):");
console.log(matrix);

// Nested Objects
const nestedData = {
    user: { name: "Alice", age: 30 },
    scores: [95, 87, 92]
};
console.log("\nNested Object:");
console.log(nestedData);