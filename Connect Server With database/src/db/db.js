import mongoose from 'mongoose'

export async function connectDB(){
    await mongoose.connect("DatabaseKey")
    console.log("Connected to DB")
}
