CREATE DATABASE IF NOT EXISTS moviehub CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

USE moviehub;

CREATE TABLE IF NOT EXISTS movies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(120) NOT NULL,
    genre VARCHAR(50) NOT NULL,
    release_year SMALLINT UNSIGNED NOT NULL
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL
) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    movie_id INT NOT NULL,
    rating SMALLINT UNSIGNED NOT NULL,
    comment VARCHAR(500) NOT NULL

) ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS watchlist (
    user_id INT NOT NULL,
    movie_id INT NOT NULL,
     PRIMARY KEY (user_id, movie_id)

) ENGINE = InnoDB;

DESCRIBE movies;

DESCRIBE reviews;

DESCRIBE watchlist;

DESCRIBE users;

SELECT * FROM users ORDER BY id;

SELECT * FROM movies;

SELECT * FROM reviews;

SELECT * FROM watchlist;

SELECT 1;

SHOW TABLES;

ALTER TABLE reviews
    ADD CONSTRAINT chk_reviews_rating
        CHECK (rating BETWEEN 1 AND 10),
    ADD CONSTRAINT uq_reviews_user_movie
        UNIQUE (user_id, movie_id),
    ADD CONSTRAINT fk_reviews_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,
    ADD CONSTRAINT fk_reviews_movie
        FOREIGN KEY (movie_id) REFERENCES movies(id)
        ON DELETE CASCADE;

ALTER TABLE watchlist
    ADD CONSTRAINT fk_watchlist_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,
    ADD CONSTRAINT fk_watchlist_movie
        FOREIGN KEY (movie_id) REFERENCES movies(id)
        ON DELETE CASCADE;

ALTER TABLE movies
ADD CONSTRAINT uq_movies_title UNIQUE (title);
SHOW CREATE TABLE reviews;
SHOW CREATE TABLE watchlist;

