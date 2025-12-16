const express = require('express');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

//EJS view engine
app.set('view engine', 'ejs');

// index route
app.get('/', (req, res) => {
    res.render('index', {
        error: null,
        city: null,
        weather: null,
        forecast: null
    });
});

// search route
app.get('/search', async (req, res) => {
    const { city, units = 'C', lang = 'en', forecast = '1' } = req.query;

    if (!city) {
        return res.render('index', {
            error: 'City is required',
            city: null,
            weather: null,
            forecast: null
        });
    }

    const unitParam = units === 'F' ? 'imperial' : 'metric';

    try {
        const url =
            forecast === '5'
                ? 'https://api.openweathermap.org/data/2.5/forecast'
                : 'https://api.openweathermap.org/data/2.5/weather';

        const response = await axios.get(url, {
            params: {
                q: city,
                units: unitParam,
                lang,
                appid: API_KEY
            }
        });

        res.render('index', {
            error: null,
            city,
            weather: response.data,
            forecast
        });

    } catch (err) {
        res.render('index', {
            error: 'API error: ' + (err.response ? err.response.data.message : err.message),
            city: null,
            weather: null,
            forecast: null
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
