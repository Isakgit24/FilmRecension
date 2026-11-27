'use strict';
const express = require('express');
const pool = require('../config/db');

const router = express.Router();
const Movie = require('../models/movie');
const requireAuth = require('../middleware/auth');

function asyncHandler(handler) {
    return (req, res, next) =>
        Promise.resolve(handler(req, res, next)).catch(next);
};
function positiveId(rawId) {
    if (typeof rawId !== 'string' || !/^[1-9]\d*$/.test(rawId)) return null;
    const id = Number(rawId);
    return Number.isSafeInteger(id) ? id : null;
};
function requiredText(body, fields) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) return null;

    const clean = {};
    for (const field of fields) {
        if (typeof body[field] !== 'string') return null;
        const value = body[field].trim();
        if (!value || value.length > 120) return null;
        clean[field] = value;
    }
    return clean;
}


//get all movies
router.get('/', asyncHandler(async (req, res) => {
    const [rows] = await pool.execute(
        'SELECT * FROM movies ORDER BY id',
       
    );
    const movies = rows.map(row => new Movie(row).toJSON());

    return res.json({ movies: movies });
}));

//get movie by id
router.get('/:id', asyncHandler(async (req, res) => {
    const id = positiveId(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid movie id' });

    const [rows] = await pool.execute('SELECT * FROM movies WHERE id = ?', [id]);
    return rows.length
        ? res.json(new Movie(rows[0]).toJSON())
        : res.status(404).json({ error: 'movie not found' });
}))
//post movie
router.post('/', asyncHandler(async (req, res) => {
    const value = requiredText(req.body, ['title', 'genre','release_year']);
    const releaseYear = Number(req.body?.release_year);
    if (!value || !Number.isSafeInteger(releaseYear) || releaseYear <= 0) {
        return res.status(400).json({ error: 'Invalid   movie data' });
    }
  
    const connection = await pool.getConnection();
    let transactionStarted = false;
    try{
await connection.beginTransaction();
 transactionStarted = true;
  const  [result] = await connection.execute(
        'INSERT INTO movies(title, genre, release_year) VALUES (?,?,?)',
        [value.title, value.genre, releaseYear]
    );

const [rows] = await connection.execute(
    'SELECT * FROM movies where id = ?',
    [result.insertId]
);

if(rows.length === 0){
    throw new Error('cant not find the movie');
}
await connection.commit();
transactionStarted = false;
 return res.status(201).json(new Movie(rows[0]).toJSON());
}catch(error){
    if(transactionStarted){
        await connection.rollback();
    }
     if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'Movie already exists' });
    }
    throw error;
} finally{
    connection.release();
    transactionStarted = false;
  
}
    
    
}));


module.exports = router

