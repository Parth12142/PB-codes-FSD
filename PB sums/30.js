//  Write a JS to store an array of objects having height and name. 
// display name and height of person with highest height.
let people = [
    {
        "name": "John",
        "height": 180
    },
    {
        "name": "Alice",
        "height": 165
    },
    {
        "name": "Bob",
        "height": 175
    }
];

let highestPerson = people.sort((a, b) => b.height - a.height)[0];
console.log("Name:", highestPerson.name, "Height:", highestPerson.height);w