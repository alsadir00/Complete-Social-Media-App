import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/mongodb.js';
import postsRouter from './routes/postsRoute.js';
import loggerRouter from './routes/logger.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import commentRouter from './routes/commentRoutes.js';



dotenv.config();
const app = express();
const port = process.env.PORT || 4000;

// Middleware (No body-parser, use express.json())
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors());


// Connect to MongoDB
connectDB();
connectCloudinary();



// Routes
app.use('/begtah/stud', postsRouter);
app.use('/logger', loggerRouter);
app.use('/begtah/auth', userRouter);
app.use('/begtah/comments', commentRouter)

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
