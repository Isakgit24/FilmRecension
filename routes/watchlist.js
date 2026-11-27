'use strict';

const express = require('express');
const pool = require('../config/db');
const requireAuth = require('../middleware/auth');
const { PoolConnection } = require('mysql2');

const router = express.Router();


function asyncHandler(handler) {
    return (req, res, next) => 
        Promise.resolve(handler(req, res, next)).catch(next);
};

function positiveId(rawId) {
    if (typeof rawId !== 'string' || !/^[1-9]\d*$/.test(rawId)) return null;
    const id = Number(rawId);
    return Number.isSafeInteger(id) ? id : null;
};

router.get('/',requireAuth,asyncHandler(async(req,res)=>{
    const [rows] = await pool.execute(
        `SELECT m.id, m.title, m.genre, m.release_year
        FROM watchlist w
        JOIN movies m ON m.id = w.movie_id
        WHERE w.user_id = ?
        ORDER BY m.title
        `,
        [req.user.id]

    );
    return res.json({Watch_list:rows});
}))

router.post('/:movieId',requireAuth,asyncHandler(async(req,res)=>{
  const movieId = positiveId(req.params.movieId);

if(!movieId){
        return res.status(400).json({error: 'Invalid movie id' });
    }

        const [movies] = await pool.execute(
         'SELECT id FROM movies WHERE id = ? ',
         [movieId]
    );
    const [movie] = await pool.execute(
        'SELECT title FROM movies WHERE id = ?',
        [movieId]
    )
    const title = movie[0].title
if (movies.length === 0) {
        return res.status(404).json({ error: 'Movie not found' });
    }

    try {
        await pool.execute(
            'INSERT INTO watchlist (user_id, movie_id) VALUES (?, ?)',
            [req.user.id, movieId]
        );

        return res.status(201).json({ message: `${title} added to watchlist` });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                error: 'Movie is already in your watchlist'
            });
        }

        throw error;
    }
}));

router.delete('/:movieId', requireAuth, asyncHandler(async (req, res) => {
    const movieId = positiveId(req.params.movieId);
const [movie] = await pool.execute(
    `SELECT m.title
    FROM watchlist w
    JOIN movies m ON m.id = w.movie_id
    WHERE w.user_id = ? AND w.movie_id = ?`,
    [req.user.id,movieId]
);
  const title = movie[0].title
    if (!movieId) {
        return res.status(400).json({ error: 'Invalid movie id' });
    }

    const [result] = await pool.execute(
        'DELETE FROM watchlist WHERE user_id = ? AND movie_id = ?',
        [req.user.id, movieId]
    );

    if (result.affectedRows === 0) {
        return res.status(404).json({ error: `${title} not found in your watchlist` });
    }

    return res.status(200).json({ message: `${title} removed from watchlist` });
}));

module.exports = router;