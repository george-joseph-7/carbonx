const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png" };

http.createServer((request, response) => {
  const requestPath = (request.url || "/").split("?")[0];
  const target = path.resolve(root, `.${requestPath === "/" ? "/index.html" : requestPath}`);
  if (!target.startsWith(root)) return response.writeHead(403).end("Forbidden");
  fs.readFile(target, (error, data) => {
    if (error) return response.writeHead(404).end("Not found");
    response.writeHead(200, { "Content-Type": types[path.extname(target)] || "application/octet-stream" });
    response.end(data);
  });
}).listen(4173, "127.0.0.1", () => console.log("CarbonX preview: http://127.0.0.1:4173"));
