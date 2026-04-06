// Write a script to define two JSON objects named as “division1” and 
// “division2” having an array to store 5 integer numbers. Write this 
// object in a file named XYZ.txt using file system. Define third array  
// as result which gives output as explained below: Suppose first array 
// contains base value and second array contains power value and then 
// third array will give output as: a^b.For example: first array[0]=2 and 
// second array[0]=3 then it should return 8 in third array[0] .Also 
// append this result in XYZ.txt and as well as on console.
const fs=require('fs');
let division1={
    numbers:[2,3,4,5,6] 
};
let division2={
    numbers:[3,4,5,6,7]
};
fs.writeFile('XYZ.txt',JSON.stringify({division1,division2}), (err)=>{
    if(err) throw err;
    console.log('Division objects written to XYZ.txt');
    let result=[];  
    for(let i=0;i<division1.numbers.length;i++){
        result.push(Math.pow(division1.numbers[i],division2.numbers[i]));
    }
    fs.appendFile('XYZ.txt', '\nResult: ' + JSON.stringify(result), (err)=>{
        if(err) throw err;
        console.log('Result appended to XYZ.txt');
        console.log('Result: ', result);
    });
});