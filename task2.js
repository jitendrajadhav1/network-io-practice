// Task 2 — Axios Instance with Base URL and Auth Header

const axios = require('axios');

// create reusable axios instance
const apiClient = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer mytoken123'
    }
});

// request interceptor - runs before every request
apiClient.interceptors.request.use((config) => {
    console.log(`→ ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
});

// response interceptor - runs after every response
apiClient.interceptors.response.use(
    (response) => {
        console.log(`← ${response.status} ${response.config.url}`);
        return response;
    },
    (error) => {
        console.error(`← Error: ${error.message}`);
        return Promise.reject(error);
    }
);

// use the instance
async function main() {
    const user = await apiClient.get('/users/1');
    console.log('User:', user.data.name);

    const post = await apiClient.get('/posts/1');
    console.log('Post:', post.data.title);

    const created = await apiClient.post('/posts', {
        title: 'New Post',
        body: 'Content',
        userId: 1
    });
    console.log('Created:', created.data);
}

main();