// Part 2 — Using axios (real world way)

const axios = require('axios');

// ─────────────────────────────────────
// 1. GET REQUEST
// ─────────────────────────────────────
async function getUser(id) {
    try {
        const response = await axios.get(
            `https://jsonplaceholder.typicode.com/users/${id}`
        );
        console.log('User:', response.data);
        return response.data;
    } catch (err) {
        console.error('Error:', err.message);
    }
}

// ─────────────────────────────────────
// 2. POST REQUEST
// ─────────────────────────────────────
async function createPost(data) {
    try {
        const response = await axios.post(
            'https://jsonplaceholder.typicode.com/posts',
            data,
            {
                headers: { 'Content-Type': 'application/json' }
            }
        );
        console.log('Created:', response.data);
        return response.data;
    } catch (err) {
        console.error('Error:', err.message);
    }
}

// ─────────────────────────────────────
// 3. PUT REQUEST
// ─────────────────────────────────────
async function updatePost(id, data) {
    try {
        const response = await axios.put(
            `https://jsonplaceholder.typicode.com/posts/${id}`,
            data
        );
        console.log('Updated:', response.data);
        return response.data;
    } catch (err) {
        console.error('Error:', err.message);
    }
}

// ─────────────────────────────────────
// 4. DELETE REQUEST
// ─────────────────────────────────────
async function deletePost(id) {
    try {
        const response = await axios.delete(
            `https://jsonplaceholder.typicode.com/posts/${id}`
        );
        console.log('Deleted! Status:', response.status);
    } catch (err) {
        console.error('Error:', err.message);
    }
}

// ─────────────────────────────────────
// 5. MULTIPLE REQUESTS AT ONCE
// ─────────────────────────────────────
async function multipleRequests() {
    try {
        // run all requests simultaneously!
        const [users, posts, todos] = await Promise.all([
            axios.get('https://jsonplaceholder.typicode.com/users'),
            axios.get('https://jsonplaceholder.typicode.com/posts'),
            axios.get('https://jsonplaceholder.typicode.com/todos')
        ]);

        console.log('Users count:', users.data.length);
        console.log('Posts count:', posts.data.length);
        console.log('Todos count:', todos.data.length);
    } catch (err) {
        console.error('Error:', err.message);
    }
}

// ─────────────────────────────────────
// 6. AXIOS WITH BASE URL (real world)
// ─────────────────────────────────────
const apiClient = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
    timeout: 5000,   // fail if no response in 5 seconds
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer mytoken123`
    }
});

// now use apiClient instead of axios
async function getPostWithClient(id) {
    const response = await apiClient.get(`/posts/${id}`);
    // baseURL + /posts/1 → full URL automatically
    console.log('Post:', response.data);
}

// test everything
async function main() {
    console.log('=== GET User ===');
    await getUser(1);

    console.log('\n=== POST Create ===');
    await createPost({ title: 'My Post', body: 'Content here', userId: 1 });

    console.log('\n=== PUT Update ===');
    await updatePost(1, { title: 'Updated Post', body: 'New content', userId: 1 });

    console.log('\n=== DELETE ===');
    await deletePost(1);

    console.log('\n=== Multiple Requests ===');
    await multipleRequests();

    console.log('\n=== Axios Client ===');
    await getPostWithClient(2);
}

main();