import express from "express";
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import authRoutes from "./controllers/auth.controller.js";
import userRoutes from "./controllers/user.controller.js";
import adminRoutes from "./controllers/admin.controller.js";


const app = express();
const PORT = process.env.PORT || 3000;
dotenv.config();

app.use(express.json());


app.get("/", (req, res) => {
  res.send("Hello, World!");
});
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

app.listen(3001,(req,res)=>{
    connectDB();
    console.log("server is running on port 3001 ")
})
