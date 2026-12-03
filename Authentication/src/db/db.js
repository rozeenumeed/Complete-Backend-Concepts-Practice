import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

export function connectDb(){
   mongoose.connect('DatabaseKey')
   console.log("Db is connected")
}


