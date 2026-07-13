console.log('Starting server.js');
const http = require('http');
const fs = require('fs');
const path = require('path');

const app = http.createServer((req, res) => {
    

    if (req.url.endsWith('.css')) {
        const cssPath = path.join(__dirname, req.url);
        fs.readFile(cssPath, (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                return res.end('CSS File Not Found');
            }
            res.writeHead(200, { 'Content-Type': 'text/css' });
            return res.end(data);
        });
        return;
    }

    // 2. Handle HTML Page Routing
    let filePath = '';

    if (req.url === '/' || req.url === '/home.html') {
        filePath = path.join(__dirname, 'home.html');
    } else if (req.url === '/menu' || req.url === '/menu.html') {
        filePath = path.join(__dirname, 'menu.html');
    } else if (req.url === '/about' || req.url === '/about.html') {
        filePath = path.join(__dirname, 'about.html');
    } else if (req.url === '/contact' || req.url === '/contact.html') {
        filePath = path.join(__dirname, 'contact.html');
    } else {
        // Fallback for page links that don't exist
        res.writeHead(404, { 'Content-Type': 'text/html' });
        return res.end('<h1>404 Page Not Found</h1>');
    }

    // 3. Read the selected HTML file and send it to the browser
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            return res.end('Server Error: Unable to read file');
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        return res.end(data);
    });
});

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});