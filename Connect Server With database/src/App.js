import express from 'express'
import {notemodels} from './models/note.model.js'



 const app=express();
app.use(express.json())
 app.post("/notes",async(req,res)=>{
    const data=req.body;

    notemodels.create({
        title:data.title,
        description:data.description
    })

    res.status(201).json({
        message:"Model is created"
    })

 })

 app.get("/notes",async(req,res)=>{
    const notes=await notemodels.find()
     res.status(200).json({
        message:"nots fetched successfully",
        notes:notes
     })  
 })

 app.delete("/notes/:id",async(req,res)=>{
   const id=req.params.id
   await notemodels.findOneAndDelete({
          _id:id
   });
    res.status(200).json({
        message :"that note is deleted"
    })
 })

 app.patch("/notes/:id", async (req, res) => {
    const id = req.params.id
    const description = req.body.description

    await notemodels.findOneAndUpdate(
        { _id: id },
        { description: description }
    )

    res.status(200).json({
        message: "updated desc"
    })
})
 export default app;
 