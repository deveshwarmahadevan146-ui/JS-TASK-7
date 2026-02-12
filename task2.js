
// 1. Program to print multiplication table of a given number.

// Ask user for a number
let num = 5;

// Convert to number
num = Number(num);

// Print multiplication table from 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + (num * i));
}
