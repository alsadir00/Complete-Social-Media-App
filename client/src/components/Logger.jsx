import React, { use, useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import {toast} from 'react-toastify'


const Logger = ({isstud}) => {

  const [showPasswordIcon, setShowPasswordIcon] = useState(true)
  const [email, setEmail] = useState('')
  const [info, setInfo] = useState({})
  const [name, setName] = useState('')
  const [password, setPassword]= useState('')
  const burl = import.meta.env.VITE_BACKEND_URL;
  const [change, setChange] = useState(false)
  const [apassword, setApassword] = useState('')
  const [ipassword, setIpassword] = useState('')
  const [iemail, setIemail] = useState('')
  const [isAdminVerified, setIsAdminVerified] = useState(false);
  


  const getData = async () => {

    try {

      
      const { data } = await axios.get(`${burl}/logger/get`);

      if (data.data.length > 0) {
        setInfo(data.data[0]);
        console.log(data.data[0]);
         // Store only the first logger
      } else {
        setInfo(null); // If no data exists, reset info
      }

     
      
    } catch (error) {
      console.log(error);
      toast.error('Something went wrong' , error.message)
    }
    
   
  }
  const submitHandler = (e) => {
    e.preventDefault();
    if (!info) {
      toast.error("No logger data found. Please try again later.");
      return;
    }
  
    if (email === info.email && password === info.password) {
      localStorage.setItem('isVerified', 'true');  // Store verification
      isstud(true);
    } else {
      toast.error("Invalid email or password. Please try again.");
    }
  };
  

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    
    if (apassword === import.meta.env.VITE_A_PASSWORD) {
      setIsAdminVerified(true); // Unlock the form
      toast.success("Admin password verified successfully!");
      setApassword('')
    } else {
      setIsAdminVerified(false); // Lock the form
      toast.error("You are not allowed to change the entry password! It's not your authority.");
    }
  };

  const isubmit = async () => {
    try {

      const data = {
        email: iemail,
        password: ipassword
      }

      const response = await axios.post(`${burl}/logger/set`,data)
      if (response.data.success) {
        console.log(response.data.message);
        toast.success('You have updated the Verificarion password and email Successfully!')
        setChange(false)
      }
      else{
        toast.error(response.data.message)
      }
      
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  useEffect(() => {
    getData();
  },[])
  return (

    <div>

      <div className='mt-5 verify'>
        <p className='text-xl'>Let's Verify you are the first Round Student(Begtah Jema)!</p>
      </div>
      <form className=' min-h-[80vw] flex flex-col items-center mt-20'>
      <div className='flex flex-col items-start shadow-lg py-10 px-10 border border-gray-200 rounded-lg'>
      
      
      
      
       <select onChange={(e) => setName(e.target.value)} value={name} className='outline-none mt-2 mb-2' name="" id="">
        <option value="" className='text-[#339eff]'>Select Your Name</option>
        <option value="mesud">Mesud</option>
        <option value="abdulkerim">Abdulkerim</option>
        <option value="fewzan">Fewzan K</option>
        <option value="Alsadir">Alsadir</option>
        <option value="shems">Shemsedin</option>
        <option value="mubarek">Mubarek</option>
        <option value="nuru">Nuru</option>
        <option value="bilal">Bilal</option>
        <option value="osam">Osama</option>
        <option value="abdulfetah">Abdulfetah</option>
        <option value="abdulhakim">Abdulhakim</option>
        <option value="tofik">Tofik</option>
        <option value="muhameda">Muhammed A</option>
        <option value="muhamedh">Muhammed H</option>
        <option value="hamza">Hamza</option>
        <option value="abdurehim">Abdurehim</option>
        <option value="abdurehman">Abdurehman</option>
        <option value="nejmu">Nejmu</option>
        <option value="sadam">Sadam</option>
        <option value="sudeis">Sudeis</option>
        <option value="fewzan">Fewzan S</option>
        <option value="aba">Aba</option>
        <option value="abdu">Abdu</option>
        <option value="abdusemed">Abdusomed B</option>
       </select>
      
      <div className='flex flex-col mb-2 w-full '>
        <label className='text-[#339eff] font-bold mb-1 text-start' >Email</label>
        < input onChange={(e) => setEmail(e.target.value)} className='w-full border  border-[#71bb15]  rounded-sm outline-none h-10 px-2' type="email" placeholder='Email' value={email}/>
      </div>
      <div className='flex flex-col mb-2 w-full'>
        <label className='text-[#339eff] font-bold mb-1 text-start' >Password</label>
        <div className='w-full flex items-center justify-between border  border-[#71bb15]  rounded-sm outline-none h-10 px-2'>
          < input onChange={(e) => setPassword(e.target.value)} className='w-full outline-none ' type={`${showPasswordIcon ? 'text' : 'password'}`} placeholder='Password' value={password}/>
          {showPasswordIcon ? <img className='w-8 cursor-pointer' onClick={() => setShowPasswordIcon(false)} src={assets.hide} alt="" /> : <img className='w-8 cursor-pointer' onClick={() => setShowPasswordIcon(true)} src={assets.show} alt="" /> }
        </div>
        
        <button onClick={submitHandler} className='w-full mt-5 border  border-[#71bb15] text-[#339eff] h-10 font-bold rounded-lg hover:bg-[#71bb15] hover:text-white transition-all duration-300 cursor-pointer'>Submit</button>
      </div> 
      {
        change

         ? <div className='flex flex-col items-start mt-4'>
            <div className=''>
                <img onClick={() => setChange(false)} className='mt-4 w-8 px-1 hover:translate-y-1 transitio-all duration-300 cursor-pointer' src={assets.dropdown_icon} alt="" />
                <div className='flex flex-col mt-3 w-full items-start mb-2 flex flex-col items-start shadow-lg py-10 px-10 border border-[#71bb15] rounded-lg'>
                  <label className='font-semibold mb-1' htmlFor="main">Admin password</label>
                  <div className='flex justify-between items-center w-full gap-1'>
                     <input className='border border-[#71bb15] outline-none w-full px-5 rounded-lg py-2' onChange={(e) => setApassword(e.target.value)} value={apassword} type="password" id='main' placeholder='Enter Admin Password'/>
                     <button className=' border border-[#339eff] text-[#71bb15] font-bold cursor-pointer hover:bg-[#71bb15] hover:text-white transition-all duration-300 rounded-lg p-2' onClick={handleAdminSubmit}>Ok</button>
                  </div>
                 
                  
                </div>
                

            </div> 

            {
              isAdminVerified &&
              ( <div className='flex flex-col items-start mt-4 border border-[#71bb15] rounded-lg py-10 px-10 gap-2 w-full'>
                    <div className='flex flex-col items-start mb-2 w-full'>
                      <label className='font-semibold mb-1' htmlFor="iemail">Email</label>
                      <input required className='border border-[#71bb15] outline-none w-full px-5 rounded-lg py-2' onChange={(e) => setIemail(e.target.value)} value={iemail} type="text" id='iemail' placeholder='Email'/>   
                    </div>

                    <div className='flex flex-col items-start mb-2 w-full'>
                      <label className='font-semibold mb-1' htmlFor="ipass">Password</label>
                      <input required className='border border-[#71bb15] outline-none w-full px-5 rounded-lg py-2' onChange={(e) => setIpassword(e.target.value)} value={ipassword} type="text" id='ipass' placeholder='Password'/>   
                    </div>
                    <button className=' border border-[#339eff] text-[#71bb15] font-bold cursor-pointer hover:bg-[#71bb15] hover:text-white transition-all duration-300 rounded-lg p-2' onClick={isubmit}>Submit</button>

                </div> )

            }
         </div>
         : <img onClick={() => setChange(true)} className='mt-4 hover:translate-x-2 transition-all duration-400 px-1 w-8 cursor-pointer' src={assets.arrow_icon} alt="" />
      }
       
      </div>
     
    </form>
   
    </div>
  )
}

export default Logger
