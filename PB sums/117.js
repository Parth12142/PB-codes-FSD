// Write a Node.js program that uses the URL module to parse query 
// parameters from the following URL:
// http://localhost:3000/?name=yen&course=NodeJS
// The server should extract the values of name and course and display 
// them in the browser response.
// Explain how the url.parse() method is used to retrieve query 
// parameters.
const http=require('http');
const url=require('url');
let url1='http://localhost:3000/?name=yen&course=NodeJS';
const server=http.createServer((req,res)=>{
    const parsedURL=url.parse(url1,true);
    const name=parsedURL.query.name;
    const course=parsedURL.query.course;
    res.writeHead(200,{"Content-Type":"text/plain"});
    res.end(`Name: ${name}, Course: ${course}`);
});
server.listen(3000,()=>{
    console.log('Server running at http://localhost:3000/');
});
