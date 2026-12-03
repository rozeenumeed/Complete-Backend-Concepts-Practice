import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

export async function connectDb() {
    try {
        await mongoose.connect(process.env.DatabaseKey)
        console.log("Db is connected")
    } catch (error) {
        console.log("Database connection failed:", error.message)
    }
}