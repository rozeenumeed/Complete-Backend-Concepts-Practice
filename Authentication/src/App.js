import express from 'express'
import { connectDb } from './db/db.js'
import { UserModel } from './Model/user.model.js'
import  router  from './routes/auth.routes.js'
import cookieParser from 'cookie-parser'
export const app = express()
app.use(cookieParser())

app.use(express.json())

connectDb()

app.use('/api/user',router)