// week-2/assignment/app.js
// Platform-Based Programming - Week 2 Assignment
// Student: Oumarou Fofana
// Lecturer: Nugraha, M.Kom

console.log("=== Week 2 Assignment: JavaScript Variables and Operators ===\n");

// 1. Swap the Values
console.log("1. SWAPPING VALUES");
let x = 10;
let y = 20;
console.log(`Before swap: x = ${x}, y = ${y}`);

// Swap using third variable
let temp = x;
x = y;
y = temp;
console.log(`After swap: x = ${x}, y = ${y}\n`);

// 2. Simple Math with Variables
console.log("2. BASIC MATH OPERATIONS");
let a = 8;
let b = 3;

let sum = a + b;
let product = a * b;
let average = (a + b) / 2;

console.log(`a = ${a}, b = ${b}`);
console.log(`Sum: ${a} + ${b} = ${sum}`);
console.log(`Product: ${a} * ${b} = ${product}`);
console.log(`Average: (${a} + ${b}) / 2 = ${average}\n`);

// 3. Temperature Conversion
console.log("3. TEMPERATURE CONVERSION");
let celsius = 25;
let fahrenheit = (9/5) * celsius + 32;
let reaumur = (4/5) * celsius;
let kelvin = celsius + 273.15;

console.log(`Celsius: ${celsius}°C`);
console.log(`Fahrenheit: ${fahrenheit}°F`);
console.log(`Reaumur: ${reaumur}°Ré`);
console.log(`Kelvin: ${kelvin}K\n`);

// 4. Predict the Value
console.log("4. OPERATOR PRECEDENCE");
let a2 = 5;
let b2 = 2;
let result = a2 + b2 * a2;

console.log(`Code: let result = ${a2} + ${b2} * ${a2}`);
console.log(`Result: ${result}`);
console.log("Explanation: Multiplication (*) has higher precedence than addition (+), so:");
console.log("Step 1: b * a = 2 * 5 = 10");
console.log("Step 2: a + 10 = 5 + 10 = 15");
console.log("Final result: 15");

console.log("\n=== Week 2 Assignment Complete ===");