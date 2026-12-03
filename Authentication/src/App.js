import express from 'express'
import { connectDb } from './db/db.js'
app.use(express())


export const app=express()
connectDb()