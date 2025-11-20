import mongoose from "mongoose"
import dotenv from "dotenv";
dotenv.config()

export const connectDB = async(req,res)=>{
    try{
    const conn = await mongoose.connect(process.env.MONGO_URI);
   console.log(`mongodb connected:${conn.connection.host}`);
    }catch(error){
        console.log("Error connecting to MONGODB", error.message);
    }
}