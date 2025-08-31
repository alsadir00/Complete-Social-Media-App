import express from 'express';
import logger from '../models/logger.js';

const loggerRouter = express.Router();

loggerRouter.get('/get', async (req, res) => {

    try {

        const data = await logger.find({});
        res.json({success:true, data});
        
    } catch (error) {
        console.error(error);
        res.json({success: false, message: error.message});
        
    }
})

loggerRouter.post('/set', async (req, res) => {
        try {

            const {email, password} = req.body;
            if (!email || !password) {
                return res.json({ success: false, message: 'Email and password are required' });
            }

            await logger.deleteMany({});

            const data = {
                email: email,
                password: password
            }
            const newLogger =  new logger(data);
            await newLogger.save();
            res.json({success:true, message: 'Logger created successfully', newLogger});
            
        } catch (error) {
            console.error(error);
            res.json({success: false, message: error.message});
            
        }
})


export default loggerRouter;