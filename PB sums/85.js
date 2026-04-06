// Write a NodeJS program to create a file named test.txt containing the 
// initial text "Exam attempt ". Then, it should add three more lines to 
// the file: "Entry 1: Pass", "Entry 2: Fail", and "Entry 3: Pass".
// After writing, the program must read the file and count how many 
// times the word "Pass" appears and if the word "Pass" appears three or 
// more times, the program should erase the content inside test.txt.
const fs=require('fs');
fs.writeFile('test.txt','Exam attempt ',(err)=>{
    if(err) throw err;
    console.log('Initial text written to test.txt');
    fs.appendFile('test.txt','\nEntry 1: Pass\nEntry 2: Fail\nEntry 3: Pass',(err)=>{
        if(err) throw err;
        console.log('Additional lines added to test.txt');
        fs.readFile('test.txt','utf8',(err,data)=>{
            if(err) throw err;
            const passCount = data.split("Pass").length - 1;
            console.log(`The word "Pass" appears ${passCount} times.`);
            if(passCount >= 3) {
                fs.writeFile('test.txt','', (err)=>{
                    if(err) throw err;
                    console.log('Content of test.txt has been erased.');
                });
            }
        });
    });
});