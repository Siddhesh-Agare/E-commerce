import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js';
import adminRouter from './routes/adminRoutes.js';
import authRouter from './routes/authRoutes.js';
import { auth } from './middlewares/auth.js';
import userRouter from './routes/userRoutes.js';

dotenv.config();

const PORT = process.env.PORT || 3000

const app = express();
app.use(express.json())

app.use('/api/admin',adminRouter)
app.use('/api/auth',authRouter)
app.use('/api/user',userRouter)

app.get("/api/health", (req,res)=>{
    res.status(200).json({
        status:true,
        message:"Server is running"
    })
})

app.get("/auth",auth,(req,res)=>{
    res.json({
        message:"valid token"
    })
})

const startServer = () =>{

    connectDB();

    app.listen(PORT, ()=>{
        console.log(`Server is running on http://localhost:${PORT}`);
        
    })
}

startServer();