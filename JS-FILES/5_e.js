var http = require("http");
http.createServer(function (req, res) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write('<h2>charan is good boy</h2>');
    res.end();

}).listen(8000);
console.log("server running on port 8000");
