import React, {useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, addPost, updatePost } from '../features/postSlice';

const Form = ({currentPost, setCurrentPost,token,username, setToken}) => {
  const dispatch = useDispatch()
  const { loading, error } = useSelector((state) => state.post)
  const [image , setImage] = useState(false) 
  const [postInfo, setPostInfo] = useState({
    creator: username,
    title: '',
    description: '',
    tags: ''
  })

  const isEditMode = Boolean(currentPost?._id);
  console.log(token,username);
  

  


  const handleChange = (e) => {
    setPostInfo({
      ...postInfo,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit =  async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('creator', postInfo.creator);
    formData.append('title', postInfo.title);
    formData.append('description', postInfo.description);
    formData.append('tags', postInfo.tags);
    if (image) {
      formData.append('image', image);
    }
    
    try {
      if (isEditMode) {
        await dispatch(updatePost({ id: currentPost._id, formData,token })).unwrap();
      } else {
        await dispatch(addPost({formData, token})).unwrap();
      }
      dispatch(fetchPosts());
      setPostInfo({  title: '', description: '', tags: '' });
      setImage(false);
      setCurrentPost(null);
    } catch (error) {
      console.error("Error adding post:", error);
    }
  }
    
   

   

    useEffect(() => {

      if (currentPost) {
        setPostInfo({
          title: currentPost.title,
          creator: currentPost.creator,
          description: currentPost.description,
          tags: currentPost.tags
        });
        setImage(false);
      }
    }, [dispatch,currentPost]);

  
  return (

   
    
    <div className=' w-full'>

      {
        token ? 
        
        <div className='border w-full flex flex-col gap-3 hover:cursor-pointer hover:shadow-xl border-gray-300 shadow-lg rounded-lg p-3'>
          <p className='font-bold text-lg'>{isEditMode ? "Edit Memory" : "Post Our Memory"}</p>
          <input onChange={handleChange} name='title' value={postInfo.title} className=' border border-gray-300 px-4 py-2 outline-none rounded-lg' type="text" placeholder='Title'/>
          <textarea className=' border border-gray-300 px-4 py-2 outline-none rounded-lg'
          value={postInfo.description}
          onChange={handleChange}
          name='description'
          placeholder="Description"
          rows="5"
        />
          <input className=' border border-gray-300 px-4 py-2 outline-none rounded-lg' value={postInfo.tags} onChange={handleChange} name='tags' placeholder='Tags(comma separated)'  type="text" />


      
          <label htmlFor="image">
          <div className='inline-block relative cursor-pointer'>
            <img className='w-30 ' src={image ? URL.createObjectURL(image) : currentPost?.image || assets.initial} alt="" />
            <div className='relative group w-full'>
              {/* <img className='' src={image ? '' : assets.initial} alt="" /> */}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-[#71bb15]  text-white font-bold text-xs px-2 py-1 rounded opacity-0 transition-opacity duration-300 group-hover:opacity-100">Upload Image Here</span>
            </div>
            
          </div>
          <input type="file" onChange={(e) => setImage(e.target.files[0])} hidden id='image'/>
          </label>
        <div className='flex gap-3 sm:gap-0   sm:flex-col'>
            <button onClick={handleSubmit}  className='w-full mt-3 border text-white h-10 font-bold rounded-lg bg-[#71bb15]  transition-all duration-300 cursor-pointer'> {loading ? "Submitting..." : (isEditMode ? "Update" : "Post")}</button>
            <button  onClick={() => { setPostInfo({  title: '', description: '', tags: '' }); setImage(false);}}  className='w-full mt-3 border text-white h-10 font-bold rounded-lg bg-red-500  transition-all duration-300 cursor-pointer'>Clear</button>
        </div>
        
      </div>
      : <div className='w-full flex items-center justify-center border border-gray-300 shadow-md rounded-lg p-5'>
        <p className='font-bold text-lg'>It is required to Login to post and update  memories</p>
       </div>
      }
      
    </div>
  )
}

export default Form
