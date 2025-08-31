import express from 'express';
import { registerUser, loginUser} from '../controllers/userController.js';
import auth from '../middlewares/auth.js';


const userRouter = express.Router();


userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);

  




export default userRouter;