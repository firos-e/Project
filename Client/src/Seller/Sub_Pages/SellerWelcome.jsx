import React from "react";
import styles from './Seller_sub.module.css';
import axios from 'axios';
import { useState } from "react";
import { useEffect } from 'react';
 
const Seller_welcome = () =>{
    const [seller,setSeller] = useState([]);


    const fetchSeller = async () =>{
    try{
        const SellerId = sessionStorage.getItem("Sid");

        if (!SellerId){
            console.error("No Seller ID Found");
            return;
        }

        const res = await axios.get(`http://localhost:5000/seller_home/${SellerId}`)
        console.log("Fetched Seller:", res.data);
        setSeller(res.data); 
    }
    catch (err){
        console.error("fetching error in frontend",err);
        
    }
}

    useEffect(()=>{
        fetchSeller();
    },[])
    
    return(
        <div>
            <div className={styles.body}>
                <div className={styles.head_name}>Welcome {seller ? seller.CompanyName: "Loading..." } </div>
            </div>
        </div>
    )
}

export default Seller_welcome