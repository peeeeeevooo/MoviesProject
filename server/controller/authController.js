import pool from '../db.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import {validationResult} from "express-validator";

const generateAccessToken = (id,username) => {
    const payload = {
        id,
        username
    };

    return jwt.sign(payload,"123123123",{expiresIn: "24h"});
}

class AuthController {
    async register(req, res) {
        try{
            const errors = validationResult(req);
            if(!errors.isEmpty()) {
                return res.status(400).json({
                    message:"Validation error",
                    errors: errors.array()
                })
            }

            const {username, password} = req.body;

            const existingUser = await pool.query(
                `SELECT id FROM users WHERE username = $1`, [username]
            );

            if (existingUser.rows.length > 0) {
                return res.status(400).json({message:"User already exists"});
            }

            const hashedPassword = bcrypt.hashSync(password, 7);
            const user = await pool.query(
                `INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *`,
                [username,hashedPassword]
            )

            const token = generateAccessToken(user.rows[0].id, user.rows[0].username)

            res.json({
                message:"User registered successfully",
                user: user.rows[0],
                token
            });
        }catch(err){
            console.log("Register Failed",err);

            if(err.code == '23505'){
                return res.status(400).json({message:"User already registered"});
            }

            res.status(500).json({message:"Register Failed"});
        }

    }

    async login(req,res){
        try{
            const {username, password} = req.body;

            const userResult = await pool.query(
                `SELECT * FROM users WHERE username = $1`,
                [username]
            )

            if(userResult.rows.length === 0) {
                return res.status(400).json({message:"Login Failed"});
            }

            const user = userResult.rows[0];

            const validPassword = bcrypt.compareSync(password, user.password);

            if(!validPassword){
                return res.status(400).json({message:"Invalid Password"});
            }
            const token = generateAccessToken(user.id,user.username);
            return res.json({token,user})
        }catch(err){
            console.log("Login Failed",err);
            res.status(500).json({message:"Login Failed"});
        }
    }

    async getToken(req,res){
        res.json({user: req.user});
    }
}

export default new AuthController();
