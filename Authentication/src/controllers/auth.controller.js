import { UserModel } from "../Model/user.model";    

export async function registerUser(req,res){
    const user=await UserModel.create(req.body)

    res.status(201).json({
        message:"User registered successfully",
        user
    })
}