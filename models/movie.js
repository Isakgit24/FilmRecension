'use strict';
//Represent a Movie and define its JSON response format.
class Movie {
    constructor(row){
        this.id = row.id;
        this.title = row.title;
        this.genre = row.genre;
        this.release_year = row.release_year;
    }
    toJSON() {
        return {
            id: this.id,
        title: this.title,
        genre: this.genre,
        release_year:this.release_year
        };
    }
}

module.exports = Movie;