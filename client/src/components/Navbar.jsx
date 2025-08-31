import React, { useState, useEffect } from 'react'
import { assets ,posts} from '../assets/assets'
import { NavLink , useNavigate} from 'react-router-dom'



const Navbar = ({username,setUsername,setToken, token}) => {

 
  const [showMenu, setShowMenu] = useState(false)
  const navigate = useNavigate()
  


  const logout = () => {
    navigate('/login')
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    setUsername(false)
    setToken(false)
    setShowMenu(false)    
  };


  

  return (
    <div>
      <div className='flex justify-between items-center bg-white p-4 shadow-md border-b border-gray-200 rounded-xl'>
        <div onClick={() => navigate('/')} className='flex items-center cursor-pointer'>
          <img className=' w-10 inline-block' src={assets.logo} alt="" />
          <div>
            <p className='inline-block pt-6 logo text-lg text-[#339eff]'>egtah</p>
          </div>
      </div>
      <ul className='hidden md:flex items-start gap-5  font-medium'>
          <NavLink to='/' className='' >
            <li className=' text-[#71bb15] font-bold py-1 hover:bg-[#71bb15] hover:text-white hover:p-2 rounded-lg px-0.5 transition-all duration-200'>HOME</li>
            <hr className='border-none outline-none h-0.5 bg-[#71bb15] w-3/5 m-auto hidden' />
          </NavLink>
          {/* <NavLink to='/memories' >
            <li className='py-1 text-[#71bb15] font-bold hover:bg-[#71bb15] hover:text-white hover:p-2 rounded-lg px-0.5 transition-all duration-200'>MEMORIES</li>
            <hr className='border-none outline-none h-0.5 bg-indigo-700 w-3/5 m-auto hidden ' />
          </NavLink> */}
          <NavLink to='/contact' >
            <li className='py-1 text-[#71bb15] font-bold hover:bg-[#71bb15] hover:text-white hover:p-2 rounded-lg px-0.5 transition-all duration-200'>CONTACT</li>
            <hr className='border-none outline-none h-0.5 bg-indigo-700 w-3/5 m-auto hidden' />
          </NavLink>
          <NavLink to='/about' >
            <li className='py-1 text-[#71bb15] font-bold hover:bg-[#71bb15] hover:text-white hover:p-2 rounded-lg px-0.5 transition-all duration-200'>ABOUT</li>
            <hr className='border-none outline-none h-0.5 bg-indigo-700 w-3/5 m-auto hidden ' />
          </NavLink>  
      </ul>

      <div className='flex items-center gap-5'> 
        {
          token   ?

          <div className='flex gap-2 items-start px-5 '>
            <div className='flex items-center gap-2 cursor-pointer group relative'>
              <img className='w-10 rounded-full' src={assets.initial } alt="" />
              <img className='w-2.5' src={assets.dropdown_icon} alt="" />
              <div className='absolute top-0 right-0 pt-22 text-base font-medium text-gray-600 z-20 hidden group-hover:block transition-all duration-300'>
                <div className='min-w-48 bg-gray-100 rounded flex flex-col gap-4 p-4   hover:font-bold transition-all duration-200'>
                  <div className='display flex items-center gap-2 hover:bg-gray-200 rounded-lg px-2 py-2 cursor-pointer'>
                        <p className='uppercase w-10 h-10  rounded-full bg-[#71bb15] text-white font-bold px-2 py-2'>{username[0]}</p>
                        <p className='   hover:font-bold px-2 py-2 cursor-pointer'>{username}</p>
                  </div>
                  
                  <div className='flex items-center gap-2 hover:bg-gray-200 rounded-lg px-2 py-2 cursor-pointer'>
                    <img className='w-8' src={assets.logout}alt="" />
                    <p onClick={logout} className='  hover:font-bold px-2 py-2 cursor-pointer'>Logout</p>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
           
          :
            <button onClick={() => navigate('/login')} className='bg-[#71bb15] text-white px-5 py-3 rounded-lg hover:bg-[#71bb12] hover:cursor-pointer hover:font-bold hover:py-4  transition-all duration-200'>Join Us</button>
        }
        <img onClick={() => setShowMenu(true)} className='w-6 md:hidden cursor-pointer' src={assets.menu_icon} alt="" />
        {/* menu  */}
        <div className={`${showMenu ? 'fixed w-full h-full' :' w-0 h-0'} md:hidden right-0 top-0 z-20 overflow-hidden bg-white `}>
          <div className='flex items-center justify-between px-5 py-6 border-b border-gray-300 shadow-lg rounded-b-xl'>
            <div className='flex items-center cursor-pointer'>
              <img className=' w-10 inline-block' src={assets.logo} alt="" />
              <div>
                <p className='inline-block pt-6 logo text-lg text-[#339eff]'>egtah</p>
              </div>
            </div>
            <p className='border border-gray-300 px-8 py-4 font-bold text-[#71bb15] selam'>Selamun Aleykum</p>
            <img className='w-7 cursor-pointer' onClick={() => setShowMenu(false)} src={assets.cross_icon} alt="" />
          </div>
          <ul className='flex flex-col w-full  items-start gap-2 mt-5 px-5 text-lg font-medium'>
            <NavLink className='w-full border-b border-b-[#339eff] text-start' onClick={() => setShowMenu(false)} to= {'/'}> <p  className='px-4 border-t py-2 text-[#71bb15] font-bold rounded-lg inline-block hover:bg-[#71bb15] rounded-lg hover:text-white hover:font-bold '> Home</p></NavLink>
            {/* <NavLink className='w-full text-start border-b border-b-[#339eff]'  onClick={() => setShowMenu(false)} to= {'/memories'}><p className='px-4 border-t py-2 text-[#71bb15] font-bold rounded-lg inline-block hover:bg-[#71bb15] rounded-lg hover:text-white hover:font-bold '>Memories</p></NavLink> */}
            <NavLink className='w-full text-start border-b border-b-[#339eff]'  onClick={() => setShowMenu(false)} to= {'/contact'}><p className='px-4 py-2 border-t text-[#71bb15] font-bold rounded-lg inline-block hover:bg-[#71bb15] rounded-lg hover:text-white hover:font-bold '>Contact</p></NavLink>
            <NavLink className='w-full text-start border-b border-b-[#339eff]'  onClick={() => setShowMenu(false)} to={'/about'}><p className='px-4 py-2 rounded-lg text-[#71bb15] border-t font-bold inline-block hover:bg-[#71bb15] hover:text-white hover:font-bold rounded-lg ' >About</p></NavLink>
            { token ? <div onClick={logout} className='flex items-center gap-2 hover:bg-gray-200 rounded-lg px-2 py-2 cursor-pointer'>
                    <img className='w-8' src={assets.logout}alt="" />
            <p  className='  hover:font-bold px-2 py-2 cursor-pointer'>Logout</p>
            </div> : null}
          </ul>
        </div>
      </div>
    

      </div>
      
      
    </div>
  )
}

export default Navbar
