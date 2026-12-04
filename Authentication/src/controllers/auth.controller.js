import { UserModel } from "../Model/user.model.js";

import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export async function registerUser(req,res){
    
     
     const token=jwt.sign(
       { id:user._id},
        process.env.JWT_SECRET
    )


    res.cookie("token",token)

    const cookieToken=req.cookie.token
    if(cookieToken==token){
              const user=await UserModel.create(req.body)
    }
    res.status(201).json({
        message:"User registered successfully",
        user
        
    })

   
}