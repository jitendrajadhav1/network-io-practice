// Task 1 — Fetch User and Posts Together

const axios = require('axios');

async function getUserWithPosts(userId) {
    try {
        // fetch user and posts simultaneously
        const [userRes, postsRes] = await Promise.all([
            axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`),
            axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
        ]);

        const result = {
            user: userRes.data,
            posts: postsRes.data,
            totalPosts: postsRes.data.length
        };

        console.log('User:', result.user.name);
        console.log('Total Posts:', result.totalPosts);
        console.log('First Post:', result.posts[0].title);

        return result;

    } catch (err) {
        console.error('Error:', err.message);
    }
}

getUserWithPosts(1);