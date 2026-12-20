import React, { useEffect, useState } from 'react'
import dish from '../assets/d.png'
import { FaPlus } from "react-icons/fa6";
import axios from 'axios';
import { FaArrowRightLong } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { FiEdit3 } from "react-icons/fi";
import { RiDeleteBin5Line } from "react-icons/ri";

function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snacks', 'Drink', 'Vegetarian'];
  const [selected, setSelected] = useState('All');
  const [search, setSearch] = useState('');
  const token = localStorage.getItem('token');
  function getRecipes() {
    axios.get('http://https://recify-backend-ivory.vercel.app/api/recipes/get-recipes', {
      headers: {
        Authorization: token
      }
    })
      .then((res) => {
        console.log(res.data);
        setRecipes(res.data.recepies)
      })
      .catch((err) => {
        console.error(err);
      })
  }
  useEffect(() => {
    getRecipes();
  }, [])

  function deleteRecipe(id) {
    axios.delete(`http://https://recify-backend-ivory.vercel.app/api/recipes/delete-recipe/${id}`, {
      headers: {
        Authorization: token
      }
    })
      .then(() => {
        let filteredRecipes = recipes.filter((recipe) => recipe._id !== id);
        setRecipes(filteredRecipes);
      })
      .catch((err) => {
        console.error(err);
      })

  }

  const filteredRecipes = recipes.filter((recipe) => {
    const categoryFilter = selected === 'All' || recipe.category === selected;
    const searchFilter = recipe.title.toLowerCase().includes(search.trim().toLowerCase());
    return categoryFilter && searchFilter;
  })
  return (
    <div className='bg-[#FCF8F6]'>
      {/* Main banner */}
      <div className='my-4 lg:h-56 py-6 mx-6 lg:mx-0 lg:rounded-none rounded-xl bg-[#6B1E3C] flex overflow-hidden items-center justify-center'>
        <div className='md:max-w-[50vw] max-w-sm lg:px-20 px-8 flex flex-col md:items-start md:pt-0 items-center'>
          <h1 className='text-white lg:text-4xl text-3xl font-bold'>My Recipes</h1>
          <p className='text-white lg:text-lg text-sm text-center pt-3'>Manage your delicious recipes here.</p>
          <div className='flex justify-start items-center mt-4'>
            <div className='w-40 h-10 rounded-full cursor-pointer flex justify-center items-center bg-white gap-1'><Link to='/create-recipe' className='flex justify-center items-center gap-1'><FaPlus className='text-[#6B1E3C] font-semibold text-sm' /><button className=' text-[#6B1E3C] font-semibold cursor-pointer text-sm lg:text-base'>Create Recipe</button></Link></div>
          </div>
        </div>
        <div className='max-w-[50vw] ml-auto self-end  hidden md:block'>
          <img src={dish} className='lg:w-100 lg:h-full md:w-[24vw] md:h-[22vh]' alt="" />
        </div>
      </div>

      <div className='lg:px-20 px-6 md:px-10'>
        <div className='flex items-center justify-items-start  gap-2 md:w-80 h-10 w-full max-w-sm px-4 bg-white shadow rounded-full border border-[#6B1E3C]'>
          <IoSearch className='text-[#6B1E3C] pt-1 text-2xl' /><input type="text" name="" id="" placeholder='Search your recipes...' className='placeholder:text-sm placeholder:text-gray-500 outline-none' value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className='flex justify-start items-center gap-2 px-6 md:px-10 lg:px-20 pt-6 overflow-x-auto'>
        {categories.map((cat) => (
          <div key={cat}>
            <button className={`rounded-full px-6 py-2 font-semibold ${selected === cat ? 'bg-[#6B1E3C] text-white border border-[#6B1E3C]  lg:text-base text-sm' : 'border border-gray-300 text-[#6B1E3C] bg-white  lg:text-base text-sm cursor-pointer'}`} onClick={() => setSelected(cat)}>{cat}</button>
          </div>
        ))}
      </div>
      {/* Recipe cards */}
      {filteredRecipes.length === 0 && <p className='text-xl mt-20  text-red-600 font-semibold text-center'>No Recipes Found!</p>}
      <div className='grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 gap-6 md:gap-8 mt-6 px-6 md:px-10 lg:px-20 lg:pb-16 pb-10'>
        {filteredRecipes.map((recipe) => (
          <div key={recipe._id} className='bg-white group lg:w-76 w-full max-w-sm md:w-68 h-full rounded-xl shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:border-[#6B1E3C]/20 transition-all duration-200'>
            <div className='lg:w-76 max-w-sm lg:h-54 relative overflow-hidden'>
              <div className='overflow-hidden aspect-4/3'>
                <img src={recipe.image} alt="" className=' w-full hover:scale-105 duration-300 transition-transform h-full object-cover rounded-t-xl' />
              </div>
              <div className='flex z-50 gap-2 absolute top-3 right-3'>
                <Link to={`/edit/${recipe._id}`}><button className='bg-white shadow cursor-pointer hover:bg-[#F8DFD4] transition-colors w-12 h-12 text-lg rounded-full flex justify-center items-center'><FiEdit3 className='text-[#6B1E3C]' /></button></Link>
                <button className='bg-white w-12 h-12 text-lg rounded-full flex justify-center items-center hover:bg-red-50 shadow cursor-pointer transition-colors' onClick={() => deleteRecipe(recipe._id)}><RiDeleteBin5Line className='text-red-600' /></button>
              </div>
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

export default MyRecipes
