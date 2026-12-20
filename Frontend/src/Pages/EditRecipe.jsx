import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom'

function EditRecipe() {
  const {register,reset,handleSubmit} = useForm();
  const {id} = useParams();
  const navigate = useNavigate();
  console.log(id);
  const token = localStorage.getItem('token');
  function getRecipeData(){
    axios.get(`http://https://recify-backend-ivory.vercel.app/api/recipes/get-recipe/${id}`,{
      headers:{
        Authorization:token
      }
    })
    .then((res)=>{
      console.log(res.data);
      reset({
        title: res.data.recepie.title,
        category:res.data.recepie.category,
        description:res.data.recepie.description,
        ingredients:res.data.recepie.ingredients,
        steps:res.data.recepie.steps
      })
    })
    .catch((err)=>{
      console.error(err);
    })
  }

  useEffect(()=>{
    getRecipeData();
  },[id]);

  function updateData(data){
    axios.patch(`http://https://recify-backend-ivory.vercel.app/api/recipes/update-recipe/${id}`,data,{
      headers:{
        Authorization:token
      }
    }
    )
    .then((res)=>{
      console.log(res.data);
      reset('');
      navigate('/my-recipes')
    })
    .catch((err)=>{
      console.error(err)
    })
  }

  return (
    <div className='min-h-screen bg-[#FAF3E7] flex justify-center items-center'>
      <div className='bg-white mx-6 w-full lg:max-w-xl md:max-w-md max-w-sm pb-2 h-full rounded-lg shadow'>
        <h1 className='text-xl mt-4 px-8 font-semibold text-[rgb(107,30,60)]'>Edit Recipe</h1>
        <form className='flex flex-col lg:px-8 px-4  mt-6' onSubmit={handleSubmit(updateData)}>
          <label className='text-sm font-semibold'>Title:</label>
          <input type="text"  id="" className='py-2 mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none' {...register('title')}/>
          <label className='text-sm font-semibold mt-2'>Category</label>
          <select  id=""  className='py-2 mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none cursor-pointer' {...register('category')}>
            <option value="" disabled>Select Category</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Dessert">Dessert</option>
            <option value="Snacks">Snacks</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Drink">Drink</option>
            <option value="Vegetarian">Vegetarian</option>
          </select>
          <label className='text-sm font-semibold mt-2'>Description:</label>
          <textarea  id="" className='py-2 mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none' {...register('description')}/>
          <label className='text-sm font-semibold mt-2'>Ingredients:</label>
          <textarea  id="" className='py-2 mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none' {...register('ingredients')}/>
           <label className='text-sm font-semibold mt-2'>Steps:</label>
          <textarea  id="" className='py-2 mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none' {...register('steps')}/>
           <div className='flex justify-end gap-2 mt-4 pb-1'><button className='py-2 text-sm rounded-full px-8 bg-gray-200 border border-gray-400 cursor-pointer' type='button'>Cancel</button>
       <button className='py-2 px-4 text-sm rounded-full bg-[#6B1E3C] text-white font-semibold cursor-pointer' type='submit'>Save Changes</button></div> 
        </form>
      </div>
    </div>
  )
}

export default EditRecipe
