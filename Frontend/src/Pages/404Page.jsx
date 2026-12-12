import React from 'react'
import { FaUtensils } from "react-icons/fa6";
import { Link } from 'react-router-dom';
function PagenotFound() {
  return (
    <div className='bg-[#FCF8F6] min-h-screen'>
    <div className='flex flex-col justify-center items-center pt-30 px-6 md:px-0'>
      <h1 className='lg:text-8xl text-6xl text-[#6B1E3C] font-bold flex justify-center items-center'>4<div className='lg:w-16 w-12 h-12 lg:h-16 bg-white border-4 border-[#6B1E3C] flex justify-center items-center rounded-full'><FaUtensils className='bg-white text-[#6B1E3C] lg:text-3xl text-xl'/></div>4</h1>
    <h1 className='text-[#78350F] lg:text-5xl text-3xl md:text-4xl font-bold text-center'>Oops! This recipe is not on the menu</h1>
    <p className='text-gray-500 lg:text-xl pt-4 text-center md:text-lg'>The page you are looking for does not exist.Let us get you back to  something delicious</p>
    <div className='flex flex-col md:flex-row justify-center items-center gap-4 pt-6'><Link to='/home' className='text-white bg-[#6B1E3C] md:px-8 px-30 py-3 rounded-full font-semibold hover:bg-[#54152F]'>Back to Home</Link><Link to='/all-recipes' className='text-[#78350F] md:px-6 px-25 py-3 rounded-full border-2 font-semibold border-[#6B1E3C] hover:bg-[#6B1E3C] hover:text-white'>Browse All Recipes</Link></div>
    </div>
     </div>
  )
}

export default PagenotFound;
