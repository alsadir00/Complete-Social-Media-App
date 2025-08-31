import express from 'express';
import { createPosts, getPosts, updatePost, deletePost, likeCounter, singlePost } from '../controllers/postsController.js';
import auth from '../middlewares/auth.js'
import upload from '../middlewares/multer.js';


const postsRouter = express.Router();

// postsRouter.get('/', (req, res) => {
//     res.send('Hello from posts route!');
// });
// postsRouter.get('/test', (req, res) => {
//     res.send('Hello from posts route test!');
// });
postsRouter.get('/posts', getPosts);
postsRouter.get('/posts/:id',singlePost);


postsRouter.post('/create',upload,auth, createPosts)
;
postsRouter.post('/update/:id', upload, auth,updatePost);
postsRouter.delete('/delete/:id',deletePost);
postsRouter.post('/like/:id',auth,likeCounter)

export default postsRouter