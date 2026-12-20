import React, { useEffect, useState } from 'react'
import all from '../assets/all.png'
import { FaPlus } from "react-icons/fa6";
import axios from 'axios';
import { FaArrowRightLong } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { Link, useSearchParams } from 'react-router-dom';

function AllRecipes() {
  const [recipes, setRecipes] = useState([]);
   const [isLoading,setisLoading] = useState(false);
   const [error,setError] = useState(null);
  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks', 'Drink', 'Vegetarian'];
   const [searchParams,setsearchParams] = useSearchParams();
  const keyword = searchParams.get('search') || '';
  const categoryName = searchParams.get('category');
  console.log(categoryName);
  console.log(keyword);
    const [selected,setSelected] = useState(categoryName || 'All');
  const [search,setSearch] = useState(keyword);
  const token = localStorage.getItem('token');
  function getRecipes() {
    setisLoading(true);
    axios.get('http://https://recify-backend-ivory.vercel.app/api/recipes/getAll-recipes', {
      headers: {
        Authorization: token
      }
    })
      .then((res) => {
        console.log(res.data);
        setRecipes(res.data.recepies);
        setisLoading(false)
      })
      .catch((err) => {
        console.error(err);
        setError("Recipes not found!")
      })
  }
  useEffect(() => {
    getRecipes();
  }, []);

  useEffect(()=>{
    setSearch(keyword)
  },[keyword]);
  
  useEffect(() => {
  setSelected(categoryName || 'All');
}, [categoryName]);
   
  const filteredRecipes = recipes.filter((recipe)=>{
    const categoryfilter = selected === 'All' || recipe.category === selected;
    const searchFilter = recipe.title.toLowerCase().includes(search.trim().toLowerCase());
    return categoryfilter && searchFilter;
  })
   if(isLoading){
    return (
      <div className='bg-[#FCF8F6] min-h-screen'>
       <p className='text-center text-xl pt-6 font-bold text-[#6B1E3C] '>Loading...</p>
      </div>
    )
  }
   if(error || !recipes){
    return (
      <div className='bg-[#FCF8F6] min-h-screen'>
       <p className='text-center text-xl pt-6 font-bold text-red-600'>{error}</p>
      </div>
    )
  }
  return (
    <div className='bg-[#FCF8F6]'>
      {/* Main banner */}
      <div className='my-4 lg:h-56 py-6 mx-6 lg:mx-0 lg:rounded-none rounded-xl bg-[#6B1E3C] flex flex-col md:flex-row overflow-hidden items-center'>
        <div className='md:max-w-[50vw] max-w-sm lg:px-20 px-8 flex flex-col md:items-start md:pt-0 items-center'>
          <h1 className='text-white lg:text-4xl text-3xl font-bold'>All Recipes</h1>
          <p className='text-white lg:text-lg text-sm text-center pt-3'>Discover tasty recipes shared by our community.</p>
          <div className='flex justify-start items-center mt-4'>
            <div className='w-40 h-10 rounded-full cursor-pointer flex justify-center items-center bg-white gap-1'><Link to='/create-recipe' className='flex justify-center items-center gap-1'><FaPlus className='text-[#6B1E3C] font-semibold text-sm' /><button className=' text-[#6B1E3C] font-semibold cursor-pointer text-sm lg:text-base'>Share a Recipe</button></Link></div>
          </div>
        </div>
        <div className='max-w-[50vw] ml-auto self-end hidden md:block'>
          <img src={all} className='lg:w-[34vw] lg:h-[30vh] md:w-[24vw] md:h-[22vh]' alt="" />
        </div>
      </div>

      <div className='lg:px-20 px-6 md:px-10'>
        <div className='flex items-center justify-items-start gap-2 md:w-80 h-10 w-full max-w-sm px-4 bg-white shadow rounded-full border border-[#6B1E3C]'>
          <IoSearch className='text-[#6B1E3C] pt-1 text-2xl' /><input type="text" name="" id="" placeholder='Search your recipes...' className='placeholder:text-sm placeholder:text-gray-500 outline-none' onChange={(e)=> setSearch(e.target.value)}/>
        </div>
      </div>

      <div className='flex justify-start items-center gap-2 px-6 md:px-10 lg:px-20 pt-6 overflow-x-auto'>
        {categories.map((cat)=>(
          <div key={cat}>
          <button className={`rounded-full px-6 py-2 font-semibold ${selected === cat ? 'bg-[#6B1E3C] text-white border border-[#6B1E3C] text-sm lg:text-base':'border border-gray-300 text-[#6B1E3C] bg-white lg:text-base text-sm cursor-pointer'}`} onClick={()=> {setSelected(cat);setsearchParams({})}}>{cat}</button>
          </div>
        ))}
      </div>
      {/* Recipe cards */}
       {filteredRecipes.length === 0 && <p className='text-xl mt-20  text-red-600 font-semibold text-center'>No Recipes Found!</p>}
      <div className='grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 gap-6 md:gap-8 mt-6 px-6 md:px-10 lg:px-20 lg:pb-16 pb-10'>
        {filteredRecipes.map((recipe) => (
          <div key={recipe._id} className='bg-white group lg:w-76 w-full max-w-sm md:w-68 h-full rounded-xl shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:border-[#6B1E3C]/20 transition-all duration-200'>
             <div className='overflow-hidden aspect-4/3'>
            <img src={recipe.image} alt="" className=' w-full hover:scale-105 duration-300 transition-transform h-full object-cover rounded-t-xl' />
             </div>
            <p className='px-6 mt-4 bg-[#F8DFD4] text-[#6B1E3C] font-semibold max-w-16 h-6 text-sm flex items-center justify-center ml-4 rounded-xl'>{recipe.category}</p>
            <h1 className='text-xl px-6 mt-2 text-black font-semibold truncate'>{recipe.title}</h1>
            <p className='text-gray-500 truncate px-6'>{recipe.description}</p>
            <div className='mx-4'>
            <Link to={`/recipe/${recipe._id}`}><button className='bg-[#6B1E3C] hover:bg-[#54152F] hover:transition-colors hover:duration-200 text-white w-full py-2 mt-4 rounded-full flex justify-center items-center gap-2 cursor-pointer font-semibold mb-2'>View Recipe <FaArrowRightLong className='text-white mt-1' /></button></Link>
          </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllRecipes
