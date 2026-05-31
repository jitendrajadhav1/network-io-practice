// Task 4 — Fetch Paginated Data Sequentially

const axios = require('axios');

async function fetchAllPages(baseUrl, totalPages) {
    const allData = [];

    for (let page = 1; page <= totalPages; page++) {
        try {
            console.log(`Fetching page ${page}/${totalPages}...`);

            const response = await axios.get(baseUrl, {
                params: { _page: page, _limit: 5 }  // 5 items per page
            });

            const items = response.data;
            allData.push(...items);

            console.log(`✅ Page ${page}: got ${items.length} items`);

        } catch (err) {
            console.error(`❌ Page ${page} failed:`, err.message);
        }
    }

    return allData;
}

async function main() {
    console.log('=== Fetching paginated posts ===\n');

    const allPosts = await fetchAllPages(
        'https://jsonplaceholder.typicode.com/posts',
        3   // fetch 3 pages
    );

    console.log(`\nTotal posts fetched: ${allPosts.length}`);
    console.log('First post:', allPosts[0].title);
    console.log('Last post:', allPosts[allPosts.length - 1].title);
}

main();