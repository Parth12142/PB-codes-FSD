// Write node.js script to copy content of one file to the other file. data 
// should be fetched from source.txt and insert to destination.txt,synchronously.
const fs = require('fs');
const sourceFile = 'source.txt';
const destinationFile = 'destination.txt';
fs.writeFileSync(sourceFile, 'This is the content of the source file.'); // Create source.txt with some content
const data = fs.readFileSync(sourceFile, 'utf8');
fs.writeFileSync(destinationFile, data);
console.log(`Content copied from ${sourceFile} to ${destinationFile} successfully.`);