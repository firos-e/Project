import React from 'react';
import { Route, Routes } from 'react-router-dom';
import AdminHomePage from '../Admin/Main/AdminHomePage';
import Guest_home from '../Guest/Pages/Guest_home';
import Login from '../Guest/Pages/Login';
import Register from '../Guest/Pages/Register';
import Seller_login from '../Seller/Selller_login';
import Selller_reg from '../Seller/Selller_reg';
import UserHome from '../User/UserHome';
import Seller_home from '../Seller/Seller_home';
import Account_home from '../User/Account/Account_home';
import Cart from '../User/Pages/Cart';
import ShoeDisplay from '../User/Pages/ShoeDisplay';
import PaymentGateway from '../User/Payment/Payment';
import U_orders from '../User/Pages/User_orders';
import Complaint from '../User/Pages/Com&Feedback/Complaint/Complaint';

const Main_Routes = () => {
  return (
    <div>
        <Routes>
            <Route path = "admin/*" element={<AdminHomePage/>}> </Route>
            <Route path = "/*" element = {<Guest_home/>}></Route>
            <Route path = "/Login" element={< Login />} />
            <Route path= "/Register" element= { <Register/> } />
            <Route path= "/seller_login" element={ <Seller_login /> } />
            <Route path= '/seller_reg' element= {<Selller_reg /> } />
            <Route path= '/user_home' element={<UserHome/>} />
            <Route path= '/seller_home/*' element={< Seller_home /> } />
            <Route path= '/user_account/*' element={ <Account_home/>} />
            <Route path= '/user_cart' element={ <Cart/> } />
            <Route path = "/product_home/:id"  element={ <ShoeDisplay /> } />
            <Route path='/payment/:Booking_ID' element={<PaymentGateway/> }/>
            <Route path='/orders' element={ <U_orders/> }/>
            <Route path='/complaint' element={ <Complaint/> } />
        </Routes>
    </div>
  )
}

export default Main_Routes 