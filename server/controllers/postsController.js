import mongoose from "mongoose";
import postsModel from "../models/postsModel.js";
import {v2 as cloudinary} from 'cloudinary';

const getPosts = async (req, res) => {
    try {

        const posts = await postsModel.find({});
        res.json({success:true, posts});
        
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
        
    }
}


const createPosts = async (req, res) => {

   
    try {

        const {title, description,likeCount,  creator, tags} = req.body;
        const imageFile = req.file;
        
       



        let imageUrl = null;

        if (imageFile) {
            const uploadImage = await cloudinary.uploader.upload(imageFile.path, {resource_type: 'image'})
            imageUrl = uploadImage.secure_url
            

        }
        const data = {
            title,
            description,
            likeCount,
            creator,
            tags,
            image: imageUrl,
        }


        const newPosts = new postsModel(data);
        await newPosts.save();
        console.log(newPosts);
        
        return res.json({success:true,data: newPosts, message: "Post created successfully", newPosts});
        
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
        
    }
}

const updatePost = async (req, res) => {
    try {

        const {id: _id} = req.params;

        const {title, description,likeCount,  creator, tags} = req.body;
        const imageFile = req.file;

        if(!mongoose.Types.ObjectId.isValid(_id)) return res.json({success: false , message: 'There is no Post with that Id!'})

            const data = {
                title,
                description,
                likeCount,
                creator,
                tags
            }
        
        const update = await postsModel.findByIdAndUpdate(_id, data , {new: true});

        if (imageFile) {
            const uploadImage = await cloudinary.uploader.upload(imageFile.path, {resource_type: 'image'})
            const imageUrl = uploadImage.secure_url
            await postsModel.findByIdAndUpdate(_id, {image: imageUrl})
        }

        res.json({success:true ,update, message: 'Informations are Updated Successfully'})
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
        
    }
}

const deletePost = async (req, res) => {
    try {
        const {id: _id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(_id)) return res.json({success: false , message: 'There is no Post with that Id!'})

        await postsModel.findByIdAndDelete(_id);

        res.json({success:true , message: 'Post Deleted Successfully'})
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
        
    }
}

const likeCounter = async (req, res) => {
    try {
        const {id: _id} = req.params;
        const {userId} = req.body;

        if(!mongoose.Types.ObjectId.isValid(_id)) return res.json({success: false , message: 'There is no Post with that Id!'})

        const post = await postsModel.findById(_id);
        const index = post.likeCount.findIndex((id) => id === String(userId))

        if(index === -1) {
            post.likeCount.push(userId)
        } else {
            post.likeCount.splice(index, 1);
        }

        const updatedPost = await postsModel.findByIdAndUpdate(_id, post, {new: true});
        console.log('Updated Post:', updatedPost);
        res.json({success:true , updatedPost})
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
        
    }
}

const singlePost = async (req, res) => {
    try {

        const {id: _id} = req.params;
        if(!mongoose.Types.ObjectId.isValid(_id)) return res.json({success: false , message: 'There is no Post with that Id!'})
        const postData = await postsModel.findById(_id)
        res.json({success:true, postData})
        
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message});
        
    }
}


export { getPosts, createPosts , updatePost, deletePost,likeCounter, singlePost};