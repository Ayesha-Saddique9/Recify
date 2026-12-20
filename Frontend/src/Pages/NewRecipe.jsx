import React from 'react'
import axios from 'axios';
import {useForm} from 'react-hook-form';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { IoSparklesOutline } from "react-icons/io5";
import { useState } from 'react';

 const recipeSchema = z.object({
  Title:z.string().min(1,"Title is required!"),
  Image:z.any().refine((files)=> files?.length === 1, 'Image is required!'),
  Category:z.string().min(1,"Category is required!"),
  Description:z.string().min(1,"Description is required!"),
  Ingredients:z.string().min(1,"Ingredeints is required!"),
  Steps:z.string().min(1,"Steps is required!")
 })

function NewRecipe() {
  const {register,reset,handleSubmit,setValue,getValues,formState:{errors}} = useForm({
   resolver:zodResolver(recipeSchema)
  });
  const [isLoading,setisLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  function createRecipe(data){
   const formData = new FormData();
   formData.append('title',data.Title);
     formData.append('image', data.Image[0]);
  formData.append('category', data.Category);
  formData.append('description', data.Description);
  formData.append('ingredients', data.Ingredients);
  formData.append('steps', data.Steps);

   axios.post('http://https://recify-backend-ivory.vercel.app/api/recipes/create-recipe',formData,{
    headers:{
      Authorization:token
    }
   })
   .then((res)=>{
    console.log(res.data);
    reset('');
    navigate('/all-recipes')
   })
   .catch((err)=>{
    console.error(err);
   })
  }

  async function generateDes(){
      const {Title,Category,Ingredients} = getValues();
    if(!Title || !Category || !Ingredients){
      alert('Add a title and ingredients first!');
      return;
    }
    setisLoading(true)
    try{
    const aiData = {
      title:Title,
      category:Category,
      ingredients:Ingredients};
      console.log(aiData);
    await axios.post('http://https://recify-backend-ivory.vercel.app/api/generate-description',aiData,{
    headers:{
      Authorization:token
    }
   })
   .then((res)=>{
    console.log(res.data.description);
    setValue('Description',res.data.description,{
      shouldValidate:true
    })
   })
   }
   catch(err){
    console.error(err);
   }
   finally{
    setisLoading(false);
   }
  }
  return (
    <div className='bg-[#FFFDF8]'>
      <div className='flex justify-center pb-12 pt-4'>
        <div className='bg-white w-full max-w-sm md:max-w-lg mx-6 h-full pb-2 shadow-xl border border-[#E8DAD3] rounded-2xl mt-6'>
      <h1 className='text-xl mt-4 px-8 font-semibold text-[rgb(107,30,60)]'>Add New Recipe</h1>
      <form action="" className='flex flex-col px-8 mt-4' onSubmit={handleSubmit(createRecipe)}>
        <label className='text-sm font-semibold'>Title:</label>
        <input type="text" name="title" id="" placeholder='e.g garlic pasta' className='py-2 max-w-[82vw] mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none' {...register('Title',{required:true})}/>
        {errors.Title && <p className='text-sm text-red-600'>{errors.Title.message}</p>}
         <label className='text-sm font-semibold mt-2'>Image:</label>
        <input type='file' name="image" accept='image/jpeg,image/jpg,image/png' id="" placeholder='e.g garlic pasta' className='py-2 max-w-[82vw] mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-xs font-extralight file:text-sm file:bg-gray-200 file:font-medium file:px-2 file:py-1 file:rounded-lg file:border-none hover:file:bg-gray-300 file:cursor-pointer outline-none ' {...register('Image',{required:true})}/>
            {errors.Image && <p className='text-sm text-red-600'>{errors.Image.message}</p>}
         <label className='text-sm font-semibold mt-2'>Category:</label>
         <select name="category" id="" className='py-2 max-w-[82vw] mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none cursor-pointer' {...register('Category',{required:true})}>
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
           {errors.Category && <p className='text-sm text-red-600'>{errors.Category.message}</p>}
                 <label className='text-sm font-semibold mt-2'>Ingredients:</label>
        <textarea name="ingredients" id="" placeholder='Add ingredients' className='py-2 max-w-[82vw] mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none' {...register('Ingredients',{required:true})}/>
          {errors.Ingredients && <p className='text-sm text-red-600'>{errors.Ingredients.message}</p>}
         <div className='flex justify-between items-center mt-2 pb-0.5 cursor-pointer'><label className='text-sm font-semibold'>Description:</label><button className='flex justify-center items-center gap-1 md:gap-2 bg-[#F8DFD4] hover:bg-[#F3CDBD] cursor-pointer text-[#6B1E3C] font-semibold rounded-xl md:px-2 px-2 py-0 md:py-0.5' type='button'  disabled={isLoading} onClick={generateDes}><IoSparklesOutline className='text-xs md:text-sm'/><p className='text-xs md:text-sm'>{isLoading?'Generating...':'Generate with AI'}</p></button></div>
        <input type="text" name="description" id="" placeholder='A simple and delicious garlic pasta...' className='py-2 max-w-[82vw] mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none' {...register('Description',{required:true})}/>
            {errors.Description && <p className='text-sm text-red-600'>{errors.Description.message}</p>}
         <label className='text-sm font-semibold mt-2'>Steps:</label>
        <textarea name="steps" id="" placeholder='Add step by step instructions...' className='py-2 max-w-[82vw] mt-1 px-2 rounded-lg border border-gray-300 placeholder:text-sm outline-none' {...register('Steps',{required:true})}/>
         {errors.Steps && <p className='text-sm text-red-600'>{errors.Steps.message}</p>}
      <div className='flex justify-end gap-2 mt-2 pb-1'><button className='py-2 text-sm rounded-full px-8 bg-gray-200 border border-gray-400 cursor-pointer' type='button' onClick={()=>navigate(-1)}>Cancel</button>
       <button className='py-2 px-4 text-sm rounded-full bg-[#6B1E3C] text-white font-semibold cursor-pointer' type='submit'>Save Recipe</button></div> 
      </form>
      </div>
      </div>
    </div>
  )
}

export default NewRecipe
