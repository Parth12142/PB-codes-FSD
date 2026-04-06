// Create a JSON object named Home Expenses in which you have to 
// add monthly expenses of transport , food bill and  names of different 
// family members including mother,father,brother and sister.Print the 
// expenses of father with his name
let homeExpenses = {
    "transport": 100,
    "foodBill": 300,
    "familyMembers": [
        {
            "name": "Mother",
            "expenses": 200
        },
        {
            "name": "Father",
            "expenses": 250
        },
        {
            "name": "Brother",
            "expenses": 150
        },
        {
            "name": "Sister",
            "expenses": 100
        }
    ]
};

console.log(homeExpenses.familyMembers[1].name)
console.log(homeExpenses.familyMembers[1].expenses)


