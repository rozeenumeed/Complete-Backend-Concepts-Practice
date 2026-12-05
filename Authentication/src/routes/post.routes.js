
import express from 'express';
import jwt from 'jsonwebtoken';
import { UserModel } from "../Model/user.model.js";
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

router.post('/create', async (req, res) => {

    const token = req.cookies.token;

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        const user = await UserModel.findById(decode.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        console.log(user.username);

        return res.status(200).json({
            message: "User authorized",
            user
        });

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
});

export default router;
