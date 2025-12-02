import React, { useContext, useState } from 'react';
import styles from './Dropdown.module.css';
import { CgProfile } from 'react-icons/cg';
import { FaHeart } from 'react-icons/fa';
import { TbPackages } from 'react-icons/tb';
import { TiShoppingCart } from 'react-icons/ti';
import { LiaPowerOffSolid } from 'react-icons/lia';
import { DropdownContext } from '../DropContext';
import axios from 'axios';
import { useEffect } from 'react';


const Dropdown = () => {
  const {dropShow, setDropShow, handleDropdown } = useContext(DropdownContext); 
  const [username,setUsername] = useState({ });

  const fetchUser = async () =>{
    try{
      const UserID = sessionStorage.getItem("Uid");

      if(!UserID){
        console.error("No user found");
        return;
      }

      const res = await axios.get(`http://localhost:5000/user_home/${UserID}`);
      console.log("Fetched User:", res.data);
      setUsername(res.data)
      
    }
    catch (err){
      console.error("Frontend Error",err);
      
    }
  }

  useEffect(()=>{
    fetchUser();
  },[]);
  

  
  return (
    <div>
        <div className={styles.dropDown}>
            <div className={styles.dropdownHeader} onClick={()=> setDropShow(!dropShow)}> {username.UserName || "Loading..."} ▼</div>
            {
                dropShow && (
                <ul className={styles.dropdownMenu}>
                  <li onClick={() => handleDropdown("profile")}> <CgProfile color="green" /> Profile</li>
                  <li onClick={() => handleDropdown("wishlist")}> <FaHeart color="green" /> WishList</li>
                  <li onClick={() => handleDropdown("orders")}> <TbPackages color="green" /> Orders</li>
                  <li onClick={() => handleDropdown("cart")}> <TiShoppingCart color="green" />Cart</li>
                  <li> <LiaPowerOffSolid color="green" /> Logout</li>
                </ul>
                )
            }                       
        </div>
    </div>
  ) 
}

export default Dropdown