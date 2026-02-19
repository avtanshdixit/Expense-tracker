import express from "express";
import dotenv from "dotenv";
dotenv.config();

import userRouter from "./user/user.routes.js"
const app=express();
app.listen(3000,()=>console.log("server is running on port 3000"));

//database connection
import mongoose from "mongoose";
mongoose.connect(process.env.DB_URL)
.then(()=>console.log("Database connected"))
.catch(()=>console.log("Database not connected"))

//app level middleware
import moragn from "morgan";
app.use(moragn("dev"));
app.use(express.json());

//route level middleware
app.use("/api/user",userRouter);