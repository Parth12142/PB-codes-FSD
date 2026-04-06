// Write a node.js script to write contents to the file in original manner. 
// Delete file after finishing writing
const fs = require('fs');
const filePath = 'example.txt';
const content = 'This is the original content of the file.';
fs.writeFileSync(filePath, content);
console.log(`Content written to ${filePath} successfully.`);
fs.unlinkSync(filePath);
console.log(`${filePath} deleted successfully.`);