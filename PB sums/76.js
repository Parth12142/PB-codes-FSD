// Write a function 'ArrayToObject' which takes in an array of arrays, 
// and returns an object with each pair of elements in the array as a key
// value pair and store the result in one arraytoobject.txt file.
// Input=[['Country', India'], ['State', 'Gujarat'], ['City', ‘Ahmedabad’]]
// Output= { Country  : ' India ', State  : ' Gujarat ',  City  :  
// ‘Ahmedabad’ }
function ArrayToObject(arr) {
    let result = {};
    for (let i = 0; i < arr.length; i++) {
        result[arr[i][0]] = arr[i][1];
    }
    return result;
}
const fs = require('fs');
const inputArray = [['Country', 'India'], ['State', 'Gujarat'], ['City', 'Ahmedabad']];
const outputObject = ArrayToObject(inputArray);
fs.writeFileSync('arraytoobject.txt', JSON.stringify(outputObject));
console.log("Object written to arraytoobject.txt successfully.");

