import express from "express"  
// const express=require("express");
import { connectDB } from "./config/db.js";

import notesRoutes from "./routes/notesRoutes.js"
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors"
dotenv.config();

const app=express();


// middleware
app.use(cors({
    origin:"http://localhost:5173",
}));

app.use(express.json()); // parse req.body
app.use(rateLimiter);

// app.use((req,res,next)=>
// {
//     console.log(`req method is ${req.method} & req url is ${req.url}`);
//     next();    
// })

app.use("/api/notes",notesRoutes);

connectDB().then(()=>
{
    app.listen(5001,()=>{
    console.log("server started");
    
    }) 
})
