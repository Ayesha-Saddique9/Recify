import React, { useEffect, useState } from 'react'
import nod from '../assets/nod.png';
import axios from 'axios';
import { FaArrowRightLong } from "react-icons/fa6";
import { BiCategory } from "react-icons/bi";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { MdLunchDining } from "react-icons/md";
import { LuUtensils } from "react-icons/lu";
import { GiCakeSlice } from "react-icons/gi";
import { LuSandwich } from "react-icons/lu";
import { RiDrinks2Line } from "react-icons/ri";
import { LuSprout } from "react-icons/lu";
import { MdOutlineLocalFireDepartment } from "react-icons/md";
import { LuChefHat } from "react-icons/lu";
import { IoIosPeople } from "react-icons/io";
import { TbLeaf } from "react-icons/tb";
import { FaRegHeart } from "react-icons/fa6";
import veg1 from '../assets/veg1.png'
import { Link,  useNavigate } from 'react-router-dom';


function Home() {
  const [recipes, setRecipes] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://https://recify-backend-ivory.vercel.app/api/recipes/getAll-recipes', {
      headers: {
        Authorization: token
      }
    })
      .then((res) => {
        console.log(res.data)
        setRecipes(res.data.recepies)
      })
      .catch((err) => {
        console.error(err);
      })
  }, [])

  const filterRecipes = recipes.slice(0,4);

  const navigate = useNavigate();
  function handleCategory(name){
    navigate(`/all-recipes?category=${name}`);
  }
  return (
    <div className='bg-[#FCF8F6]'>

      {/* Hero Banner */}
      <div className='bg-[#FAF3E7] lg:min-h-screen lg:flex lg:items-center grid grid-cols-1 '>
        <div className='lg:max-w-[50vw] w-full lg:px-20 px-8 md:px-16 pt-8 lg:pt-0 flex flex-col items-center lg:items-start gap-1 lg:pb-30 pb-10'>
          <p className='text-[#6B1E3C] font-base text-sm md:text-lg pl-2'> Fresh Recipes + Healthy Living + Better You</p>
          <h1 className='text-[#6B1E3C] lg:font-bold font-semibold lg:text-6xl text-3xl md:text-4xl tracking-wide text-center lg:text-left'>Discover, Cook,<br className='hidden lg:block'></br>Share <br className='hidden md:block lg:hidden'></br> Delicious<br className='hidden lg:block'/> Recipes</h1>
          <p className='text-gray-500 pt-4 lg:text-lg text-sm text-center lg:text-left'>Explore different easy and tasty recipes. Also create your <br className='hidden md:block' />own recipes and enjoy cooking!</p>
          <div className='flex flex-col md:flex-row md:justify-center lg:items-start lg:justify-start gap-4 pt-6 w-full'>
            <Link to='/all-recipes' className='w-full sm:w-auto'><button className='w-full text-white bg-[#6B1E3C] py-3 px-6 rounded-full font-bold cursor-pointer hover:bg-[#54152F] transition-all'>Explore Recipes</button></Link>
            <Link to='/create-recipe' className='w-full sm:w-auto'><button className='w-full bg-white text-[#6B1E3C] rounded-full py-3 px-6 font-semibold border border-[#6B1E3C] cursor-pointer hover:bg-[#6B1E3C] hover:text-white transition-all'>Share a Recipe</button></Link>
          </div>
        </div>
        <div className='lg:max-w-[50vw] w-full lg:ml-20 pb-10 flex justify-center px-6 lg:px-0'>
          <img src={nod} alt="" className='lg:max-w-full w-full max-w-sm md:max-w-lg  h-auto object-contain' />
        </div>
      </div>

      {/* Home Cards */}
      <div>
        <div className='flex items-center justify-items-start gap-2 lg:px-20 px-6 md:px-10 mt-6'><BiCategory className='text-[#6B1E3C] text-xl lg:text-3xl font-medium' /><h1 className='text-[#6B1E3C] lg:text-3xl text-xl font-semibold'>Browse by Category</h1></div>
        <p className='text-gray-500 text-sm lg:px-30 px-6 md:px-10 lg:mt-2 mt-1'>Find recipes for every mood and occasion.</p>
        <div className='mt-6 lg:px-20 md:px-10 px-6 grid lg:grid-cols-7 grid-cols-2 md:grid-cols-4 gap-4'>
          <button className='flex flex-col w-full h-30 gap-2 justify-center items-center bg-white shadow hover:scale-105 rounded-lg hover:shadow-lg hover:transition-all' onClick={()=>handleCategory('Breakfast')}><div className='bg-[#F8DFD4] w-14 h-14 rounded-full flex justify-center items-center'><MdOutlineFreeBreakfast className='text-[#6B1E3C] text-3xl' /></div><p className='text-[#6B1E3C] font-medium text-sm'>Breakfast</p></button>
          <button className='flex flex-col w-full h-30 gap-2 justify-center items-center bg-white shadow hover:scale-105 rounded-lg hover:shadow-lg hover:transition-all' onClick={()=>handleCategory('Lunch')}><div className='bg-[#F8DFD4] w-14 h-14 rounded-full flex justify-center items-center'><MdLunchDining className='text-[#6B1E3C] text-3xl' /></div><p className='text-[#6B1E3C] font-medium text-sm'>Lunch</p></button>
          <button className='flex flex-col w-full h-30 gap-2 justify-center items-center bg-white shadow hover:scale-105 rounded-lg hover:shadow-lg hover:transition-all' onClick={()=>handleCategory('Dinner')}><div className='bg-[#F8DFD4] w-14 h-14 rounded-full flex justify-center items-center'><LuUtensils className='text-[#6B1E3C] text-3xl' /></div><p className='text-[#6B1E3C] font-medium text-sm'>Dinner</p></button>
          <button className='flex flex-col w-full h-30 gap-2 justify-center items-center bg-white shadow hover:scale-105 rounded-lg hover:shadow-lg hover:transition-all' onClick={()=>handleCategory('Dessert')}><div className='bg-[#F8DFD4] w-14 h-14 rounded-full flex justify-center items-center'><GiCakeSlice className='text-[#6B1E3C] text-3xl' /></div><p className='text-[#6B1E3C] font-medium text-sm'>Dessert</p></button>
          <button className='flex flex-col w-full h-30 gap-2 justify-center items-center bg-white shadow hover:scale-105 rounded-lg hover:shadow-lg hover:transition-all' onClick={()=>handleCategory('Snacks')}><div className='bg-[#F8DFD4] w-14 h-14 rounded-full flex justify-center items-center'><LuSandwich className='text-[#6B1E3C] text-3xl' /></div><p className='text-[#6B1E3C] font-medium text-sm'>Snacks</p></button>
          <button className='flex flex-col w-full h-30 gap-2 justify-center items-center bg-white shadow hover:scale-105 rounded-lg hover:shadow-lg hover:transition-all' onClick={()=>handleCategory('Drink')}><div className='bg-[#F8DFD4] w-14 h-14 rounded-full flex justify-center items-center'><RiDrinks2Line className='text-[#6B1E3C] text-3xl' /></div><p className='text-[#6B1E3C] font-medium text-sm'>Drinks</p></button>
            <button className='flex flex-col w-full h-30 gap-2 justify-center items-center bg-white shadow hover:scale-105 rounded-lg hover:shadow-lg hover:transition-all' onClick={()=>handleCategory('Vegetarian')}><div className='bg-[#F8DFD4] w-14 h-14 rounded-full flex justify-center items-center'><LuSprout className='text-[#6B1E3C] text-3xl' /></div><p className='text-[#6B1E3C] font-medium text-sm'>Vegetarian</p></button>
        </div>
      </div>

      {/* Featured Recipes */}
      <div>
        <div className='flex justify-items-start items-center mt-20 gap-2 lg:px-20 px-6 md:px-10'>
      <MdOutlineLocalFireDepartment className='text-[#6B1E3C] lg:text-4xl text-3xl'/><h1 className='lg:text-3xl text-xl text-[#6B1E3C] font-semibold'>Popular Recipes</h1></div>
      <p className='text-gray-500 text-sm lg:px-30 px-8 md:px-11 lg:mt-2 mt-1'>Tried,loved and shared by our community.</p>
      </div>
      <div className='grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 gap-4 mt-6 lg:px-20 px-6 md:px-10 pb-16'>
        {filterRecipes.map((recipe,index) => (
          <div key={recipe._id} className={`bg-white w-full rounded-xl shadow-xl overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:border-[#6B1E3C]/20 transition-all duration-200 ${index === 3 ? 'md:hidden lg:block' : ''}`}>
            <div className='overflow-hidden aspect-4/3'>
            <img src={recipe.image} alt="" className='w-full h-full hover:scale-105 transition-transform duration-300 object-cover rounded-t-xl' />
             </div>
             <div className='p-4 flex flex-col gap-2'>
             <p className=' px-3 w-fit bg-[#F8DFD4] text-[#6B1E3C] font-semibold h-6 text-sm flex items-center justify-center rounded-xl'>{recipe.category}</p>
            <h1 className='text-lg lg:text-xl text-black font-semibold truncate'>{recipe.title}</h1>
            <p className='text-gray-500 truncate  text-sm lg:text-base '>{recipe.description}</p>
             <Link to={`/recipe/${recipe._id}`} className='mt-2'><button className='bg-[#6B1E3C] text-white w-full py-2 rounded-full flex justify-center items-center gap-2 cursor-pointer font-semibold hover:bg-[#54152F] hover:transition-colors hover:duration-200'>View Recipe <FaArrowRightLong className='text-white mt-1' /></button></Link>
          </div>
          </div>
        ))}
      </div>


      {/* Why Recify Section */}
      <div className='bg-[#FAF3E7] min-h-[80vh]'>
         <div className='lg:px-20 px-6 md:px-10 flex lg:flex-row flex-col items-center'>
          <div className=' lg:max-w-[30vw] w-full max-w-md pt-18'>
            <h1 className='text-[#6B1E3C] lg:text-4xl md:text-3xl text-2xl font-semibold text-center lg:text-left'>Why Choose Recify?</h1>
            <p className='text-gray-500 lg:text-lg text-sm pt-2 text-center lg:text-left'>More than just recipes - its a community of food lovers. Here's what makes Recify special.</p>
          </div>
            <div className='grid grid-cols-2 md:grid-cols-4 max-w-sm md:max-w-2xl mx-auto justify-items-center lg:pt-14 pt-8 pb-10 w-full lg:max-w-[70vw] lg:gap-12 gap-x-4 gap-y-6 lg:ml-30'>
            <div className='flex flex-col justify-center items-center'><div className='bg-[#F8DFD4] lg:w-14 lg:h-14 w-10 h-10 rounded-full flex justify-center items-center'><LuChefHat className='text-[#6B1E3C] lg:text-3xl text-xl' /></div><p className='text-[#6B1E3C] font-medium lg:text-lg text-sm'>Easy to follow</p><p className='text-sm text-gray-500 lg:block hidden'>Simple steps for<br></br> perfect results.</p></div>
            <div className='flex flex-col justify-center items-center'><div className='bg-[#F8DFD4] lg:w-14 lg:h-14 w-10 h-10 rounded-full flex justify-center items-center'><IoIosPeople className='text-[#6B1E3C] lg:text-3xl text-xl' /></div><p className='text-[#6B1E3C] font-medium lg:text-lg text-sm'>Community</p><p className='text-sm text-gray-500 lg:block hidden'>Share discover and<br></br> et inspired.</p></div>
            <div className='flex flex-col justify-center items-center'><div className='bg-[#F8DFD4] lg:w-14 lg:h-14 w-10 h-10 rounded-full flex justify-center items-center'><TbLeaf  className='text-[#6B1E3C] lg:text-3xl text-xl' /></div><p className='text-[#6B1E3C] font-medium lg:text-lg text-sm'>Healthy Choices</p><p className='text-sm text-gray-500 lg:block hidden'>Nutricious recipes<br></br> for better you.</p></div>
            <div className='flex flex-col justify-center items-center'><div className='bg-[#F8DFD4] lg:w-14 lg:h-14 w-10 h-10 rounded-full flex justify-center items-center'><FaRegHeart className='text-[#6B1E3C] lg:text-3xl text-xl' /></div><p className='text-[#6B1E3C] font-medium lg:text-lg text-sm'>Your own space</p><p className='text-sm text-gray-500 lg:block hidden'>Manage and organise<br></br> your recipes.</p></div>
          </div>
         </div>

         <div className='lg:mx-20 md:px-16 px-4 lg:my-16 h-56 my-8 mx-6 md:mx-10 bg-[#6B1E3C] rounded-xl flex overflow-hidden items-center'>
          <div className='lg:max-w-[70vw] w-full max-w-sm md:max-w-lg mx-auto lg:pl-40'>
         <h1 className='text-white lg:text-3xl text-xl md:text-2xl font-bold italic text-center'>Let's Cook Something Great!</h1>
         <p className='text-white lg:text-lg md:text-base text-sm text-center pt-1'>Join our community and get fresh recipes,cooking tips and more.</p>
         <div className='flex justify-center items-center mt-4'>
         <div className='w-50 h-10 rounded-full cursor-pointer flex justify-center items-center bg-white gap-3 '><Link to='/all-recipes'><button className=' text-[#6B1E3C] font-semibold cursor-pointer text-sm lg:text-base'>Explore Recipes</button></Link><FaArrowRightLong className='text-[#6B1E3C] mt-1 text-sm lg:text-base'/></div>
         </div>
         </div>
         <div className='max-w-[30vw] ml-auto self-end lg:block hidden'>
         <img src={veg1} className='w-100 h-[45vh] pt-18' alt="" />
         </div>
         </div>
      </div>
    </div>
  )
}

export default Home
