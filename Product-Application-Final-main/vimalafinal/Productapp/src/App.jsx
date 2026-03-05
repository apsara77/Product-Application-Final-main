import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Add from './components/Add'
import View from './components/View'
import { Route, Routes, useLocation } from 'react-router-dom'
import Login from './components/Login'
import Signup from './components/Signup'
import UserNavbar from './components/UserNavbar'
import Userdashboard from './components/Userdashboard'
import Admindashboard from './components/Admindashboard'
import Profile from './components/Profile'
import Cart from './components/Cart'
import Adminnav from './components/Adminnav'

function App() {
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem('user'))
  
  // Hide main navbar on dashboard routes or when user is logged in
  let NavbarToRender = null
  if (!user) {
    NavbarToRender = <Navbar />
  } else if (user.userType === 'admin') {
    NavbarToRender = <Adminnav />
  } else if (user.userType === 'user') {
    NavbarToRender = <UserNavbar />
  }
  return (
    <>
       {NavbarToRender}
      <Routes>
        <Route path='/add' element={<Add/>}/>
        <Route path='/' element={<View/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/user' element={<Userdashboard />} />
        <Route path='/admin' element={<Admindashboard />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/cart' element={<Cart/>}></Route>
      </Routes>
    </>
  )
}

export default App

