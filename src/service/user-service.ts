import User from "../model/user-model";
import bcrypt from "bcrypt";
import { LoginPayLoad, RegisterPayLoad } from "../utils/fn/user-interface";
import {generateuuId} from "../utils/fn/generate-uuid";
import { generateAccessToken } from "../utils/fn/jwt-config";

class UserService{
    static async registerUser(paylaod:RegisterPayLoad){
        try{
            const {name, email,password}=paylaod;
            if(!name||!email||!password){
                return {success:false,message:"All fields are required"};
            }
            const exitsUser=await User.findOne({where:{email:email}});
            if(exitsUser){
                return {success:false,message:"email exist please use another email"};
            }
            const hashPassword=await bcrypt.hash(password,12);
            const users=await User.create({
                id:generateuuId(),
                name,
                email,
                password:hashPassword
            })
            return {success:true,data:users}


        }catch(error:any){
            console.log("failed to create user", error);
            throw new Error("failed to create user")

        }
    }
    static async loginUser(paylaod:LoginPayLoad){
        try{
            const{email,password}=paylaod;
            if(!email||!password){
                return {success:false,message:"All fields are required"};
            }
            const exitsUser=await User.findOne({where:{email:email}});
            if(!exitsUser){
                return {success:false, message:"User not exists"};
            }
            const accessToken = generateAccessToken(
                {
                    id:exitsUser.id,
                    name:exitsUser.name,
                    email:exitsUser.email
                }
            )
            const isMatchPassword= exitsUser.validatepassword(password);
            if(!isMatchPassword){
                return {success:false,message:"Invalid password"};
            }
            return {success:true,data:exitsUser,accessToken}

        }catch(error:any){

        }
        
    }
}
export default UserService;