import mongoose from "mongoose";

const modelSchema= new mongoose.Schema({
    username:String,
    emal:String,
    password:String,

})

export const UserModel=mongoose.create("User",modelSchema)
