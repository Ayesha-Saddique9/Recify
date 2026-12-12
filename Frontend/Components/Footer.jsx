import React from 'react'
import { GiCook } from "react-icons/gi";
import { Link } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";


function Footer() {
  return (
    <div>
            {/* Footer */}
            <div className='bg-[#6B1E3C] min-h-[4vh] md:min-h-[20vh]'>
              <div className='flex flex-col md:flex-row justify-between items-start max-w-sm lg:max-w-7xl md:max-w-4xl'>
              <div className='pt-4'>
              <div className='lg:px-24 px-6 md:px-16 flex justify-items-start items-center'>
                <GiCook className='text-white lg:text-5xl text-4xl pb-2'/>
                <h1 className='text-white lg:text-3xl md:text-2xl text-xl font-semibold'>Recify</h1>
              </div>
              <p className='text-white lg:px-26 px-8 md:px-17 text-sm'>Cook + Share + Be Inspired</p>
              </div>
              <div className='flex md:flex-col justify-items-start pt-1 md:pt-6'>
                <h1 className='text-white font-semibold text-sm md:text-base pl-8 md:pl-0'>Quick Links<span className='md:hidden'>:</span></h1>
                <Link className='text-white text-sm px-1 md:px-0' to='/home'>Home<span className='md:hidden'>,</span></Link>
                <Link className='text-white text-sm px-1 md:px-0' to='/all-recipes'>All Recipes<span className='md:hidden'>,</span></Link>
                <Link className='text-white text-sm px-1 md:px-0' to='/my-recipes'>My Recipes</Link>
              </div>
              <div className='flex md:flex-col items-center justify-center px-8 md:px-30 pt-1 md:pt-4'>
                <h1 className='text-white font-semibold text-sm md:text-base'>Follow Us</h1>
                <div className='flex justify-center gap-2 pt-2 px-2'>
                <Link className='text-white text-lg md:text-xl'><FaFacebook /></Link>
                <Link className='text-white text-lg md:text-xl'><FaInstagramSquare /></Link>
               <Link className='text-white text-lg md:text-xl'><FaYoutube /></Link>
               </div>
              </div>
            </div>
            <div className='border-t border-white/30 mx-8 md:mx-20 py-4 mt-4 md:mt-8'>
              <p className='text-sm text-white text-center'>© 2026 Recify. All rights reserved.</p>
            </div>
            </div>
    </div>
  )
}

export default Footer
