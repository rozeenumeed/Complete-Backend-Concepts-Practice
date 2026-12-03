import { UserModel } from "../Model/user.model";    

export async function registerUser(req,res){
    UserModel.create(req.body)
}