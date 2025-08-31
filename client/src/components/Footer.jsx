import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
    <div className='p-5' >
      
        <div className='flex flex-col  sm:grid grid-cols-[3fr_1fr_1fr] my-2 mt-20 gap-12  text-gray-600'>

          <div className='flex flex-col text-start items-start'>
              <div className='flex items-center cursor-pointer '>
                  <img className=' w-10 py-2 inline-block' src={assets.logo} alt="" />
                  <div>
                    <p className='inline-block pt-6 logo text-lg text-start text-[#339eff]'>egtah</p>
                  </div>
              </div>
            <p className="w-full md:w-2/3 text-gray-500">This is a place where first round students of Merkez Bilal Ibnu Rebah meet and share their insight and share their lovely memories which are at the time of COVID! </p>
          </div>

          <div>
            <p className="text-xl text-[#339eff] py-6 font-bold font-lg text-start">BEGTAH JEMA'A</p>
            <ul className="flex flex-col gap-2 text-gray-400 items-start">
              <li><Link to="/" className='hover:underline hover:text-[#71bb15]'>Home</Link></li>
              <li><Link className='hover:underline hover:text-[#71bb15]' to="/about ">About</Link></li>
              <li><Link to="/contact" className='hover:underline hover:text-[#71bb15]'>Contact</Link></li>
            </ul>     
          </div>
          <div>
            <p className="text-xl py-6 font-bold font-lg text-start text-[#339eff]">SUPPORT THE MERKEZ</p>
            <ul className="flex flex-col gap-2 text-gray-400 items-start ">
              <li>CBE:   1000590592173</li>
              <li>BOA:   199596969</li>
              <li>HIJRA: 1003619190001</li>
              <li>begtah@bilal.com</li>
            </ul>     
          </div>
        </div>
       <div>
          <hr  className=' border-none h-0.5 bg-gray-300'/>
          <p className="text-sm text-center py-5">Copyright @2025 begtahjema.com-All Rights Are Reserved</p>
        </div>
    </div>
    
  )
}

export default Footer
