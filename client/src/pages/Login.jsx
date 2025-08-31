import React,{useContext, useEffect, useState} from 'react'
import {assets} from '../assets/assets'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = ({token, setToken, username, setUsername}) => {

  const burl = import.meta.env.VITE_BACKEND_URL
  const[ currentState, setCurrentState ]= useState('Sign Up')
  const [showPasswordIcon , setShowPasswordIcon] = useState(false)
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    password: ""
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    setUserInfo({
      ...userInfo,[e.target.name]:e.target.value 
    })
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    
    try {
      
      if(currentState=== "Login") {
        const {data} = await axios.post(`${burl}/begtah/auth/login`, {email: userInfo.email , password: userInfo.password})
        if(data.success){
          setToken(data.token)
          setUsername(data.user.name)
          localStorage.setItem('token', data.token)
          localStorage.setItem('username', data.user.name)
          navigate('/')
          toast.success(data.message)
        }else{
          toast.error(data.message)
        }
      }else{
        const {data} = await axios.post(`${burl}/begtah/auth/register`, userInfo)
        if(data.success){
          setToken(data.token)
          setUsername(data.user.name)
          localStorage.setItem('token', data.token) 
          localStorage.setItem('username', data.user.name)
          navigate('/')
          toast.success(data.message)
        }else{
          toast.error(data.message)
        }
      }


    } catch (error) {
      console.log(error);
      toast.error(error.message)
      
    }

    setUserInfo({
      name: "",
      email: "",
      password: ""
    })
    
  }

  
  
  useEffect(()=> {
    if (token) {
      navigate('/')
    }
  },[token])




  return (
    <form onSubmit={submitHandler} className=' min-h-[80vw] flex flex-col items-center mt-10 '>
      <div className='flex flex-col items-center shadow-lg py-10 px-10 border border-gray-200 rounded-lg'>
        {currentState === 'Login' ? <p className='text-3xl font-medium text-gray-800 mb-2'>Login</p>:<p className='text-3xl font-medium text-gray-800 mb-2'>{currentState}</p>}
      <p className='text-gray-600 text-base mb-10'>Please {currentState === 'Login' ? 'login': 'sign up '} </p>
      
      {
      currentState === "Login" ? "" :
       <div className='flex flex-col mb-2 w-full items-start'>
        <label className='text-gray-700 mb-1' >Name</label>
        < input onChange={handleChange} name='name' className='w-full border border-gray-300 rounded-sm outline-none h-10 px-2' type="text" value={userInfo.name}  placeholder='Name'/>
      </div>
      }
      <div className='flex flex-col mb-2 w-full items-start'>
        <label className='text-gray-700 mb-1' >Email</label>
        < input onChange={handleChange} name='email' className='w-full border border-gray-300 rounded-sm outline-none h-10 px-2' type="email" placeholder='Email' value={userInfo.email}/>
      </div>
      <div className='flex flex-col mb-2 w-full items-start'>
        <label className='text-gray-700 mb-1' >Password</label>
        <div className='w-full flex items-center  justify-between border border-gray-300 rounded-sm outline-none h-10 px-2'>
          < input onChange={handleChange} name='password' className='w-full outline-none ' type={`${showPasswordIcon ? 'text' : 'password'}`} placeholder='Password' value={userInfo.password}/>
          {showPasswordIcon ? <img className='w-8 cursor-pointer' onClick={() => setShowPasswordIcon(false)} src={assets.show} alt="" /> : <img className='w-7 cursor-pointer' onClick={() => setShowPasswordIcon(true)} src={assets.hide} alt="" /> }
        </div>
        
        <button className='w-full hover:rounded-full font-bold mt-5 bg-[#71bb15]  text-white h-10 rounded-lg  cursor-pointer'>{currentState === 'Login' ? 'Login' :'Create Account' }</button>
        {currentState === 'Login' ? <p className='mt-7 text-gray-600'>Create New one! <span  onClick={() => setCurrentState('Sign Up')} className='text-indigo-700 underline cursor-pointer'>Create Account</span></p>:<p className='mt-7 text-gray-600'>Already have an account?<span onClick={() => setCurrentState('Login')} className='text-indigo-700 underline cursor-pointer'>Login Here</span></p> }
      </div>
      </div>
      
    </form>
  )
}

export default Login
