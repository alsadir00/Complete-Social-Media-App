import React, {useEffect, useState} from 'react'
import {fetchPosts, deletePost} from '../features/postSlice'
import { assets } from '../assets/assets'
import {useNavigate} from 'react-router-dom'
import {toast} from 'react-toastify'

import { useSelector, useDispatch } from 'react-redux'
import axios from 'axios'


const Posts = ({setCurrentPost, currentPost, token,username,setToken}) => {
const burl = import.meta.env.VITE_BACKEND_URL;


  const [apassword, setApassword] =useState('')
  const [isdelete, setIsdelete] = useState(false)
 
  
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const {posts, loading, error} = useSelector((state) => state.post)
  const postsList = posts?.posts || []
 

  

  useEffect(() => {
    dispatch(fetchPosts())
  },[dispatch, currentPost]);

  const handleAdminSubmit = (id) => {
    if (apassword === import.meta.env.VITE_A_PASSWORD) {
      dispatch(deletePost(id))
      setIsdelete(false)
    } else {
      toast.error('Please Insure you are the admin')
    }
  }



  const handledeletebutton = (id) => {
    setIsdelete(true)
    setCurrentPost(postsList.find((post) => post._id === id)); 
  }
  const like =  async (id) => {
   
    try {

      const {data} = await axios.post(`${burl}/begtah/stud/like/${id}`,{},{headers: {token}})
      console.log(data);
      if(data.success) {
        toast.success('Post liked successfully')
        dispatch(fetchPosts())
      }
    else{
        toast.error('something went wrong')
      }
    }
     catch (error) {
      console.log(error);
      toast.error(error.message)
    }
    
  }

  if (loading && posts?.posts?.length >= 0) {
    return <div className='flex items-center justify-center'>
      <img src={assets.loading} alt="" />
    </div>
  }
  if(isdelete) {
    return <div className='w-full flex items-center justify-center'>
         <div className='flex flex-col mt-3 w-full items-start mb-2 flex flex-col items-start shadow-lg py-10 px-10 border border-[#71bb15] rounded-lg'>
           <label className='font-semibold mb-1' htmlFor="main">Admin password</label>
           <div className='flex justify-between items-center w-full gap-1'>
              <input className='border border-[#71bb15] outline-none w-full px-5 rounded-lg py-2' onChange={(e) => setApassword(e.target.value)} value={apassword} type="password" id='main' placeholder='Enter Admin Password'/>
              <button className=' border border-[#339eff] text-[#71bb15] font-bold cursor-pointer hover:bg-[#71bb15] hover:text-white transition-all duration-300 rounded-lg p-2' onClick={() => handleAdminSubmit(currentPost._id)}>Ok</button>
           </div> 
         </div>
  </div> 
  }
  if(error) return <div>{error}</div>
 
  return (
  <div className=''>
    <div className='w-full grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2'>
      {
        postsList.map((post, key) => {
          console.log(post);
          
          return (
            <div  className=' shadow-lg hover:translate-y-[-5px] transition-all duration-500 w-full' key={key}>
                <div className=' p-5 flex flex-col  gap-3 relative w-full border border-gray-300 rounded-lg'>
                  <img src={post.image} alt="" />
                  <div className='flex items-center border-b border-l border-gray-300 shadow-md px-3 py-2 bg-gray-200 rounded-lg hover:bg-gray-100   justify-between'>
                    <p>{post.title}</p>
                    <button onClick={() => setCurrentPost(post)} className={`${token ? "cursor-pointer  " : "opacity-20  cursor-not-allowed"}  gap-2`}>
                      <svg  xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                      <path  stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>
                    </button>
                    
                  
                  </div>
                  <div className='flex flex-col gap-2 p-3 rounded-lg shadow-sm items-start'>
                    <p className='text-md text-gray-400'>{post.tags.split(',').map((tag) => ( '#' + tag.trim() + ' '))}</p>
                    <p className='font-semibold mb-4'>{post.description}</p>
                    <div className='flex items-center  justify-between w-full'>
                      <div className='flex items-center gap-2'>
                          <button  disabled={!token} onClick={() => like(post._id)} className={`${token ? "cursor-pointer  " : "opacity-20  cursor-not-allowed"}  flexitems-center gap-2`}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282m0 0h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.904m10.598-9.75H14.25M5.904 18.5c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 0 1-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 9.953 4.167 9.5 5 9.5h1.053c.472 0 .745.556.5.96a8.958 8.958 0 0 0-1.302 4.665c0 1.194.232 2.333.654 3.375Z" />
                              </svg>
                          </button>   
                          <p> {post.likeCount.length}</p>       
                      </div>
                     
                      <button onClick={() => handledeletebutton(post._id)} className='cursor-pointer'>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                      </svg>
                     
                      </button>
                    </div>
                    
                  </div>
                  <div className=' flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-100 shadow-md cursor-pointer  hover:bg-gray-200 hover:scale-105 transition-all duration-400' onClick={() => navigate(`/memories/${post._id}`)} >
                    <button>Read More </button>
                    <img className='mt-1' src={assets.arrow_icon} alt="" />
                  </div>
                  <p className='border border-gray-200 py-2 rounded-lg w-full bg-[#339eff] font-bold attacher'>Attached By: {post.creator}</p>
                </div>
                
            </div>
          )
        })
      }
    </div>
  </div>

  )
}

export default Posts
