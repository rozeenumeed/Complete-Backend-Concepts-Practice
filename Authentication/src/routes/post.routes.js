import express from 'express'
import jwt, { verify } from 'jsonwebtoken'
import { UserModel } from "../Model/user.model.js";
import dotenv from 'dotenv'

dotenv.config()

const router=express.Router()


router.post('/create',(req,res)=>{
    const token=req.cookies.token
    const user = UserModel.findById
     try{
       const decode=jwt.verify(token, process.env.JWT_SECRET)
       if(decode.id==token.id){
          console.log(user)
       }
  }
  catch(err){
   return res.status(401).json({
    message:"Unauthorized"
   })
  }
})