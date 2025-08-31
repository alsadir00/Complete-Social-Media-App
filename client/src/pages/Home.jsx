import React, { useState, useEffect } from 'react';
import Logger from '../components/Logger';
import Posts from '../components/Posts';
import Form from '../components/Form';

const Home = ({token, setToken,username}) => {
  const [isstud, setIsstude] = useState(() => {
    return localStorage.getItem('isVerified') === 'true';  // Retrieve stored status
  });
  const [currentPost, setCurrentPost] = useState(null); // State to manage current post for editing

  useEffect(() => {
    localStorage.setItem('isVerified', isstud); // Store verification status
  }, [isstud]);

  return (
    <div>
      <div className='p-4'>
        <h1 className='flex text-xl text-[#71bb15] border border-[#71bb15] h-20 items-center justify-center greeting'>
          Welcome My Dear Brothers<span className='greetings text-[#339eff]'>!  Begtah</span>
        </h1>
      </div>

      {isstud ? (
        <div>
          <h1 className='text-[30px] tittle text-[#339eff] font-bold p-3'>Our Memories As Begta Students</h1>
        <div className='flex flex-col-reverse md:grid grid-cols-2 gap-4 grid-cols-[3fr_1.25fr] my-5 mx-4'>
          
          <Posts username={username} token={token} setToken={setToken} currentPost={currentPost} setCurrentPost= {setCurrentPost}  />
          <Form username={username} token={token} setToken={setToken} currentPost={currentPost} setCurrentPost={setCurrentPost}/>
        </div>
        </div>
        
      ) : (
        <div>
          <Logger isstud={setIsstude} />
        </div>
      )}
    </div>
  );
};

export default Home;

