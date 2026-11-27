'use strict'

const express = require('express');
const pool = require('../config/db');
const requireAuth = require('../middleware/auth');

const router = express.Router();
const Review = require('../models/review');
function asyncHandler(handler) {
    return (req, res, next) => 
        Promise.resolve(handler(req, res, next)).catch(next);
};

function positiveId(rawId) {
    if (typeof rawId !== 'string' || !/^[1-9]\d*$/.test(rawId)) return null;
    const id = Number(rawId);
    return Number.isSafeInteger(id) ? id : null;
};
//add review
router.post('/reviews/:movieId', requireAuth, asyncHandler(async(req, res) => {
    const movieId = positiveId(req.params.movieId);
    const rating = req.body?.rating;
    const comment = typeof req.body?.comment === 'string'
    ? req.body.comment.trim()
    :'';

    if(!movieId){
        return res.status(400).json({error: 'Invalid movie id' });
    }

    if(!Number.isInteger(rating) || rating < 1 || rating > 10){
        return res.status(400).json({error: 'Rating must be a number between 1-10' });
    }

      if(!comment || comment.length > 500){
        return res.status(400).json({error:'Comment must be between 1-500 characters'});
    };
    const [movies] = await pool.execute(
         'SELECT id FROM movies WHERE id = ? ',
         [movieId]
    )
    const [movie] = await pool.execute(
    'SELECT title FROM movies WHERE id = ?',
    [movieId]
);
 const title = movie[0].title
 if(movies.length === 0){
        return res.status(404).json({error: 'Movie not found' });
    };

    try{
        const [result] =  await pool.execute(
            'INSERT INTO reviews (user_id, movie_id, rating, comment) VALUES (?, ?, ?, ?)',
            [req.user.id, movieId, rating, comment]
        );
        const review = new Review({
            id: result.insertId,
            user_id:req.user.id,
            movie_id: movieId,
            rating,
            comment
        });
        return res.status(201).json(review.toJSON());
    }catch (error){        if(error.code === 'ER_DUP_ENTRY'){
            return res.status(409).json({error:` You have already reviewed ${title}` });
        }
        throw error;
    }
}))
//update review
router.put('/reviews/update/:movieId', requireAuth,asyncHandler(async(req,res) =>{
    const movieId = positiveId(req.params.movieId);
    const rating = req.body?.rating;
    const comment =  typeof req.body?.comment === 'string'
    ? req.body.comment.trim()
    :'';

    if(!movieId){
        return res.status(400).json({error:'invalid movie id'});
    };

    if(!Number.isInteger(rating) || rating < 1 || rating > 10){
        return res.status(400).json({error:'rating must be a number between 1-10'})
    };
    if(!comment || comment.length > 500){
        return res.status(400).json({error:'comment must be between 1-500 characters'});
    };
    const [existingReviews] = await pool.execute(
        `SELECT id FROM reviews
         WHERE movie_id = ? AND user_id = ? `,
        [movieId, req.user.id]
    );

    if(existingReviews.length === 0){
        return res.status(404).json({error:'review not found'});
    };

    await pool.execute(
        `UPDATE reviews SET rating = ?,
         comment = ? WHERE movie_id = ?
        AND user_id = ?`,
        [rating, comment, movieId, req.user.id]
    );

    const [updatedRows] = await pool.execute(
    `SELECT id, user_id, movie_id, rating, comment
    FROM reviews
    WHERE movie_id = ? AND user_id = ?`,
    [movieId,req.user.id]
    );

const review = new Review(updatedRows[0])
return res.json({
    message:'review updated',
    review: review.toJSON()
    });

}));

// get all reviews for a movie
router.get('/reviews/:movieId',asyncHandler(async(req,res)=>{

const movieId = positiveId(req.params.movieId);
if(!movieId){
    return res.status(400).json({error:'invalid movie id'});
};

const [movies] = await pool.execute(
    'SELECT id FROM movies WHERE id = ?',
    [movieId] 
);
if(movies === 0){
    return res.status(404).json({error:'movie not found'});
};

const [rows] = await pool.execute(
    `SELECT id, user_id, movie_id, rating, comment
    FROM reviews
    WHERE movie_id = ?
    ORDER BY id`,
    [movieId]  
);

const reviews = rows.map(row => new Review(row).toJSON());

return res.json({movie_id:movieId, reviews});

}));


module.exports = router

