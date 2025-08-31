import express from 'express';
import auth from '../middlewares/auth.js';
import { addComment, allComments, deleteComment } from '../controllers/commentController.js';
const commentRouter = express.Router();







commentRouter.get('/all', allComments );
commentRouter.post('/add',  addComment );
commentRouter.delete('/delete/:id', deleteComment)




export default commentRouter;