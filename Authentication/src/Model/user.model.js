import mongoose from "mongoose";

const modelSchema= new mongoose.Schema({
    username:String,
    emal:
    {type:String,
     unique:true}
     
    password:String,

})

export const UserModel=mongoose.model("User",modelSchema)
