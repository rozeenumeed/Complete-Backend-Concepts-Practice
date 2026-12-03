import mongoose from 'mongoose'

export function connectDb(){
   mongoose.connect('DatabaseKey')
   console.log("Db is connected")
}


