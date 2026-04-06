// Write a function 'FirstAndLast' that takes in an array, and returns an 
// object with:
// 1) the first element of the array as the object's key, and
// 2) the last element of the array as that key's value. 
// (Example input: ['ABC', 'DEF', 'Employee', 'Manager'] 
// output: ABC : 'Manager')
let inputArray= ['ABC', 'DEF', 'Employee', 'Manager'];
function FirstAndLast(arr) {
    let result = {};
    result[arr[0]]=arr[arr.length-1];
    return result;
}
console.log(FirstAndLast(inputArray));