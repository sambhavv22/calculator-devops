const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 5000;

http
  .createServer((req, res) => {
    const filePath = path.join(__dirname, "calculator.html");

    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        console.error(err);
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Internal Server Error");
      } else {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
      }
    });
  })
  .listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
