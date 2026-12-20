import React from 'react'
import food from '../assets/food.jpg';
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import {useForm} from 'react-hook-form';
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { GiCook } from "react-icons/gi";
import { useNavigate } from 'react-router-dom';


const userSchema = z.object({
  name:z.string().min(1,'Name is required!'),
  email:z.string().min(1,'Email is required!').email(),
  password:z.string().min(1,'Password is required!').min(8,'Password must be atleast 8 characters long').max(12,'Maximum length should be in between 8 and 12')
})
function SignUp() {
  const {register,reset,handleSubmit,formState:{errors}} = useForm({
    resolver:zodResolver(userSchema)
  });
  const navigate = useNavigate();
  function handleForm(data){
   console.log(data);
   axios.post('http://https://recify-backend-ivory.vercel.app/api/auth/register',data)
   .then((res)=>{
    console.log(res.data);
    alert('user registered successfully!');
    reset();
    navigate('/login')
   })
   .catch((err)=>{
    console.error(err)
   })
  }
  return (
    <div className='min-h-screen bg-[#FAF3E7] flex justify-center items-center'>
    <div className=' bg-[#FFFDF8] w-full lg:h-[88vh]  mx-4 md:mx-20 lg:mx-0 mt-10 lg:mt-0 max-w-md md:max-w-lg lg:max-w-6xl  lg:mb-6 rounded-2xl shadow-xl overflow-hidden flex justify-center'>
    <div className='lg:w-1/2 hidden lg:block'>
      <img src={food} alt="" className='object-cover w-full h-full rounded-l-2xl'/>
    </div>
     <div className='lg:max-w-[50vw] w-full lg:w-1/2 flex flex-col items-center justify-center px-8 pt-2'>
         <div className='flex flex-col justify-center items-center'>
          <GiCook className='text-[#6B1E3C] text-5xl'/>
           <h1 className='text-[#6B1E3C] font-bold text-4xl text-center'>Recify</h1>
         </div>
        <div className=' mt-4 flex justify-center items-center flex-col gap-2'>
         <h1 className='text-[#201010] font-semibold text-xl lg:text-3xl'>Create your account</h1>
         <p className='text-gray-500 text-sm lg:text-base text-center'>Join home cooks sharing recipes worth repeating.</p>
         <form className='flex flex-col w-full max-w-sm md:max-w-md' onSubmit={handleSubmit(handleForm)}>
         <label className='font-semibold mt-6 pl-1 text-sm lg:text-base'>Full Name</label>
         <input type="text" name="" id="" placeholder='Enter your Name' className='w-full py-5 px-2 outline-none rounded-full  h-6 bg-[#F8F0E0] border border-gray-200 mt-1 placeholder:text-sm' {...register('name')}/>
         {errors.name && <p className='text-red-600 text-sm mt-1'>{errors.name.message}</p>}
         <label className='font-semibold mt-2 pl-1 text-sm lg:text-base'>Email</label>
         <input type="email" name="" id="" placeholder='Enter your Email' className='w-full py-5 px-2 outline-none rounded-full bg-[#F8F0E0] border border-gray-200 h-6 mt-1 placeholder:text-sm'{...register('email')}/>
          {errors.email && <p className='text-red-600 text-sm mt-1'>{errors.email.message}</p>}
         <label className='font-semibold mt-2 pl-1 text-sm lg:text-base'>Password</label>
         <input type="password" name="" id="" placeholder='Enter your Password' className='w-full py-5 px-2 outline-none rounded-full  h-6 bg-[#F8F0E0] border border-gray-200 mt-1 placeholder:text-sm' {...register('password')}/>
          {errors.password && <p className='text-red-600 text-sm mt-1'>{errors.password.message}</p>}
         <div className='flex justify-center items-center mt-4'><button type='submit' className='lg:min-w-[20vw] w-[80vw] px-18  py-5 outline-none rounded-full h-6 bg-[#6B1E3C] hover:bg-[#54152F] flex justify-center items-center gap-2 font-bold mt-1 text-white text-center cursor-pointer text-sm lg:text-base'>Create Account <FaArrowRightLong className='text-white font-bold'/></button></div>
         </form>
        </div>
       <p className='text-gray-500 lg:text-base pb-6 text-sm mt-2'>Already have an account?<Link to='/login' className='text-[#6B1E3C] font-semibold cursor-pointer'> Log In</Link></p>
      </div>
        </div>
    </div>
  )
}

export default SignUp
