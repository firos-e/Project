import React, { useContext, useRef, useState } from 'react'
import Styles from './SideBar.module.css'
import { FaMapMarkedAlt, FaMapMarkerAlt, FaPlaneDeparture, FaRegNewspaper, FaTruck } from 'react-icons/fa'
import { MdCategory, MdMapsHomeWork, MdMenuBook } from 'react-icons/md';
import { TbBrandDatabricks, TbCategoryPlus } from 'react-icons/tb';
import { IoMdMenu } from 'react-icons/io';
import { Link } from 'react-router-dom';
import { SiBrandfolder } from "react-icons/si";


const Sidebar = () => {

  

  const MenuClick = () =>{
    setMenu((prev) => !prev);
  }
  
  return (
    <div>
      
        <div className={`${Styles.main_container} ${Styles.autoshow}`}>

           

          <div style={{display:"flex",justifyContent:"space-between"}}>
            <h1 className={Styles.heading}>Admin</h1>
            <button  onClick={MenuClick} className={Styles.menu_button}><IoMdMenu size={40} color='white' /></button>
          </div>

          <div style={{paddingTop:"100px",paddingLeft:"50px"}}>
            <img src="\logo.png" style={{width:"140px",height:"120px",borderRadius:"100px",boxShadow:"4px 4px 10px black"}}/>
            <p style={{fontSize:"30px",fontWeight:"bold",marginLeft:"20px",marginTop:"20px",color:"white",fontFamily:"serif"}}>Mr. Dom</p>
          </div>

          <div className={Styles.pages_wrapper}>
            <div>
              <Link to="/admin/" className={Styles.link}><MdMapsHomeWork /> &nbsp; &nbsp;Dashboard</Link>
           </div>

           <div>
            <Link to='/admin/district' className={Styles.link}> <FaMapMarkedAlt />  &nbsp;&nbsp;District</Link>
           </div>

            <div>
            <Link to="/admin/place" className={Styles.link}><FaMapMarkerAlt  />  &nbsp;&nbsp;Place</Link>
             </div>

            <div>
            <Link to="/admin/brand" className={Styles.link}><SiBrandfolder   />  &nbsp;&nbsp;New Brand</Link>
            </div>

           <div>
            <Link to="/admin/category" className={Styles.link}><MdCategory   />  &nbsp;&nbsp;Category</Link>
           </div>

           <div>
            <Link to="/admin/place" className={Styles.link}><FaTruck   />  &nbsp;&nbsp;New Seller</Link>
           </div>

           <div>
            <Link to="/admin/complaint" className={Styles.link}><FaRegNewspaper  />  &nbsp;&nbsp;Complaintes</Link>
           </div>
          </div>

        </div>
    </div>
  )
}

export default Sidebar