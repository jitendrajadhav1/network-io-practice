### What is Network I/O?
File I/O = reading/writing from disk
Network I/O = reading/writing from network (internet, other servers)

File I/O                    Network I/O
────────────────            ────────────────
disk → your app             internet → your app
fs.readFile()               http.get()
fs.writeFile()              http.request()
local machine               remote server


### How Network I/O Works in Node.js
Your App
    ↓
http.request()    ← Node.js built-in
    ↓
libuv             ← handles async network call
    ↓
OS Network Stack  ← actual TCP connection
    ↓
Remote Server     ← google.com, api.github.com etc
    ↓
Response comes back via event loop
    ↓
Your callback fires


### Interview Questions & Answers
## Q: What is the difference between http.get and http.request?
"http.get is a shortcut for GET requests only — it automatically calls req.end(). http.request is for all methods (POST, PUT, DELETE) and gives you full control over headers and body."

## Q: Why use axios over built-in http module?
"Built-in http module requires manual chunk collection, JSON parsing, and error handling. Axios handles all this automatically, supports async/await natively, has request/response interceptors, timeout support, and automatic JSON parsing."

## Q: What is Promise.all and when do you use it?
"Promise.all runs multiple async operations simultaneously and waits for all to finish. Use when requests are independent of each other — much faster than sequential await calls."

## Q: What is an axios instance and why create one?
"An axios instance is a preconfigured axios client with base URL, headers, and timeout set once. All requests through the instance automatically use these settings — avoids repeating configuration in every request."

## Q: What happens when a network request times out?
"Without timeout config, a request could hang forever waiting for a response. Setting timeout in axios causes it to throw an error after the specified time — allows graceful error handling."

## Q: What is the difference between Network I/O and File I/O in Node.js?
"Both are async operations handled by libuv. File I/O uses the thread pool (4 threads by default) because some OS file operations are blocking. Network I/O uses the OS async event notification system directly (epoll on Linux, kqueue on Mac) — no thread pool needed."

### Practice Tasks
1. Fetch a user and their posts together using Promise.all
2. Create an axios instance with base URL and auth header
3. Build a weather proxy server that fetches from a public API
4. Fetch paginated data (fetch page 1, 2, 3 sequentially)
5. Build a URL shortener that stores mappings in a JSON file

