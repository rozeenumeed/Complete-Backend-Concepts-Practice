import express from 'express'
import jwt, { verify } from 'jsonwebtoken'
const router=express.Router()


router.post('/create')