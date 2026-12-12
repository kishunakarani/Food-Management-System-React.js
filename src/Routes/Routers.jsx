import React from 'react'
import { Router, Routes, Route, Navigate } from 'react-router-dom'
import Home from '../Page/Home'
import  AllFood   from "../Page/AllFood"
import FoodDetails from '../Page/FoodDetails'
import Cart from '../Page/Cart'
import Chaeckout from '../Page/Chaeckout'
import Contact from '../Page/Contact'
import Login from '../Page/Login'
import Register from '../Page/Register'

function Routers() {
  return (
            <Routes>
                <Route path="/" element={<Navigate to="/home"></Navigate>}></Route>
                <Route path="/home" element={<Home></Home>}></Route>
                <Route path="/allfood" element={<AllFood></AllFood>}></Route>
                <Route path="/allfood/:id" element={<FoodDetails></FoodDetails>}></Route>
                 {/* <Route path="/Home" element={<AllFood></AllFood>}></Route> */}
                <Route path="/cart" element={<Cart></Cart>}></Route>
                <Route path="/chaeckout" element={<Chaeckout></Chaeckout>}></Route>
                <Route path="/contact" element={<Contact></Contact>}></Route>
                <Route path="/login" element={<Login></Login>}></Route>
                <Route path="/register" element={<Register></Register>}></Route>

            </Routes>
  
  )
}

export default Routers;