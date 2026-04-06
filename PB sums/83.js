// Write a nodeJS script to fire an event named calculate which 
// calculates the total marks of 5 subjects about of 25 marks and 
// displays the total marks on console as an output.The calculate event 
// fires another event name percentage which takes total marks as 
// argument and percentage should get displayed in console.
const EventEmitter=require('events');
const ee=new EventEmitter();
const fs=require('fs');
let totalMarks=0;
ee.on('calculate',()=>{
    let Marks=[20,22,18,24,25];
    for(let i=0;i<Marks.length;i++){
        let sum=0;
        sum=+Marks[i];
        totalMarks+=sum;
    }
    console.log('Total Marks: '+totalMarks);
    ee.emit('percentage',totalMarks);
});
ee.on('percentage',(totalMarks)=>{
    let percentage=(totalMarks/125)*100;
    console.log('Percentage: '+percentage+'%');
    ee.emit('print',percentage,totalMarks);
});
ee.on('print',(percentage,totalMarks)=>{
    let data='Total Marks: '+totalMarks+'\nPercentage: '+percentage+'%';
    fs.writeFile('result.txt',data,(err)=>{
        if(err) throw err;
        console.log('Result saved to result.txt');
    });
})
ee.emit('calculate');

