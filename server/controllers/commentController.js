
import postsModel from "../models/postsModel.js";
import commentModel from "../models/commentModel.js";
import mongoose from "mongoose";

const allComments = async (req, res) => {
    try {

        const comments = await commentModel.find({})
        const posts = await postsModel.find({})

        res.json({success:true, comments, posts});
  
    } catch (error) {
        console.error(error);
        res.json({success: false, message: error.message });
        
    }
}


const addComment = async (req, res) => {
    try {

        const {name, comment,postId} = req.body;
        if(!name || !comment){
            return res.json({success: false, message: "Please provide all fields"})
        }
        const data = {
            name,
            comment,
            postId,
        }
        const newComment = new commentModel(data);
        await newComment.save();

        res.json({success: true , message: "Comment added successfully", newComment});
        
    } catch (error) {
        console.error(error);
        res.json({success: false, message: error.message });
        
    }
}

const deleteComment = async (req, res) => {
    try {

        const {id : _id} = req.params;
        if(!mongoose.Types.ObjectId.isValid(_id)) return res.json({success: false , message: 'There is no Post with that Id!'})

         await commentModel.findByIdAndDelete(_id);
    
        res.json({success:true , message: 'Comment Deleted Successfully'})
        
    } catch (error) {
        console.error(error);
        res.json({success: false, message: error.message });
        
    }
}

export { allComments, addComment, deleteComment };
