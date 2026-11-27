# FilmRecension

**Name:** Isak Jönsson  
**Course:** Backend Database Management  
**Date:** 2026-11-27



## 1. What does my application do?

FilmRecension is an API for managing movies, users, reviews, and personal watchlists. The API allows users to register an account and log in. Once logged in, users can write reviews of movies and update their existing reviews when needed. They can also add new movies.

Users can add movies to a personal watchlist to keep track of the movies they want to watch in the future. After watching a movie, users can remove it from their watchlist


**Project features:**

- Register an account and log in.
- Protect selected API requests using JWT.
-  View and add movie
- Review movie, update reviews
- view all reviews for one movie
-add and remvove movies to a watchlist connected to users account

## 2. Technologies and folders

I use **Node.js**, **Express**, **MySQL**, and **JavaScript classes (OOP)**. Authentication uses **bcrypt** and **JWT**.

| File or folder | Purpose |
| --- | --- |
| `server.js` | Starts Express and connects the API routes. |
| `routes/` | Receives HTTP requests and sends responses. |
| `models/` | Represents data as JavaScript objects. |
| `middleware/` | Checks authentication and permissions |
| `config/db.js` | Connects to MySQL. |
| `database/` | Contains SQL files for creating the database and tables. |
| `.env` | Stores local configuration and secrets. |

## 3. Install and run – step by step

### Step 1. Open the correct project folder

-  Extract the project and open its folder in VS Code.
- Make sure you can see `server.js` and `package.json`.
- Open a terminal in that folder.

### Step 2. Install dependencies

```powershell
npm install
```

- [ ] Installation finished without errors.

### Step 3. Set up the database

Open MySQL Workbench and run the SQL files in this order:

1. `database/setup.sql` – to create the`moviehub` database and its tables.
2. `database/create_seeds.sql` – adds example movies.


- [ ] The `moviehub` database exists.
- [ ] The `users`, `movies`, `reviews` and `watchlist` tables exist.

**Important:**  Run `setup.sql` only when setting up a new database. It adds constraints that may already exist if the script has been run before.

### Step 4. Create `.env`

Copy `.env.example` to a new file named `.env`:

```powershell
Copy-Item .env.example .env
```

Open `.env` and enter **your own MySQL credentials**, database name, and `JWT_SECRET`. Keep the variable names shown in `.env.example`.

To generate a random JWT secret, run:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Copy the output into `.env` as the value of `JWT_SECRET`.

- [ ] My `.env` file is configured.
- [ ] I have **not shared** my `.env` file or JWT secret.

### Step 5. Start the server

```powershell
 npm run dev
```

- [ ] The terminal shows that movieHub is running at `http://localhost:3000` (or your configured port).
- [ ] I leave this terminal open while testing.

### Step 6. Check that the server works

Open postman and run one command at a time:
Register a account:
POST http://localhost:3000/api/auth/register
example:
{
  "email": "exmaple@mail.com",
  "password": "password"
}
log in to account:
Post  http://localhost:3000/api/auth/login

{
  "email": "exmaple@mail.com",
  "password": "password"
}

View all movies:
GET http://localhost:3000/api/movies

Review a movie:
use token that you got from logging in. as a bearer token in postman to write a review.
POST http://localhost:3000/api/reviews/movieId
example:
{
  "rating": 9,
  "comment": "Good  Movie"
}
  Update your movie review;
  PUT http://localhost:3000/api/reviews/update/movieId
  example:
{
  "rating": 2,
  "comment": "bad  Movie"
}
  get all reviews for one movie:
   GET http://localhost:3000/api/reviews/movieId

  watchList:
  Add a movie to your accounts watchlist
POST   http://localhost:3000/api/watchlist/movieId

get users watchlist:
  GET    http://localhost:3000/api/watchlist

remove movie from watchlist
DELETE http://localhost:3000/api/watchlist/movieId

- [ ] All  requests work.

## 4. Test the new features

 **only a local test database**.

- [ ] Register an account and log in.
- [ ] Send the JWT using `Authorization: Bearer ...` in postman.
- [ ] Verify that a user cannot modify someone else's data.
- [ ] Create feedback and save courses.
- [ ] Inspect the test data in MySQL Workbench.
- [ ] Remove or reset temporary admin permissions after testing.

## 5. My API endpoints

Add routes that you built or tested yourself.

| Method | Endpoint | Purpose | Tested? |
| --- | --- | --- | --- |
| GET | `/api/movies` | lists movies | [Yes] |
| POST | `/api/movies` | add new movie. | [Yes] |
| POST | `/api/auth/register` | Creates an account. | [Yes] |
| POST | `/api/auth/login` | Logs in and returns a JWT. | [Yes] |
| POST | `/api/reviews/:movieId` | add review for movie  | [Yes] |
| PUT | `/api/reviews/update/:movieId` | add review for movie  | [Yes] |
| GET | `/api/auth/reviews/:movieId` | View all reviews for one movie   | [Yes] |
| POST | `/api/watchlist` | Add movie to personal watchlist   | [Yes] |
| GET | `/api/watchlist` | View all movies in your watchlist   | [Yes] |
| DELETE | `/api/watchlist/:movieId` | Remove movie from your watchlist   | [Yes] |
| [Method] | [Your route] | [What it does] | [Yes/No] |

## 6. Explain in your own words

**What is the difference between a route and a repository?**  
A route receives and handles HTTP requests on the server. A repository groups code for reading and writing data in the database, so database logic can be reused.

**Why do we use `await` when retrieving data from MySQL?**  
Because database queries are async and return a promise. so await pauses the function until all data is ready to use, so node.js is free to start other request and is not be blocked. 

**What does `bcrypt` do?**  
bcrypt hashes a user’s password when they register and compares the password entered at login with the stored hash.
Passwords are hashed so the database does not need to store them in readable text. If someone gains access to the database, they see password hashes instead of the actual passwords.

**What is the difference between `JWT_SECRET` and a JWT token?**  
JWT_SECRET is the key that the server uses to verify and sign in tokens. its kept secret in a .env fil and not to be shared with anyone else.
JWT token is the sting the server generates when a user log in and signed by the secret.

## 7. Troubleshooting

| Problem | What to check first |
| --- | --- |
| `Missing script: dev` | Check that `package.json` has a `dev` script and that you are in the correct folder. |
| `Cannot find module` | Check file names and paths, especially `routers/` and `config/db.js`. |
| MySQL connection fails | Check that MySQL is running and that `.env` and the database name are correct. |
| `401 Unauthorized` | Check that you logged in and sent the correct Bearer token. |
| `403 Forbidden` | Check that your account has the required permissions. |

**One issue I encountered and how I solved it:**  
- When I posted a movie postman showed me a error but the movie was still saved in the database. It was because the INSERT query was committed immediately .The error was because the rows variable was used outside of the try block where it was declared and since their was no transaction the INSERT could not be undone. I solved it by wrapping both the INSERT and SELECT on the same transaction on a single connection from pool.getconnection(). and used the rows variable in the right block. now if it fails rollback() reverts the INSERT and commit() only runs when both queries succeed.


## 8. Final checklist

- [ ] The application starts without errors.
- [ ] The database works.
- [ ] I have tested my API endpoints.
- [ ] I can explain the most important parts of the code.
- [ ] I have filled in my own answers in this README.
- [ ] I am not submitting `.env` or `node_modules`.



