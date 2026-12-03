import express from 'express'
import { connectDb } from './db/db'

connectDb()

export const app=express()