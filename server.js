'use strict'
require('dotenv').config();
const express = require('express');

const app = express();

app.use(express.json({ limit: '32kb' }));

const movies = require('./routes/movies');
const auth = require('./routes/auth');
const requireAuth = require('./middleware/auth');
const reviews = require('./routes/reviews');
const watchlist = require('./routes/watchlist');

app.use('/api/auth', auth); 
app.use('/api/movies', movies);
app.use('/api', reviews);
app.use('/api/watchlist', watchlist);





const PORT = Number(process.env.PORT || 3000);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

/*
registering:
POST http://localhost:3000/api/auth/register
{
  "email": "kaffe@mail.com",
  "password": "123456789"
}
logga in:
Post  http://localhost:3000/api/auth/login
{
"email": "isak2@maill.com",
  "password": "123456789"
}

get movie:
GET http://localhost:3000/api/movies

review movie:
använd token för att skriva review
POST http://localhost:3000/api/reviews/23
{
  "rating": 9,
  "comment": "Good  Movie"
}
  update movie review;
  PUT http://localhost:3000/api/reviews/update/23
{
  "rating": 2,
  "comment": "bad  Movie"
}
  get all reviews for one movie:
   GET http://localhost:3000/api/reviews/23

  watchList:
  add movie to users watchlist
POST   http://localhost:3000/api/watchlist/23

get users watchlist:
  GET    http://localhost:3000/api/watchlist

remove movie from watchlist
DELETE http://localhost:3000/api/watchlist/movieId
*/