import React from 'react'
import { useState,useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { FaArrowRightLong } from "react-icons/fa6";
import { IoMdArrowBack } from "react-icons/io";

function RecipeDetail() {
     const [isLoading,setisLoading] = useState(false);
     const [recipe, setRecipe] = useState([]);
     const [allRecipe, setallRecipes] = useState([]);
     const [error,setError] = useState('');
     const {id} = useParams();
  const token = localStorage.getItem('token');
  function getRecipe() {
    setisLoading(true);
    axios.get(`http://https://recify-backend-ivory.vercel.app/api/recipes/get-recipe/${id}`, {
      headers: {
        Authorization: token
      }
    })
      .then((res) => {
        console.log(res.data);
        setRecipe(res.data.recepie);
        setisLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Recipe not found!')
      })
  }

  // All Recipes Api
  function getAllRecipes(){
    axios.get('http://https://recify-backend-ivory.vercel.app/api/recipes/getAll-recipes', {
      headers: {
        Authorization: token
      }
    })
      .then((res) => {
        console.log(res.data)
        setallRecipes(res.data.recepies)
      })
      .catch((err) => {
        setisLoading(false)
        console.error(err);
      })
  }
 
     useEffect(() => {
    getRecipe();
  }, [id])
    useEffect(() => {
    getAllRecipes()
  }, [])

  const filterRecipes = allRecipe.slice(0,4);
  if(isLoading){
    return (
      <div className='bg-[#FCF8F6] min-h-screen'>
       <p className='text-center text-xl pt-6 font-bold text-[#6B1E3C] '>Loading...</p>
      </div>
    )
  }
   if(error || !recipe){
    return (
      <div className='bg-[#FCF8F6] min-h-screen'>
       <p className='text-center text-xl pt-6 font-bold text-red-600'>{error}</p>
      </div>
    )
  }
  return (
    <div className='bg-[#FCF8F6] min-h-screen '>
      <div className='grid md:grid-cols-2 grid-cols-1 items-center lg:px-20 px-6 md:px-10 gap-12'>
            <div className='w-full pt-10'>
    <div className='w-full overflow-hidden rounded-2xl shadow-lg
      aspect-4/3
      sm:aspect-16/10
      md:aspect-4/3'>
      
      <img 
        src={recipe.image} 
        alt={recipe.title} 
        className='w-full h-full object-cover duration-300 hover:scale-105 transition-transform'
      />
    </div>
  </div>

           <div className='md:max-w-[50vw] w-full max-w-sm'>
            <h1 className='text-amber-900 lg:text-5xl text-3xl pb-4 font-bold'>{recipe.title}</h1>
            <p className='text-gray-500 lg:text-lg text-sm'>{recipe.description}</p>
              <Link to='/all-recipes'><div className='flex gap-4 mt-6 bg-white md:w-50 lg:h-14 w-full max-w-sm py-2 justify-center items-center rounded-full border text-[#6B1E3C] border-[#6B1E3C] hover:bg-[#6B1E3C] hover:text-white transition-colors cursor-pointer'>
            <IoMdArrowBack className=' text-xl hover:text-white mt-1'/>
            <button className=' rounded-full font-semibold text-base'>Back to Recipes</button>
          </div></Link>
           </div>
      </div> 
      {/* Decription + Steps */}
<div className='grid md:grid-cols-2 grid-cols-1 lg:px-20 px-6 md:px-10 pt-14'>
      <div>
        <h1 className='text-[#6B1E3C] lg:text-3xl text-2xl font-bold pb-3'>Ingredients</h1>
        <p className='whitespace-pre-line text-gray-700 leading-8 text-sm lg:text-base'>{recipe.ingredients}</p>
        </div> 
         <div>
          <h1 className='text-[#6B1E3C] lg:text-3xl text-2xl font-bold pb-3'>Instructions</h1>
        <p className=' whitespace-pre-line text-gray-700 leading-8 text-sm lg:text-base'>{recipe.steps}</p>
        </div> 
        </div>

        {/* Related Recipes */}
      <div className='lg:px-20 px-6 md:px-10 pt-14'>
          <h1 className='lg:text-3xl text-2xl text-[#6B1E3C] font-bold'>Related Recipes</h1></div>
            <div className='flex overflow-x-auto md:grid md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 lg:px-20 px-6 md:px-10 pb-16'>
              {filterRecipes.map((recipe,index) => (
                <div key={recipe._id} className={`bg-white min-w-[86%] md:min-w-0 w-full h-full pb-2 rounded-xl shadow-xl overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:border-[#6B1E3C]/20 transition-all duration-200 ${index === 3 ? 'md:hidden lg:block' :''}`}>
                  <img src={recipe.image} alt="" className='w-full hover:scale-105 transition-transform h-54 object-cover rounded-t-xl' />
                   <p className='px-6 mt-4  bg-[#F8DFD4] text-[#6B1E3C] font-semibold max-w-16 h-6 text-sm flex items-center justify-center ml-4 rounded-xl'>{recipe.category}</p>
                  <h1 className='text-xl px-6 mt-2 text-black font-semibold truncate'>{recipe.title}</h1>
                  <p className='text-gray-500 truncate px-6'>{recipe.description}</p>
                  <Link to={`/recipe/${recipe._id}`}><button className='bg-[#6B1E3C] text-white w-full max-w-64 mx-auto py-2 mt-4 rounded-full flex justify-center items-center gap-2 cursor-pointer font-semibold hover:bg-[#54152F] hover:transition-colors hover:duration-200'>View Recipe <FaArrowRightLong className='text-white mt-1' /></button></Link>
                </div>
              ))}
            </div>
    </div>
  )
}

export default RecipeDetail
