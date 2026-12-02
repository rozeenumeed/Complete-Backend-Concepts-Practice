import mongoose from 'mongoose'

export async function connectDB(){
    await mongoose.connect("mongodb+srv://roze:Whitekings1024@complete-backend.z0wxf9j.mongodb.net/halley")
    console.log("Connected to DB")
}
