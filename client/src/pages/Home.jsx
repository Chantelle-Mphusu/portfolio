import React from 'react'
import Navbar from '../Components/Navbar';
import bitmoji from "../images/bitmoji.jpg"

const Home = () => {
  return (
    <>
      <Navbar />

      <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-0">

        {/* Left Section */}
        <div className="bg-gradient-to-br from-blue-400 via-blue-700 to-purple-900">
          <div className="flex flex-col items-center justify-center text-white p-6 md:p-10 min-h-screen">
            <h1 className="text-3xl md:text-5xl font-bold text-center">
              Hey There! I am Chantelle Mphusu
            </h1>
            <p className='text-xs sm:text-lg md:text-2xl text-center mt-2 md:mt-4'>
              A Full-Stack Developer and all round tech professional
            </p>
            <p className='text-xs sm:text-lg md:text-2xl text-center mt-2 md:mt-4 font-light'>
              I am passionate about streamlining and optimizing business operations through the use 
              of efficient, easy to use, scalable and savvy applications that I build of course.
            </p>

            <button className='mt-4 md:mt-5 w-full md:w-auto rounded bg-black px-4 py-2 font-bold hover:bg-yellow-400 hover:text-black'>
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="bg-slate-100">
          <div className="flex flex-col items-center justify-center p-6 md:p-10 min-h-screen">
            <img src={bitmoji} alt="bitmoji" className='mt-5 w-48 md:w-64 lg:w-80 object-contain rounded' />
            <button className='mt-16 md:mt-15 w-full md:w-auto rounded bg-black text-white px-4 py-2 font-bold hover:bg-yellow-400 hover:text-black'>
              See my work
            </button>
          </div>
        </div>

      </div>
    </>
  )
}

export default Home