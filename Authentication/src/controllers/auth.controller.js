import { UserModel } from "../Model/user.model.js";
import cookieParser from 'cookie-parser'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export async function registerUser(req,res){
    const user=await UserModel.create(req.body)
     
     const token=jwt.sign(
       { id:user._id},
        process.env.JWT_SECRET
    )
    res.cookie()
    res.status(201).json({
        message:"User registered successfully",
        user,
        token
    })

   
}