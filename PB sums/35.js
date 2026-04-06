// Below JSON object a is given. Print below sentence in console from the 
// given object.
// Hi ! We are students of LJU . 
// Exam - FSD2 
// const a = { 
//     "A" : "LJU",
//     "B" : ["CSE", { 'M' : [ { "N" : "FSD2" } , "Exam" ]}],
//     "C" : [ {
//             "D" : "Hi",
//             "E" : ['are', 4, {'F' : ['semester', 'We']} ]
//         }],
//     "G" : {"H" : "students", "I" : ["of","!"] },
//     "J" : [{"K" :".", "L":"-"},"FSD-2"] 
//  }
const a = {
    "A": "LJU",
    "B": ["CSE", { 'M': [{ "N": "FSD2" }, "Exam"] }],
    "C": [{
        "D": "Hi",
        "E": ['are', 4, { 'F': ['semester', 'We'] }]
    }],
    "G": { "H": "students", "I": ["of", "!"] },
    "J": [{ "K": ".", "L": "-" }, "FSD-2"]
};
const sentence = `${a.C[0].D} ${a.C[0].E[2].F[1]} ${a.G.H} ${a.G.I[1]} ${a.G.I[0]} ${a.A} . Exam - ${a.B[1].M[0].N}`;
console.log(sentence);