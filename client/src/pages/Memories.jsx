import React from 'react'
import { useParams } from 'react-router-dom'
import { useState,useEffect } from 'react'
import {toast} from 'react-toastify'
import { assets } from '../assets/assets'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'



const Memories = ({token, username}) => {

    const {id} = useParams()
    const burl = import.meta.env.VITE_BACKEND_URL
    const [singleMemories, setSingleMemories] = useState(false);
    const [showComment, setShowComment] = useState(false)
    const [postComment, setPostComment] = useState('')
    const [comments, setComments] = useState([]);
    const [posts, setPosts] = useState([])
    const navigate = useNavigate()
   


   
    
    const getSingleMemories = async () => {
        try {

            const {data} = await axios.get(`${burl}/begtah/stud/posts/${id}`)
            if(data.success){
                setSingleMemories(data.postData)
            }
            else{
                toast.error(data.message)
            }
            
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong while fetching the memories")
        }
    }

    const getAllComments = async () => {
        try {

            const {data} = await axios.get(`${burl}/begtah/comments/all`)
            if(data.success){
                const filteredComments = data.comments.filter((item) => item.postId === id)
                const filteredPosts = data.posts.filter((item) => item.creator === singleMemories.creator && item._id !== id)
                setComments(filteredComments)
                setPosts(filteredPosts)
                console.log(filteredPosts);
                
                
                
            }
            else{
                toast.error(data.message)
            }

            
        } catch (error) {
            
            console.log(error);
            toast.error("Something went wrong while fetching the memories")
        }
    }

    const addComment = async () => {
        try {

            const {data} = await axios.post(`${burl}/begtah/comments/add`, {
                name: username,
                comment: postComment,
                postId:id
            })
            if(data.success){
                setPostComment('')
                toast.success(data.message)
            }
            else{
                toast.error(data.message)
            }
            
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong while adding the comment")
            
        }
    }

    const deleteComment = async (id) => {
        try {

            const {data} = await axios.delete(`${burl}/begtah/comments/delete/${id}`)
            if (data.success) {
                toast.success(data.message)
                getAllComments() 
             }else{
                toast.error('something went wrong')
             }
            
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong while adding the comment")
            
        }
    }


        const getTimeAgo = (dateString) => {
          const postDate = new Date(dateString);
          const now = new Date();
          const diffMs = now - postDate;
          const diffSeconds = Math.floor(diffMs / 1000);
          const diffMinutes = Math.floor(diffSeconds / 60);
          const diffHours = Math.floor(diffMinutes / 60);
          const diffDays = Math.floor(diffHours / 24);
      
          if (diffDays > 0) return `Posted ${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
          if (diffHours > 0) return `Posted ${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
          if (diffMinutes > 0) return `Posted ${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
          return `Posted just now`;
        };

    useEffect(() =>{
        getSingleMemories()
    },[id])

    useEffect(()=> {
        getAllComments()
    },[id,postComment])


   
    if (singleMemories === false) {
        return (
            <div className='flex justify-center items-center h-screen'>
                <img src={assets.loading} alt="" className='w-40 h-40' />
            </div>
        )
        
    }

  return (
    <div>
        <h1 className='title mt-6 text-[#339eff] text-[10px]'>Details For A Memory</h1>
      <div className=' border px-10 mx-10 my-4 rounded-lg border-gray-300 p-10 flex flex-col-reverse gap-5 justify-between items-center md:flex-row md:gap-0  md:items-start shadow-lg px-5 '>
      <div className='flex flex-col  p-3 items-start  h-full  '>
           
           <h2 className='text-[40px] font-bold'>Title: {singleMemories.title}</h2>
           <p className='text-gray-400 mb-5 italic text-[20px]'>{singleMemories.tags.split(',').map((item) => (<span>#{item + ' '}</span>))}</p>
           <p className='font-semibold mb-3'>{singleMemories.description}</p>
           <p className='font-semibold'>Posted by: <span className='titles'>{singleMemories.creator}</span></p>
           <p className='font-semibold mb-2'>{getTimeAgo(singleMemories.createdAt)}</p>
           <p className='text-gray-500'>{singleMemories.likeCount.length} likes</p> 
            <div className='flex gap-3 items-center justify-center'>
                <button onClick={() => setShowComment(!showComment)} className='border border-[#339eff] px-5 py-2 mt-10 rounded-lg font-bold hover:bg-[#339eff] hover:text-white transition-all duration-200 cursor-pointer'>Comments</button>
                <img onClick={() => setShowComment(!showComment)} className='w-8 flex pt-9 cursor-pointer' src={showComment ? assets.dropdown_icon :assets.arrow_icon} alt="" />
            </div>
   
       </div>
        <img className='w-100 rounded-lg h-75 lg:w-130 lg:w-105 xl:w-160 xl:h-135' src={singleMemories.image}alt="" />
        
      </div>
      { showComment ? 
      
      <div className=' border border-gray-300 shadow-lg rounded-lg p-5 mx-10 my-4'>
        <h1 className='title text-[#339eff] text-[10px]'>Comments</h1>
        <div className=' flex flex-col justify-betweenborder border-gray-300 rounded-lg p-5 mb-5 shadow-lg'>
            <p className='font-bold mb-2'>Add Comment</p>
            <div className='flex items-center justify-between gap-3 mb-10'>
                <input onChange={(e) => setPostComment(e.target.value)} className='border border-gray-300 px-4 py-2 outline-none rounded-lg w-full' type="text" value={postComment} placeholder='Add a comment...' />
                <button onClick={addComment} className='border border-[#339eff] px-5 py-2 rounded-lg font-bold hover:bg-[#339eff] hover:text-white transition-all duration-200 cursor-pointer'>Add</button>
            </div>
        </div>
        
        <div className='flex flex-col gap-5'>
            {comments.map((item) => (
                <div className='flex gap-2 items-center justify-between'>
                    <div className='flex w-full  justify-between items-start gap-3 border rounded-lg border-gray-300 p-3'>
                    
                    <div className='flex items-start gap-2'>
                        <p className='uppercase w-10 h-10  rounded-full bg-[#71bb15] text-white font-bold px-2 py-2'>{item.name[0]}</p>
                        <p className='font-bold pt-1'>{item.name}</p>
                    </div>
                    <p className='items-end'>{item.comment}</p>
                </div>

               { username === item.name ? <button onClick={() => deleteComment(item._id)} className='cursor-pointer'>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                </button>: null}
                </div>
                
            ))}
        </div>
        
      </div>
      : null
      }
      <div>
        <p className='tittle'>Related Posts: all posts by <span className='text-[#339eff] underline'>{singleMemories.creator}</span> </p>

        {

            posts.map((item) => (
                 <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mx-10 my-10 rounded-lg border border-gray-300 shadow-lg mt-10' > 
                    <div onClick={() => navigate(`/memories/${item._id}`)} className='flex flex-col gap-2 items-start justify-center p-5 cursor-pointer'>
                        <img className='w-100 rounded-lg h-75 lg:w-130 lg:w-105 xl:w-160 xl:h-135' src={item.image} alt="" />
                        <p className='font-bold items-start'>{item.title}</p>
                        <p className='font-semibold mb-2 items-start'>{getTimeAgo(item.createdAt)}</p>
                    </div>
                </div>
            ))
           
        }
       
            
         
        
        
      </div>
    </div>
  )
}

export default Memories
