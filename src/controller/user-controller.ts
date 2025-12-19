import {Request,Response} from "express";
import UserService from "../service/user-service";
import {STATUS_CODES} from "../utils/fn/constant";

class UserController{
    static async registerUser(req:Request,res:Response){
        try{
            const response=await UserService.registerUser(req.body);
            if(!response.success){
                return res.status(STATUS_CODES.BAD_REQUEST).json({message:"failed to register user"})
            }
            return res.status(STATUS_CODES.CREATED).json({message:"Register successfully",response});

        }catch(error:any){
            console.log("register error", error);
            return res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({message:"Internal server error", error});

        }
    }
    static async loginUser(req:Request,res:Response){
        try{
            const resposne=await UserService.loginUser(req.body);
            if(!resposne?.success){
                return res.status(STATUS_CODES.BAD_REQUEST).json({message:"failed to login"})         
            }
            return res.status(STATUS_CODES.OK).json({message:"Login successfully", resposne});

        }catch(error:any){
            return res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({message:"internal server error", error})

        }
    }
}
export default UserController;