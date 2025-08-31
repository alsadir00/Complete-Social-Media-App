import React from 'react'
import {assets} from '../assets/assets'


const About = () => {
  return (
    <div className='p-5'>
      <div  >
          <div className='text-center text-2xl pt-10 text-[#71bb15]'>
            <p>ABOUT <span className='text-[#339eff] font-medium'>US</span></p>
          </div>
        </div>
        <div className="my-10 flex flex-col md:flex-row gap-12 ">
          <img src={assets.about_image} alt="" className=" bg-[#339eff] w-120 h-80" />
          <div className="flex flex-col justify-center gap-6 text-gray-600 text-sm md:w-2/4">
            <p>This is The Group of Begtah that are a students once up on a time  in between of COVID. We are gathered to memorize Quran along side with education from evening to morning(at night).</p>
            <p> However, Covid is emerged and we got the chance to be in one garden having our meal inside that garder and hence no one is allowed to go out of the garden at anytime. </p>
            <b className='text-[#71bb15]'>Our Intention</b>
            <p>Our intention was to memorize Quran and I think we have made it! Alhamdulillah! after that, now , we want to remember and drow to our lovely memories and this website is intended to that purpose.</p>
          </div>
        </div>


        <div className="text-xl py-4">
          <div className='text-center text-2xl pt-10 text-[#71bb15]'>
              <p>What Makes Us <span className='text-[#339eff] font-medium'>DIFFERENT</span></p>
          </div>
          
        </div>
        <div className="mb-20 flex flex-col md:flex-row text-sm gap-5 ">
          <div className="border text-[#339eff] border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5 hover:shadow-lg hover:bg-[#71bb15] hover:text-white hover:rounded-lg transition-all duration-500">
                <b className=''>Outstanding Ustazs:</b>
                <p className='text-gray-800'>There were three lovely Ustazs that made our time unforgotable! May Allah  Grant Them Jannah <br/> U.Tewfik/ U.Abdulaziz / U.Tofik</p>
          </div>
          <div className="border text-[#339eff] px-10 border-gray-300 md:px-16 py-8 sm:py-20 flex flex-col gap-5 hover:shadow-lg hover:bg-[#71bb15] hover:text-white hover:rounded-lg transition-all duration-500">
                <b>Unexpected Moment: </b>
                <p className='text-gray-800'>No one was expecting that we will gather like that. That was full of joy and moments</p>
          </div>
          <div className="border text-[#339eff] border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5 hover:shadow-lg hover:bg-[#71bb15] hover:text-white hover:rounded-lg transition-all duration-500 ">
                <b> First Round:</b>
                <p className='text-gray-800 '>We were the first round students, meaning we act as the founder of the Merkez</p>
          </div>
        </div>
       
    </div>
  )
}

export default About

