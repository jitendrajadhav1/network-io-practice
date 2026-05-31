// Part 3 — Real World Example — Proxy Server

const http = require('http');
const axios = require('axios');

const server = http.createServer(async (req, res) => {
    try {
        console.log(`Proxying: ${req.method} ${req.url}`);

        // forward request to JSONPlaceholder
        const response = await axios({
            method: req.method,
            url: `https://jsonplaceholder.typicode.com${req.url}`,
            headers: { 'Content-Type': 'application/json' }
        });

        // send response back to client
        res.writeHead(response.status, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify(response.data));

    } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
    }
});

server.listen(3000, () => {
    console.log('🚀 Proxy server running on port 3000');
    console.log('Try: http://localhost:3000/users');
    console.log('Try: http://localhost:3000/posts/1');
});