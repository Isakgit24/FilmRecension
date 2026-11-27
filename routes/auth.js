'use strict'

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const router = express.Router();

function asyncHandler(handler) {
    return (req, res, next) => 
        Promise.resolve(handler(req, res, next)).catch(next);
};

const isEmailValid = (email) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);


      router.post('/register',asyncHandler(async(req,res)=>{
        const email = typeof req.body?.email === 'string'
        ? req.body.email.trim().toLowerCase()
        :'';
           const password = typeof req.body?.password === 'string'
        ? req.body.password
        :'';
        if(!isEmailValid(email)
             || password.length < 8
             || Buffer.byteLength(password, 'utf8') > 72){
            return res.status(400).json({error:'use a valid email and a password with at least 8 letters'});
        }

        const passwordHash = await bcrypt.hash(password,12);

        try{
const [result] = await pool.execute(
    'INSERT INTO users (email,password_hash) VALUES (?,?)',
    [email,passwordHash]
);
return res.status(201).json({
    id:result.insertId,
    email
})
        }
        catch(error){
            if(error.code === 'ER_DUP_ENTRY'){
             return res.status(409).json({error:'That Email is already in use'});
            }
            throw error;
        }

      }));

      router.post('/login', asyncHandler(asyncHandler(async(req,res)=>{
              const email = typeof req.body?.email === 'string'
        ? req.body.email.trim().toLowerCase()
        :'';
           const password = typeof req.body?.password === 'string'
        ? req.body.password
        :'';
        if(!email || !password){
            return res.status(400).json({error:'Email and password needed'});
        }

        const [rows] = await pool.execute(
            'SELECT id, email, password_hash FROM users WHERE email = ?',
            [email]
        );
const user = rows[0];
if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
}
const passwordMatches = await bcrypt.compare(password, user.password_hash);
if(!passwordMatches){
return res.status(401).json({error:'Invalid password'});
}
console.log(`logged in user: ${user.email} (ID: ${user.id})`);
        const token = jwt.sign(
            {userId:user.id},
            process.env.JWT_SECRET,
            {expiresIn:'1h'}
        );

        return res.json({
                message: "logged in",
            token,
            user:{id: user.id, email:user.email}
        });
      })));

      module.exports = router;



