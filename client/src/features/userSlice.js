

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { assets} from "../assets/assets";
import axios from 'axios'


const burl = import.meta.env.VITE_BACKEND_URL


const userSlice = createSlice({
    name: "user",
    initialState: { 
        user: null, 
        loading: false,
        error: null,
        currentUser: {
            name: '',
            email: '',
            password: '',
            image: assets.initial,
            bio: '',
            date: new Date(),
    }
},
    reducers:{
        setCurrentUser: (state, action) => {
            state.currentUser = action.payload;
        },
        setUser: (state, action) => {
            state.user = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
    },
    extraReducers: (builder)=> {
        builder
    }
})









export default userSlice.reducer;