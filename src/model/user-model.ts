import { DataTypes,Model, InferAttributes,InferCreationAttributes } from "sequelize";
import sequelize from "../database/db-config";
import bcrypt from "bcrypt";

class User extends Model<InferAttributes<User>,InferCreationAttributes<User>>{
    declare id:string;
    declare name:string;
    declare email:string;
    declare password:string;
    async validatepassword(password:string){
        return await bcrypt.compare(password,this.password);
    }

}
User.init(
    {
        id:{
            type:DataTypes.STRING,
            primaryKey:true,
        },
        name:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        email:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        password:{
            type:DataTypes.STRING,
            allowNull:false,
        }

    },
    {
        sequelize,
        tableName:"users",
        timestamps:true

    }
)
export default User;