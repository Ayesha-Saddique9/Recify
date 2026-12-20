import React, { useState } from 'react'
import chick from '../assets/chick.jpg';
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import {useForm} from 'react-hook-form';
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios'
import { GiCook } from "react-icons/gi";
import { useNavigate } from 'react-router-dom';

const userSchema = z.object({
 email:z.string().min(1,'Email is required!').email(),
 password:z.string().min(1,'Password is required!').min(8,'Password must be atleast 8 characters long').max(12,'Maximum length should be in between 8 and 12')
})
function Login() {

    const [error,setError] = useState();
    const navigate = useNavigate();


    const {register,reset,handleSubmit,formState:{errors}} = useForm({
      resolver:zodResolver(userSchema)
    });
  
    function handleForm(data,token){
     console.log(data);
     axios.post('http://https://recify-backend-ivory.vercel.app/api/auth/login',data)
     .then((res)=>{
      const token = res.data.token;
      const user = JSON.stringify(res.data.user);
      localStorage.setItem('token',token);
      console.log('Token Saved',token);
      localStorage.setItem('user',user);
      console.log('User Saved:' ,user);
      alert('User logedIn successfully!');
      reset();
      navigate('/home')
     })
    .catch((err)=>{
      console.error(err);
      if(err.response?.status === 401){
        setError('Invalid email or password')
      }
      else{
        setError("Something went wrong. Please try again")
      }
    })
    }
  return (
    <div className='min-h-screen bg-[#FAF3E7] flex justify-center items-center'>
    <div className='bg-[#FFFDF8] w-full max-w-md md:max-w-lg lg:max-w-6xl mx-4 lg:mx-0 lg:pt-0 pt-4 flex rounded-2xl shadow-xl overflow-hidden p-0 justify-center'>
         <div className='lg:max-w-[35vw] flex flex-col items-center justify-center lg:px-12 px-4 md:px-10 lg:ml-6'>
          <div className='flex flex-col justify-center items-center'>
          <GiCook className='text-[#6B1E3C] text-5xl'/>
        <h1 className='text-[#6B1E3C] font-bold text-4xl text-center'>Recify</h1> 
          </div>
        <div className='mt-4 flex justify-center items-center flex-col gap-2'>
         <h1 className='text-[#201010] font-semibold text-2xl lg:text-3xl'>Welcome Back</h1>
         <p className='text-gray-500 text-sm lg:text-base text-center'>Login to discover and share your favorite recipes.</p>
         <form className='flex flex-col pt-6 w-full max-w-sm md:max-w-md' onSubmit={handleSubmit(handleForm)}>
         <label className='font-semibold mt-2 pl-1 text-sm lg:text-base'>Email</label>
         <input type="email" name="" id="" placeholder='Enter your Email' className='w-full py-5 px-2 outline-none rounded-full bg-[#F8F0E0] border border-gray-200 h-6 mt-1 placeholder:text-sm' {...register('email')}/>
         {errors.email && <p className='text-red-600 text-sm mt-1'>{errors.email.message}</p>}
         <label className='font-semibold mt-2 pl-1 text-sm lg:text-base'>Password</label>
         <input type="password" name="" id="" placeholder='Enter your Password' className='w-full py-5 px-2 outline-none rounded-full  h-6 bg-[#F8F0E0] border border-gray-200 mt-1 placeholder:text-sm' {...register('password')}/>
         {errors.password && <p className='text-red-600 text-sm mt-1'>{errors.password.message}</p>}

         {error && <p className='text-red-600 mt-2'>{error}</p>}
         <div className='flex justify-center items-center mt-3'><button type='submit' className='lg:min-w-[20vw] w-[80vw] py-5 px-2 outline-none rounded-full h-6 bg-[#6B1E3C] hover:bg-[#54152F] flex justify-center items-center gap-2 font-bold mt-1 text-white text-center cursor-pointer text-sm lg:text-base'>Log In <FaArrowRightLong className='text-white font-bold'/></button></div>
         </form>
          <p className='text-gray-500 lg:text-base mt-1 text-sm pb-2'>Don't have an account?<Link to='/' className='text-[#6B1E3C] font-semibold cursor-pointer'> Create One</Link></p>
        </div>
      </div>
    <div className='max-w-[45vw] max-h-[90vh] pl-12 hidden lg:block'>
      <img src={chick} alt="" className='object-fill max-w-[45vw] min-h-[90vh] rounded-r-2xl'/>
    </div>
        </div>
    </div>
  )
}

export default Login
