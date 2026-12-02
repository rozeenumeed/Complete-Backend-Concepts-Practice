import express from 'express'
import mongoose from 'mongoose'

const noteSchema= new mongoose.Schema({
    title:String,
    description:String
})

export const notemodels=mongoose.model("notes",noteSchema);