import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '../Pages/Dashboard'
import Brand from '../Pages/Brand'
import Category from '../Pages/Category'
import District from '../Pages/District'
import Place from '../Pages/Place'
import Admin_complaint from '../Pages/Admn_com'

const AdminRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Dashboard/> } />
            <Route path='brand' element = { <Brand/> } />
            <Route path='category' element = { <Category /> } />
            <Route path='district' element = { <District />} />
            <Route path='place'  element = { <Place />} />
            <Route path='complaint' element = { <Admin_complaint/> }/>
        </Routes>
    </div>
  )
}

export default AdminRoutes