import {configureStore} from '@reduxjs/toolkit';
import postReducer from './features/postSlice' 
import  useReducer from './features/userSlice';

export const store = configureStore({
    reducer:{
        post: postReducer,
        user: useReducer,
    },
});
