// Task 5 — URL Shortener with JSON File Storage

const http = require('http');
const fs = require('fs');
const fsPromises = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DB_FILE = path.join(__dirname, 'urls.json');

// initialize db file
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({}));
}

// read urls from file
async function readURLs() {
    const data = await fsPromises.readFile(DB_FILE, 'utf8');
    return JSON.parse(data);
}

// save urls to file
async function saveURLs(urls) {
    await fsPromises.writeFile(DB_FILE, JSON.stringify(urls, null, 2));
}

// generate short code
function generateCode() {
    return crypto.randomBytes(3).toString('hex');  // e.g. "a3f9b2"
}

// collect request body
function getBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => resolve(JSON.parse(body || '{}')));
        req.on('error', reject);
    });
}

const server = http.createServer(async (req, res) => {
    try {

        // POST /shorten → create short URL
        if (req.method === 'POST' && req.url === '/shorten') {
            const { url } = await getBody(req);

            if (!url) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'URL is required' }));
                return;
            }

            const code = generateCode();
            const urls = await readURLs();
            urls[code] = { original: url, clicks: 0, createdAt: new Date() };
            await saveURLs(urls);

            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                message: 'URL shortened!',
                shortUrl: `http://localhost:3000/${code}`,
                code
            }));
        }

        // GET /:code → redirect to original URL
        else if (req.method === 'GET' && req.url.length > 1) {
            const code = req.url.slice(1);  // remove leading /
            const urls = await readURLs();

            if (!urls[code]) {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Short URL not found' }));
                return;
            }

            // increment click count
            urls[code].clicks++;
            await saveURLs(urls);

            // redirect to original URL
            res.writeHead(302, { Location: urls[code].original });
            res.end();
        }

        // GET /stats → show all URLs
        else if (req.method === 'GET' && req.url === '/stats') {
            const urls = await readURLs();
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(urls, null, 2));
        }

        else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Route not found' }));
        }

    } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
    }
});

server.listen(3000, () => {
    console.log('🔗 URL Shortener running on port 3000');
    console.log('\nEndpoints:');
    console.log('POST /shorten  → { "url": "https://google.com" }');
    console.log('GET  /:code    → redirects to original URL');
    console.log('GET  /stats    → show all shortened URLs');
});

// POST /shorten
// body: { "url": "https://google.com" }
// → get short code

// GET /stats
// → see all URLs with click counts

// Open browser → http://localhost:3000/<code>
// → redirects to google.com!