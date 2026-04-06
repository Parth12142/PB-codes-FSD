// Write a JSON object which contains array of 3 objects. Each object 
// contains 2 properties name and age. Now, sort an array values by age 
// in descending order. Print name in terminal as per the sorted age.
let people = [
    {
        "name": "John",
        "age": 30
    },
    {
        "name": "Alice",
        "age": 25
    },
    {
        "name": "Bob",
        "age": 35
    }
];

people.sort((a, b) => b.age - a.age);

people.forEach(person => {
    console.log("Name:", person.name);
});