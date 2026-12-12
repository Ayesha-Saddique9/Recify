import React, { useState ,useEffect } from 'react'
import { GiCook } from "react-icons/gi";
import { CiSearch } from "react-icons/ci";
import { FaCircleUser } from "react-icons/fa6";
import { Link, useNavigate ,useLocation} from 'react-router-dom';
import { FiPlus } from "react-icons/fi";
import { LuLogOut } from "react-icons/lu";
import { FiMenu } from "react-icons/fi";
import { RiHome2Line } from "react-icons/ri"
import { BiCategory } from "react-icons/bi";
import { FaRegBookmark } from "react-icons/fa";
import { MdClose } from "react-icons/md";

function Navbar() {
  const [search,setSearch] = useState('');
  const [isOpen,setisOpen] = useState(false);
  const [ismenuOpen,setismenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
   const [user,setUser] = useState(null);
    useEffect(()=>{
      const savedUser = localStorage.getItem('user');
      setUser(savedUser?JSON.parse(savedUser): null)
    },[location.pathname])
  function handleSearch(){
   navigate(`/all-recipes?search=${search}`)
  }
   useEffect(() => {
      if(location.pathname !== '/all-recipes'){
        setSearch('')
      }
    }, [location.pathname])
  function toggleProfile(){
    setisOpen(!isOpen);
  }

    function toggleMenu(){
    setismenuOpen(!ismenuOpen);
  }

     useEffect(() => {
      if(location.pathname !== '/'){
      setismenuOpen(false)
      }
    }, [location.pathname])

  function logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    setisOpen(false)
  }
  const token = localStorage.getItem('token');
  return (
    <div className='bg-[#FCF8F6]'>
            <nav className='bg-[#FFFDF8] h-16 shadow relative z-50'>
              <div className='flex pt-3 justify-between lg:px-10 px-4 md:px-8 items-center'>
                <div className='flex lg:gap-1 items-center justify-center'>
                <GiCook className='text-[#6B1E3C] lg:text-5xl text-4xl pb-2'/>
                <Link to='/home'><h1 className='text-[#6B1E3C] lg:text-3xl text-2xl font-bold'>Recify</h1></Link>
                </div>
                <div className='hidden md:block'>
                <div className='outline-none list-none flex gap-14'>
                  <Link to='/home' className='text-[#6B1E3C] underline-offset-8 decoration-2 hover:underline hover:font-semibold'>Home</Link>
                  <Link className='text-[#6B1E3C] underline-offset-8 decoration-2 hover:underline hover:font-semibold' to='/all-recipes'>All Recipes</Link>
                  <Link className='text-[#6B1E3C] underline-offset-8 decoration-2 hover:underline hover:font-semibold' to='/my-recipes'>My Recipes</Link>
                </div>
                </div>
                <div className='hidden lg:block'>
                <div className='flex justify-start items-center w-70 px-4 gap-2 h-10 bg-[#FAF3E7] rounded-full border border-[#E8DAD3]'>
                    <CiSearch className='text-[#6B1E3C] font-bold pt-1 cursor-pointer text-2xl' onClick={handleSearch}/><input type="text" name="" id="" placeholder='Search your recipes...' className='placeholder:text-sm placeholder:text-gray-500 outline-none' value={search} onChange={(e)=> setSearch(e.target.value)}/>
                </div>
                </div>

                <div className='flex justify-center items-center gap-2'>
                {token?<div className='relative hidden md:block'>
                <div className='bg-[#F8DFD4] lg:w-11 lg:h-11 h-9 w-9 rounded-full flex justify-center items-center'>
                 <FaCircleUser className='text-[#6B1E3C] lg:text-3xl text-2xl cursor-pointer' onClick={toggleProfile}/>
                </div>
                   
                   {isOpen && <div className='lg:w-60 w-40 h-38 lg:h-44 bg-white rounded-lg shadow flex justify-center items-start lg:px-6 px-4 flex-col absolute right-0 top-14'>
                   <h1 className='text-black font-bold'>Hello {user?.name}</h1>
                   <p className='text-gray-500 text-sm'>{user?.email}</p>
                   <br />
                   <div className='flex justify-center items-center lg:gap-4 gap-2 lg:text-base text-sm'><FiPlus className='text-[#6B1E3C] lg:text-xl text-base font-bold'/><Link to='/create-recipe' className='text-gray-500' onClick={()=> setisOpen(false)}>Add Recipe</Link></div>
                   <br />
                   <div className='flex justify-center items-center lg:gap-4 gap-2 lg:text-base text-sm'><LuLogOut className='text-[#6B1E3C] lg:text-xl text-base font-bold'/><Link to='/login' className='text-[#6B1E3C] font-semibold' onClick={logout}>Logout</Link></div>
                  </div>}
                  </div>: <div>
                    <Link to='/login' className='bg-[#6B1E3C] rounded-full text-white font-semibold px-6 text-sm py-2 hover:bg-[#54152F]'>Login</Link>
                    </div>}


                    {!ismenuOpen ? <FiMenu className='text-[#6B1E3C] text-2xl cursor-pointer md:hidden' onClick={toggleMenu}/>: <MdClose className='text-[#6B1E3C] text-2xl cursor-pointer md:hidden' onClick={toggleMenu}/>}
                    {ismenuOpen && <div className='mt-3 w-full h-80 bg-white rounded-xl shadow flex flex-col justify-start items-start px-8 absolute right-0 top-14 gap-2 transition-all'>
                   <h1 className='text-black font-bold pt-4'>Hello {user?.name}</h1>
                   <p className='text-gray-500 text-sm'>{user?.email}</p>
                   <hr className='w-full border-t border-[#EADDD3] my-2'/>

                  <div className='flex justify-start items-center gap-2 pb-2'><RiHome2Line className='text-lg text-[#6B1E3C]'/><Link to='/home' className='text-[#3A2A30] text-sm hover:text-[#6B1E3C] hover:font-semibold transition-colors'>Home</Link></div>
                   <div className='flex justify-center items-center gap-2 pb-2'><BiCategory className='text-lg text-[#6B1E3C]'/><Link className='text-[#3A2A30] text-sm hover:text-[#6B1E3C] hover:font-semibold transition-colors' to='/all-recipes'>All Recipes</Link></div>
                   <div className='flex justify-center items-center gap-3 pl-0.5 pb-2'><FaRegBookmark className='text-sm text-[#6B1E3C]'/><Link className='text-[#3A2A30] text-sm hover:text-[#6B1E3C] hover:font-semibold transition-colors' to='/my-recipes'>My Recipes</Link></div>
                    <hr className='w-full border-t border-[#EADDD3] my-2'/>
                     <div className='flex justify-center items-center lg:gap-4 gap-2 lg:text-base text-sm pb-2'><FiPlus className='text-[#6B1E3C] lg:text-xl text-base font-bold'/><Link to='/create-recipe' className='text-[#3A2A30] hover:text-[#6B1E3C] hover:font-semibold transition-colors' onClick={()=> setisOpen(false)}>Add Recipe</Link></div>
                   <div className='flex justify-center items-center lg:gap-4 gap-2 ml-1 lg:text-base text-sm'><LuLogOut className='text-[#6B1E3C] lg:text-xl text-base font-bold'/><Link to='/login' className='text-[#6B1E3C] font-semibold' onClick={logout}>Logout</Link></div>
                 
                  </div>}
              </div>
              </div>
            </nav>
    </div>
  )
}

export default Navbar
