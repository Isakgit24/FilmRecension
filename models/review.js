'use strict';
//Represent a review and define its JSON response format.
class Review {
    constructor({id,user_id,movie_id,rating,comment}){
        this.id = id;
        this.userId = user_id;
        this.movieId = movie_id;
        this.rating = rating;
        this.comment = comment;
    }
    toJSON() {
        return {
            id: this.id,
        movie_id: this.movieId,
        user_id: this.userId,
        rating:this.rating,
        comment: this.comment
        };
    }
}

module.exports = Review;