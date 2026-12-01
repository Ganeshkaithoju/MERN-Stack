// Import built-in Node.js modules:
// - http: creates the web server and handles requests/responses
// - fs: reads HTML and CSS files asynchronously from disk
// - path: builds file paths that work on Windows, Mac, and Linux
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Map each valid URL route to its file inside the project
const ROUTES = {
    '/': 'public/index.html',
    '/home': 'public/index.html',
    '/about': 'public/about.html',
    '/contact': 'public/contact.html',
    '/user': 'public/user.html',
    '/styles.css': 'public/styles.css',
};

// Map file extensions to Content-Type headers so the browser knows how to render each file
const CONTENT_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
};

// Reads a file asynchronously and sends it back with the given HTTP status code
function sendFile(res, filePath, statusCode = 200) {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = CONTENT_TYPES[ext] || 'text/plain; charset=utf-8';

    // fs.readFile runs asynchronously so the server doesn't freeze while reading from disk
    fs.readFile(filePath, (err, data) => {
        if (err) {
            // If a requested file doesn't exist, show the 404 page with status 404
            if (err.code === 'ENOENT' && statusCode !== 404) {
                return sendFile(res, path.join(__dirname, 'public/404.html'), 404);
            }

            // Unexpected server error (plain text only, no hardcoded HTML)
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            return res.end('500 Internal Server Error');
        }

        // Send HTTP status code (e.g. 200 or 404) and Content-Type header
        res.writeHead(statusCode, { 'Content-Type': contentType });
        res.end(data);
    });
}

// Handles every incoming HTTP request and sends the matching HTML/CSS file
function handleRequest(req, res) {
    // Only allow GET requests for reading pages and static files
    if (req.method !== 'GET') {
        res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('405 Method Not Allowed');
    }

    // Remove query strings (e.g. "/about?id=1" -> "/about") and trailing slashes
    let urlPath = (req.url || '/').split('?')[0];
    if (urlPath.length > 1 && urlPath.endsWith('/')) {
        urlPath = urlPath.slice(0, -1);
    }

    // 1. Serve matching HTML pages and stylesheet with status 200
    if (ROUTES[urlPath]) {
        const filePath = path.join(__dirname, ROUTES[urlPath]);
        return sendFile(res, filePath, 200);
    }

    // 2. Unknown routes return the custom 404 page with HTTP status 404
    return sendFile(res, path.join(__dirname, 'public/404.html'), 404);
}

const server = http.createServer(handleRequest);

// Start listening only when run directly (e.g. "node server.js"),
// while allowing serverless platforms like Vercel to call handleRequest directly
if (require.main === module) {
    server.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

module.exports = handleRequest;
