// Task 3 — Weather Proxy Server

const http = require('http');
const axios = require('axios');

// using open-meteo - free weather API, no key needed!
const server = http.createServer(async (req, res) => {
    try {
        // GET /weather?city=pune
        if (req.method === 'GET' && req.url.startsWith('/weather')) {
            const url = new URL(req.url, 'http://localhost:3000');
            const city = url.searchParams.get('city') || 'pune';

            // city coordinates (hardcoded for demo)
            const cities = {
                pune:   { lat: 18.52, lon: 73.85 },
                mumbai: { lat: 19.07, lon: 72.87 },
                delhi:  { lat: 28.61, lon: 77.20 }
            };

            const coords = cities[city.toLowerCase()];
            if (!coords) {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'City not found' }));
                return;
            }

            // fetch from open-meteo
            const response = await axios.get(
                `https://api.open-meteo.com/v1/forecast`,
                {
                    params: {
                        latitude: coords.lat,
                        longitude: coords.lon,
                        current_weather: true
                    }
                }
            );

            const weather = response.data.current_weather;

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                city,
                temperature: `${weather.temperature}°C`,
                windspeed: `${weather.windspeed} km/h`,
                weatherCode: weather.weathercode
            }));

        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Route not found' }));
        }

    } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
    }
});

server.listen(3000, () => {
    console.log('🌤️  Weather proxy running on port 3000');
    console.log('Try: http://localhost:3000/weather?city=pune');
    console.log('Try: http://localhost:3000/weather?city=mumbai');
    console.log('Try: http://localhost:3000/weather?city=delhi');
});