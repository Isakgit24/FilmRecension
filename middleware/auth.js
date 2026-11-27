'use strict';

const jwt = require('jsonwebtoken');

function requireAuth(req,res,next){
    const header = req.headers.authorization;

    if(!header || !header.startsWith('Bearer ')){
        return res.status(401).json({error:'login needed'});
        }

        const token = header.slice('Bearer'.length).trim();

        try{
            const payload = jwt.verify(token,process.env.JWT_SECRET);

            if(typeof payload === 'string' || !Number.isSafeInteger(payload.userId)){
                return res.status(401).json({error:'invalid token'});
            }
            req.user = {id:payload.userId};
            return next();
        }catch{
            return res.status(401).json({error:'invalid or expired token'});
        }
    }

    module.exports = requireAuth;
