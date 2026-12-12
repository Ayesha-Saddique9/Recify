import React from 'react'
import SignUp from './Pages/SignUp'
import './App.css'
import Login from './Pages/Login'
import {Routes,Route} from 'react-router-dom';
import Home from './Pages/Home';
import NewRecipe from './Pages/NewRecipe';
import Navbar from '../Components/Navbar';
import Layout from '../Components/Layout';
import MyRecipes from './Pages/MyRecipes';
import Footer from '../Components/Footer';
import AllRecipes from './Pages/AllRecipes';
import RecipeDetail from './Pages/RecipeDetail';
import EditRecipe from './Pages/EditRecipe';
import PagenotFound from './Pages/404Page';
import ProtectedRoute from '../Components/ProtectedRoute';

function App() {
  return (
    <div>
      <Routes>
      <Route path='/' element={<SignUp/>}/>
      <Route path='/login' element={<Login/>}/>

        <Route element={<Layout/>}>
        <Route element={<ProtectedRoute/>}>
      <Route path='/home' element={<Home/>}/>
      <Route path='/create-recipe' element={<NewRecipe/>}/>
      <Route path='/my-recipes' element={<MyRecipes/>}/>
      <Route path='/all-recipes' element={<AllRecipes/>}/>
      <Route path='/recipe/:id' element={<RecipeDetail/>}/>
      <Route path='/edit/:id' element={<EditRecipe/>}/>
      </Route>
       <Route path='*' element={<PagenotFound/>} />
      </Route>
      </Routes>
    </div>
  )
}

export default App
