// Write node.js script to print “Welcome Admin” on home page of 
// server. If user request for second page it display “This is second 
// page” in italic font-style and if any other request is requested it 
// shows “Page not found” message.
const http = require("http");
const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome Admin");
    }
    else if (req.url === "/second") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1 style='font-style:italic;'>This is second page</h1>");
    }
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Page not found");
    }
});
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
});