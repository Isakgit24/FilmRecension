'use strict'
require('dotenv').config();

//Express 
const express = require('express');
const app = express();
app.use(express.json({ limit: '32kb' }));

// import route modules and authentication middelware
const movies = require('./routes/movies');
const auth = require('./routes/auth');
const requireAuth = require('./middleware/auth');
const reviews = require('./routes/reviews');
const watchlist = require('./routes/watchlist');

//Routes
app.use('/api/auth', auth); 
app.use('/api/movies', movies);
app.use('/api', reviews);
app.use('/api/watchlist', watchlist);





const PORT = Number(process.env.PORT || 3000);

//Start the server on configured port
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

