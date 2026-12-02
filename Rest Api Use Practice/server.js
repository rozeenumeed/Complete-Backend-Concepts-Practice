import express from 'express';
import app from './src/App.js';

app.use(express.json());

const notes = [];

app.get("/", (req, res) => {
    res.send("Hloo");
});

app.post('/notes', (req, res) => {
    notes.push(req.body);

    res.status(201).json({
        message: "note created successfully"
    });
});

app.get("/notes",(req,res)=>{
      res.status(200).json({
       notes:notes,
       message:"alll notes"
  });
});

app.delete("/notes/:index",(req,res)=>{
   const index=req.params.index
   delete notes[index];

   res.status(200).json({
    message:"deleted"
   })
});

app.patch("/notes/:index", (req, res) => {

    const index = Number(req.params.index);

    if (!notes[index]) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    const description = req.body.description;

    notes[index].description = description;

    res.status(200).json({
        message: "Updated record",
        notes: notes[index]
    });
});


app.listen(3000, () => {
    console.log("Server is running");
});