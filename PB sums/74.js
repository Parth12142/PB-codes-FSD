// Write a node.js script to write the text “This is data” to new.txt file. 
// After that append the text “That is data” to same new.txt file. After 
// that read the file & print the file content on console. After finishing 
// read operation print the line “Thank you for using program”. Write, 
// append & read sequence must be maintained & all operations are 
// synchronous.
const fs=require("fs");
const filePath="new.txt";
fs.writeFileSync(filePath,"This is data");
console.log("Content written to the file successfully.");
fs.appendFileSync(filePath,"That is data");
console.log("Content appended to the file successfully.");
const data=fs.readFileSync(filePath,"utf8");
console.log("File contents:");
console.log(data);
console.log("Thank you for using program");