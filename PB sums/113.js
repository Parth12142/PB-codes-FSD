// Create HTTP webpage on which Home page display “Welcome to 
// Log in page” in blue color and font size must be 32px, Login page 
// shows one HTML file from static URL having Form with detail for 
// Username, Password, submit and reset button,   Gallery page   reflect 
// one Image “hello.jpg” and any other page shows “Page Not found”.  
// Write all necessary files to perform task. (Image already exist in same 
// folder)
const http = require("http");
const fs = require("fs");
const url = require("url");
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    if (parsedUrl.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1 style='color:blue; font-size:32px;'>Welcome to Log in page</h1>");
    }
    else if (parsedUrl.pathname === "/login") {
        fs.readFile("login.html", "utf-8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Error reading login page");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            }
        });
    }
    else if (parsedUrl.pathname === "/gallery") {
        fs.readFile("gallery.html", "utf-8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Error reading gallery page");
            } else {
                res.writeHead(200, { "Content-Type": "text/html" });
                res.end(data);
            }
        });
    }
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Page Not found");
    }
});
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
});