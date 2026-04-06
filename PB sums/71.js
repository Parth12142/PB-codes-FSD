// Write a Node.Js program to sort an interger array, where all element 
// are available in a file separated by white space. Print sorted array 
// elements on node.js server.
const fs = require('fs');
const filePath = 'numbers.txt';
fs.writeFileSync(filePath, '5 3 8 1 4'); // Create numbers.txt with some integers
const data = fs.readFileSync(filePath, 'utf8');
const numbers = data.split(' ')
numbers.sort((a, b) => a - b);
console.log("Sorted Array:", numbers);