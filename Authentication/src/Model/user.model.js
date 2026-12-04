import mongoose from "mongoose";

const modelSchema= new mongoose.Schema({
    username:{
        type:String,
         unique:true
    },
    email:
    {
    type:String,
     unique:true
    },

    password:String,

})

export const UserModel=mongoose.model("User",modelSchema)
