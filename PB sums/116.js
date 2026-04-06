// Write a Node.js program using the HTTP module to create a server 
// that sends a JSON response when the user visits the /api route.
// The JSON object should contain:
// name as "Rahul", course as "NodeJS",status as "Enrolled"
// Set the appropriate header for JSON data and display "404 – Page 
// Not Found" for any other route.
const http = require("http");
const server = http.createServer((req, res) => {
    if (req.url === "/api") {
        const responseData = {
            name: "Rahul",
            course: "NodeJS",
            status: "Enrolled"
        };
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(responseData));
    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 – Page Not Found");
    }
});
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
});