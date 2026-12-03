import express from 'express'
import { connectDb } from './db/db'
app.use(express())

connectDb()
export const app=express()