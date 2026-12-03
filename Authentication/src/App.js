import express from 'express'
import { connectDb } from './db/db.js'
app.use(express())

connectDb()
export const app=express()