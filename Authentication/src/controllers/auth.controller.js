import { UserModel } from "../Model/user.model.js";

import jwt, { verify } from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export async function registerUser(req,res){
    
     
    const alreadyExistUser=await UserModel.findOne({
    $or:[
        {email:req.body.email},
        {username:req.body.username}
    ]
    })

    if(alreadyExistUser){
      return   res.status(409).json({
            message:"User already exist"
        })
    }


    const user=await UserModel.create(req.body)

     const token=jwt.sign(
       { id:user._id},
        process.env.JWT_SECRET
    )


    res.cookie("token",token)
    res.status(201).json({
        message:"User registered successfully",
        user
        
    })
  try{
       const decode=jwt.verify(token, process.env.JWT_SECRET)
       if(decode.id==token.id){
        
       }
  }
  catch(err){
   return res.status(401).json({
    message:"Unauthorized"
   })
  }

}