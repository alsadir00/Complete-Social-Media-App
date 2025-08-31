import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { assets} from "../assets/assets";
import axios from 'axios'



const burl = import.meta.env.VITE_BACKEND_URL


const initialState = { 
    posts: [], 
    loading: false,
    error: null,
    currentPost: {
        title: '',
        description: '',
        image: assets.initial,
        likeCount: 0,
        creator: '',
        tags: '',
        date: new Date(),
}
}

export const fetchPosts = createAsyncThunk(
    "post/fetchPosts", async () => {
        const {data } = await axios.get(`${burl}/begtah/stud/posts`)

        return data;
    }
)

export const addPost = createAsyncThunk( "post/addPost", async({formData, token}) => {
    const {data} = await axios.post(`${burl}/begtah/stud/create`, formData,{headers:{token}})
    return data;
})

export const updatePost = createAsyncThunk( "post/updatePost", async ({id, formData,token}) => {
    console.log(token);
    const {data} = await axios.post(`${burl}/begtah/stud/update/${id}`, formData,{headers:{token}})
    return data.update;
})

export const deletePost = createAsyncThunk( "post/deletePost", async(id) => {
    const {data} = await axios.delete(`${burl}/begtah/stud/delete/${id}`)
    return {id};
})

const postSlice = createSlice({
    name: "post",
    initialState,
    reducers:{
        setCurrentPost: (state, action) => {
            state.currentPost = action.payload;
        }
    },
    extraReducers: (builder)=> {
        builder
        .addCase(fetchPosts.pending, (state) => {
            state.loading = true;
            state.error = null
        })
        .addCase(fetchPosts.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload;
        })
        .addCase(fetchPosts.rejected, (state , action)=> {
            state.loading = false;  
            state.error = action.error.message;
            state.posts = [];
        })
        .addCase(addPost.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(addPost.fulfilled, (state, action) => {
            state.loading = false;
            state.posts.push(action.payload);
        })
        .addCase(addPost.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        })
        .addCase(updatePost.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
        .addCase(updatePost.fulfilled, (state, action) => {
            const index = state.posts.findIndex(post => post._id === action.payload._id);
            if (index !== -1) {   
              state.posts[index] = action.payload;
            }
            loading = false;
          })
          .addCase(updatePost.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
          })
          .addCase(deletePost.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(deletePost.fulfilled, (state, action) => {
            state.posts = state.posts.filter(post => post._id !== action.payload.id);
            state.loading = false;
           
        })
        .addCase(deletePost.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        });
          
    }
})

export default postSlice.reducer;