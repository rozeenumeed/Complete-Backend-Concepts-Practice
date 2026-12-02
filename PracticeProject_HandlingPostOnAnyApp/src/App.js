
import express from 'express';
import multer from 'multer';
import cors from 'cors'
import { postModel } from './model/Post.model.js';
import { uploadFile } from './service/post.sevice.js';

export const app = express();
app.use(cors())
const upload = multer({
    storage: multer.memoryStorage()
});

app.post("/post", upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image"
            });
        }

        const result = await uploadFile(req.file.buffer);

        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        });

        return res.status(201).json({
            message: "Image uploaded successfully",
            result,
            post
        });

    } catch (error) {
        console.log("Upload Error:", error);

        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }



});

app.get("/post",async(req,res)=>{
    const AllPosts=await postModel.find()

    res.status(200).json({
        message:"all post are ",
        AllPosts

    })
})
