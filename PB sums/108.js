//  Write a node.js script to load a simple.html file on nodejs web server 
// & prints its contents as an html content.
const http=require('http');
const fs=require('fs');
fs.writeFile('simple.html','<html><body><h1>Hello, World!</h1></body></html>',(err)=>{
    if(err) throw err;
    console.log('simple.html created successfully');
});
const server=http.createServer((req,res)=>{
    fs.readFile('simple.html',(err,data)=>{
        if(err){
            res.writeHead(500,{'Content-Type':'text/plain'});
            res.end('Error loading file');
        } else {
            res.writeHead(200,{'Content-Type':'text/html'});
            res.end(data);
        }
    });
});
server.listen(3000,()=>{
    console.log('Server running on http://localhost:3000');
});