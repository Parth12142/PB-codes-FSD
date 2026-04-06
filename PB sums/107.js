// Write a node.js script to print query string of URL on console as well 
// as on file using ES6.
const url=require('url');
const fs=require('fs');
const myURL='http://example.com/page?name=John&age=30';
const parsedURL=url.parse(myURL,true);
const queryString=parsedURL.query;
console.log('Query String: ', queryString);
fs.writeFile('query.txt', `Query String: ${JSON.stringify(queryString)}`, (err) => {
    if (err) throw err;
    console.log('Query string written to file');
});