import { UserModel } from "../Model/user.model.js";

import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export async function registerUser(req,res){
    const user=await UserModel.create(req.body)
     
    const alreadyExistUser=await UserModel.findOne({
    $or[
        {emial:user.body.email},
        {username:user.body.username}
    ]
    })

     const token=jwt.sign(
       { id:user._id},
        process.env.JWT_SECRET
    )


    res.cookie("token",token)

    
    res.status(201).json({
        message:"User registered successfully",
        user
        
    })

   
}