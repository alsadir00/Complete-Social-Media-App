import React, { useState, useEffect } from 'react'
import {  Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Contact from './pages/Contact'
import About from './pages/About'
import Login from './pages/Login'
import Memories from './pages/Memories'


const App = () => {

  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : false);
  const [username, setUsername] = useState(localStorage.getItem('username') ? localStorage.getItem('username') : false);


  // useEffect(() => {
  //   const savedToken = localStorage.getItem('token');
  //   const savedUsername = localStorage.getItem('username');
  //   if (savedToken) setToken(savedToken);
  //   if (savedUsername) setUsername(savedUsername);
  // }, []);
  return (
    <div className='text-center'>
  
    <ToastContainer />
    <Navbar username={username}  token={token} setUsername={setUsername} setToken={setToken}/>
     


     {/*  routes */}
    <Routes>
      <Route path='/' element={<Home token={token} username={username} setToken={setToken}/>}/>
      <Route path='/about' element={<About/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='/memories' element={<Memories token={token} username={username}/>} />
      <Route path='/memories/:id' element={<Memories token={token} username={username}/>} />
      <Route path='/login' element={<Login token={token} setToken={setToken} username={username} setUsername={setUsername}/>} />
    </Routes>


    <Footer />
   

    </div>
  )
}

export default App
