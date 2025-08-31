import React from 'react'
import {assets} from '../assets/assets'


const Contact = () => {
  return (
    <div>
          <div className='text-center  text-2xl mt-20 text-[#71bb15]'>
            <p>CONTACT <span className='text-[#339eff] font-medium'>THE DEVELOPER</span></p>
          </div>
        <div className="my-20 p-10 flex flex-col justify-center text-start md:flex-row gap-10 mb-20">
            <div className='flex flex-col items-center gap-2'>
                 <img src={assets.aa} alt="w-40" className="w-80" />
                < img src={assets.bb} alt="w-40" className="w-80" />
            </div>
        
          <div className="flex flex-col justify-center items-start gap-6">
            <p className="font-semibold text-lg text-[#71bb15]">Informations</p>
            <p className='text-gray-500'>Name: ALSADIR EBRAHIM ADEM<br />Age: 20 <br/> Student: at ASTU</p>
            <p className='text-gray-500'>Tel:  <br/> +251918180038<br/>+251955556050<br/>+251901858932 <br /> <span className='mt-6'> Email: kreamsr@gmail.com</span></p>
            <p className=" font-bold text-[#71bb15]">Big Projects Completed 
                <ul className='list-disc list-inside font-light text-[#339eff] p-6'>
                    <li className='hover:underline'><a href="https://imak-frontend-e-commerce.vercel.app/">IMAK E-commerce App</a></li>
                    <li className='hover:underline'><a href="https://imak-frontend.vercel.app/">IMAK Tutorial App</a></li>
                </ul>
            </p>
            <p className='text-gray-500'>Learn more about Imak and come join with its lovely community</p>
            <button className="border border-[#339eff] text-[#339eff] rounded px-8 py-4 text-sm hover:bg-[#71bb15] font-bold  hover:text-white hover:border-none transition-all duration-500">Explore More</button>
          </div>
        </div>
       
    </div>
  )
}

export default Contact