import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import React from 'react'
import Footer from "./Footer";
import { Navigate } from "react-router-dom";

function Layout() {
  return (
    <div>
      <Navbar/>
      <Outlet/>
         <Footer/>
    </div>
  )
}

export default Layout
