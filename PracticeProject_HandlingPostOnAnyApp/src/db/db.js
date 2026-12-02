import  mongoose from 'mongoose'

export async  function connectDb(){
  await mongoose.connect('DatabaseLink')
  console.log("Connected to Db")
} 