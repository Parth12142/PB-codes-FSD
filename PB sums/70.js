//  Write a program to demonstrate various methods of path module in 
// Node.js
const path = require('path');
const filePath = '/user/docs/report.txt';

console.log("Directory Name:", path.dirname(filePath));
console.log("Base File Name:", path.basename(filePath));
console.log("File Extension:", path.extname(filePath));
console.log("File Name (without extension):", path.parse(filePath).name);