import express from 'express'
import { connectDb } from './db/db.js'
import { UserModel } from './Model/user.model.js'
con
export const app = express()

app.use(express.json())

connectDb()

app.post("/user",(req,res)=>{
    UserModel.create
})