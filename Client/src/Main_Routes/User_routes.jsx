import React from "react";
import { Route, Routes } from "react-router-dom";
import U_profile from "../User/Pages/User_profile";
import U_orders from "../User/Pages/User_orders";
import U_wishlist from "../User/Pages/User_whishList";
import Cart from "../User/Pages/Cart";
import ShoeDisplay from "../User/Pages/ShoeDisplay";

const User_Routes = () =>{
    return(
        <div>
            <Routes>
                <Route path="profile" element={ <U_profile/> } />
                <Route path="orders/:Booking_ID" element={ <U_orders/> } />
                <Route path="wishlist" element={ <U_wishlist/> } />
                <Route path="cart" element={ <Cart/> } />
                
            </Routes>
        </div>
    )
}

export default User_Routes