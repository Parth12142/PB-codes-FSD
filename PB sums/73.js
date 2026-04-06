// Write a node js script to write the text “You are creating a file” to 
// help.txt file. After that append the text “you are appending data” to 
// same help.txt file. After that read the file and print file contents on 
// console. After finishing read operation , print the line “Thanks for 
// using my program” on console. write ,append,read sequence must be 
// maintain. all read ,write and append operations are  asynchronous.
const fs=require("fs");
const filePath="help.txt";
fs.writeFile(filePath,"You are creating a file",(err)=>{
    if(err){
        console.error("Error occurred while writing to the file:", err);
        return;
    }
    console.log("Content written to the file successfully.");
    fs.appendFile(filePath, "you are appending data", (err) => {
        if(err){
            console.error("Error occurred while appending to the file:", err);
            return;
        }
        console.log("Content appended to the file successfully.");
        fs.readFile(filePath, "utf8", (err, data) => {
            if(err){
                console.error("Error occurred while reading the file:", err);
                return;
            }
            console.log("File contents:");
            console.log(data);
            console.log("Thanks for using my program");
        });
    });
});