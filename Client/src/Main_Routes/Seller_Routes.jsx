import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Seller_login from '../Seller/Selller_login';
import Selller_reg from '../Seller/Selller_reg';
import Seller_welcome from '../Seller/Sub_Pages/SellerWelcome';
import Seller_inventory from '../Seller/Sub_Pages/SellerInventory';
import Seller_orders from '../Seller/Sub_Pages/SellerOrders';
import Seller_growth from '../Seller/Sub_Pages/SellerGrowth';
import Seller_complaints from '../Seller/Sub_Pages/SellerComplaints';
import Seller_reviews from '../Seller/Sub_Pages/SellerReviews';
import SellerADDProdut from '../Seller/Sub_Pages/SellerADDProdut';


const Seller_Routes = () => {
  return (
    <div>
        <Routes>
            {/* <Route path='/seller_login' element={<Seller_login/>} />
            <Route path = '/seller_reg'  element= { <Selller_reg/>} /> */}
            <Route path= "/"  element={ <Seller_welcome /> } />
            <Route path = "sellerInventory" element={ <Seller_inventory />} />
            <Route path=  "sellerorders" element={ <Seller_orders />} />
            <Route path = "sellergrowth" element = { <Seller_growth/> } />
            <Route path = "sellercomplaints" element={ <Seller_complaints/> } />
            <Route path = "sellerreviews" element={ <Seller_reviews  /> } />
            <Route path = "sellerAddProduct" element= { <SellerADDProdut/> }/>
        </Routes>
    </div>
  )
}

export default Seller_Routes