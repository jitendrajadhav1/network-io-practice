// Part 1 — Built-in http and https modules

const https = require('https');
const http = require('http');

// ─────────────────────────────────────
// 1. SIMPLE GET REQUEST
// ─────────────────────────────────────
function simpleGet(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';

            // data arrives in chunks
            res.on('data', (chunk) => {
                data += chunk;
            });

            // all chunks received
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    headers: res.headers,
                    body: JSON.parse(data)
                });
            });

        }).on('error', (err) => {
            reject(err);
        });
    });
}

// ─────────────────────────────────────
// 2. POST REQUEST
// ─────────────────────────────────────
function postRequest(hostname, path, data) {
    return new Promise((resolve, reject) => {
        const body = JSON.stringify(data);

        const options = {
            hostname,
            path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body)
            }
        };

        const req = https.request(options, (res) => {
            let responseData = '';

            res.on('data', (chunk) => {
                responseData += chunk;
            });

            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    body: JSON.parse(responseData)
                });
            });
        });

        req.on('error', (err) => reject(err));

        // send the body
        req.write(body);
        req.end();
    });
}

// test both
async function main() {
    // GET request to public API
    console.log('=== GET Request ===');
    const response = await simpleGet('https://jsonplaceholder.typicode.com/users/1');
    console.log('Status:', response.statusCode);
    console.log('User:', response.body);

    // POST request
    console.log('\n=== POST Request ===');
    const post = await postRequest(
        'jsonplaceholder.typicode.com',
        '/posts',
        { title: 'Hello', body: 'World', userId: 1 }
    );
    console.log('Status:', post.statusCode);
    console.log('Created:', post.body);
}

main();