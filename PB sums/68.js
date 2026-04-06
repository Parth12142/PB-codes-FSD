// Write a Node.js program using the path module to take a file path 
// '/user/docs/report.txt' and print:
// The directory name
// The base file name
// The file extension
const path = require('path');
const filePath = '/user/docs/report.txt';
const directoryName = path.dirname(filePath);
const baseFileName = path.basename(filePath);
const fileExtension = path.extname(filePath);
console.log("Directory Name:", directoryName);
console.log("Base File Name:", baseFileName);
console.log("File Extension:", fileExtension);