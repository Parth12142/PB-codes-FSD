// Write a script to define two JSON objects named as “division1” and 
// “division2” having an array to store names of students. These name 
// should be sorted alphabetically in the object and should be be written 
// to the file. At last, both division objects should be visible with names 
// sorted alphabetically in file.
let division1 = {
    "students": ["John", "Alice", "Bob", "Charlie", "Diana"]
};
division1.students.sort();

let division2 = {
    "students": ["Eve", "Frank", "Grace", "Henry", "Ivy"]
};
division2.students.sort();
console.log("Division 1:", division1);
console.log("Division 2:", division2);