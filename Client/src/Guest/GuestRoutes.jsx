import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Guest_home from './Pages/Guest_home'
import Login from './Pages/Login'
import Register from './Pages/Register'



const GuestRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Guest_home/>} ></Route>
            <Route path='/Login' element={<Login />} />
            <Route path='/Register' element={ <Register/> } />
        </Routes>
    </div>
  )
}

export default GuestRoutes