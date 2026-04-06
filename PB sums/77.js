// Write a Node.js program to CRUD operation of file management.                        
// 1)Create folder named "Hello". 
// 2) Create file in it named abc.txt and enter data in to it.  
// 3) Add more data at last in file. 
// 4) Read data without getting buffer data at first.                                                                        
// 5) rename file                                                                                               
// 6) Delete both file and folder.
const fs=require('fs');
const folderPath="Hello";
const filePath=`${folderPath}/abc.txt`;
if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
    console.log(`Folder "${folderPath}" created successfully.`);
}
fs.writeFileSync(filePath, 'This is the initial content of abc.txt.');
console.log(`File "${filePath}" created and data written successfully.`);
fs.appendFileSync(filePath, '\nThis is additional content appended to abc.txt.');
console.log(`Additional data appended to "${filePath}" successfully.`);
const data= fs.readFileSync(filePath, 'utf8');
console.log(`Content of "${filePath}":\n${data}`);
const newFilePath=`${folderPath}/xyz.txt`;
fs.renameSync(filePath, newFilePath);
console.log(`File renamed from "${filePath}" to "${newFilePath}" successfully.`);
fs.unlinkSync(newFilePath);
console.log(`File "${newFilePath}" deleted successfully.`);
fs.rmdirSync(folderPath);
console.log(`Folder "${folderPath}" deleted successfully.`);
