// Write a JSON script by entering user detail of three different person 
// having same age group in string format method. Print the following 
// result in object form. (1) User Details (2) Name of 2nd person and 
// his/her age.
let userDetails = [
    {
        "name": "John",
        "age": 30,
        "city": "New York"
    },
    {
        "name": "Alice",
        "age": 30,
        "city": "Los Angeles"
    },
    {
        "name": "Bob",
        "age": 30,
        "city": "Chicago"
    }
];
console.log("User Details:");
console.log(userDetails);
console.log("Name of 2nd person and his/her age:");
console.log(userDetails[1].name + ", Age: " + userDetails[1].age);