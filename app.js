import express from 'express';
import 'dotenv/config';
import connectDB from './db.js/connectDb.js';
import authRouter from './routes/authRoutes.js';
import {notFound} from './middlewares/notFound.js';


const app = express();
app.use(express.json());
app.use('/api/v1/auth', authRouter);
app.use(notFound);


const startServer = async() => {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(3000, ()=>{
    console.log('Server is running on port 3000');
})
    }catch (err){
        console.error('Error starting server:', err)
    }
}

startServer();
