import mongoose from "mongoose";




const commentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    comment: {
        type: String,
        required: true,
    },
    postId: {
        type: String,
        required: true,
    }
    

})


const commentModel = mongoose.model("Comments", commentSchema);
export default commentModel;