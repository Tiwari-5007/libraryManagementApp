import express from 'express';
import dotenv from 'dotenv';
import cors from "cors";

import authRouter from './routes/authRouter.js';
import userRouter from './routes/userRouter.js';
import { connectDB, initialSetup } from './config/dbConfig.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

// Creating the Express App.
const app = express();
app.use(cors({
  origin: "http://localhost:5173", // React dev server
  credentials: true, // if sending cookies or auth headers
}));

app.use(express.json());  

// Routes
// 1) Authentication Route.
app.use('/auth',authRouter);

// 2) userRoute -->
app.use('/users',userRouter);

// 3) bookRoute -->


// Default Route for Testing only.
app.get('/',(req,res)=>{
    res.send("Welcome to the App");
});

const startServer = async() => {
  await connectDB();  // Ensure DB connection before starting server
  // await initialSetup();
  app.listen(PORT, () => {
    console.log(`Server is UP and Running on Port ${PORT}`);
  });
}

// Starting the server.
startServer();