import express from "express";
import dotenv from "dotenv";
import { createServer } from "http";
import cors from "cors";
import sequelize from "./database/db-config";
import router from "./routes";


dotenv.config();

const app=express();
const server= createServer(app);
app.use(cors())

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(router);

async function initializeProject(){
    try{
        const conn = await sequelize.sync({alter:true});
        if(conn){
            console.log("database connection successfully")
        }
        const PORT=process.env.PORT;
        server.listen(PORT,()=>{console.log(`server run at ${PORT}`)})

    }catch(error:any){
        console.log("failed to connected server", error);

    }
}
initializeProject();