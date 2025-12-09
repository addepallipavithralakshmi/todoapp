//Create server
import express from 'express';
import {connect} from 'mongoose';
import cookieParser from "cookie-parser" ;
import {userRoute} from './APIs/UserAPI.js';
import {UserModel} from './models/UserModel.js';
import cors from 'cors';
import { verifyToken } from './middlewares/verifyToken.js';
const app=express();
app.use(cors({
    origin:["http://localhost:5173"],
    credentials:true,
}));
//add body parser middleware
app.use(express.json())
//add cookie parser
app.use(cookieParser())
//if path 

app.use("/user-api",userRoute)


//Connect to database server
async function connectDBAndstartServer(){
try{
//connect to database server
 await connect('mongodb://127.0.0.1:27017/pvptododb');
 console.log("DB connection success");
 //Start http server
 app.listen(8000,console.log("server listening on port 8000"));
}catch(err){
    console.log("Err in DB connection",err);
}
}
connectDBAndstartServer();
//page refresh route
app.get("/refresh",verifyToken,async(req,res)=>{
    console.log("user is",req.user)
    let userObj=await UserModel.findOne({email:req.user.email})
    res.status(200).json({message:"user",payload:userObj})
})