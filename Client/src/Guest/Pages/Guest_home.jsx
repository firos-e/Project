import React, { useState } from 'react'
import styles from './guest.module.css'
import { GiRunningShoe } from 'react-icons/gi'
import { IoMdMenu } from 'react-icons/io'
import { BiSolidColor } from 'react-icons/bi'
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { backdropClasses, FormControl, Input, InputLabel, MenuItem, OutlinedInput, Select } from '@mui/material'



const Guest_home = () => {
  const navigate = useNavigate();
  const [personName, setPersonName] = useState([]);

  const HandleSignUp = () =>{
    navigate("/seller_login");
  }

  // const names = [ 'User', 'Shop']; 

  // const handleChange = (event) => {
  //   const value = event.target.value;
  //   setPersonName(value);
  //   if(value === 'User'){
  //     navigate('/Login');
  //   }
  //   else if(value === 'Shop'){
  //     navigate('/seller_login')
  //   }
  // };

  
  return (
    <div>
      <title>EBLS</title>
      <div className={styles.body}>


        <div className={styles.navbar}>
          <div className={styles.name}> <GiRunningShoe color='white' className={styles.site_logo}/> &nbsp;EBLS</div>

          <div>
            {/* <FormControl sx={{ m: 1, mt: 3,width: 150}} >              
              <Select
                
                displayEmpty
                value={personName}
                onChange={handleChange}
                IconComponent={() => null}
                input={<Input disableUnderline/>}
                renderValue={(selected) =>
                selected.length === 0 ? <em style={{color:"white",fontFamily:"cursive",fontWeight:"bold",fontSize:"20px"}}>Sign Up</em> : selected 
                
                }
                  MenuProps={{
                  PaperProps: {
                  sx: { backgroundColor: 'orange',color:'white',fontFamily:"cursive",fontWeight:"bold",fontSize:"20px",}, },
                  }}
              >
                

          
      
                {names.map((name) => (
                <MenuItem key={name} value={name}>
                 {name}
                </MenuItem>
                 ))}
              </Select>
            </FormControl> */}
            <button className={styles.sign_up_btn} onClick={HandleSignUp}> Sign Up</button>
          </div>

          <div className={styles.contact_us_btn}>Contact Us</div>

          <div className={styles.menu_btn}><IoMdMenu   color='orange'/></div>
        </div>

          <div>
            <Carousel autoPlay infiniteLoop interval={3000} stopOnHover={false}
              axis='horizontal' showArrows={false} showStatus={false}
              showThumbs={false}>
              
                <div className={styles.content_div}>
                  <div style={{display:"flex",flexDirection:"column"}}>
                     <div className={styles.color_text}> <BiSolidColor  color='white' size={20}/> Tropic Orange</div>
                     <div className={styles.shoe_name}>Low Tops</div>
                     <img src='/Vans_Logo.png'  className={styles.logos} />
                     <div className={styles.description_text}>The low-top canvas with white "jazz stripe". </div>           
                     <div className={styles.buyNow_btn} onClick={HandleSignUp}>BUY NOW</div>
                  </div>
                  
                  <img src='/Shoe_1.png'  className={styles.image_1} alt="shoe"/>
                </div>

                <div className={styles.content_div}>
                  <div style={{display:"flex",flexDirection:"column"}}>
                    <div className={styles.color_text}> <BiSolidColor  color='white' size={20}/> Blow Black</div>
                     <div className={styles.shoe_name}>Sports Wear</div>
                     <img src='/Nike_logo.png'  className={styles.logos}/>
                     <div className={styles.description_text}>The ultimate black "Runner". </div>           
                     <div className={styles.buyNow_btn} onClick={HandleSignUp}>BUY NOW</div>
                  </div>
                  
                  <img src='/Shoe_2.png'  className={styles.image_2} alt="shoe"/>
                </div>

                <div className={styles.content_div}>
                  <div style={{display:"flex",flexDirection:"column"}}>
                    <div className={styles.color_text}> <BiSolidColor  color='white' size={20}/> White & Orange</div>
                     <div className={styles.shoe_name}>Casuals</div>
                     <img src='/Nike_logo.png'  className={styles.logos}/>
                     <div className={styles.description_text}>The Nike Casuals. </div>           
                     <div className={styles.buyNow_btn} onClick={HandleSignUp}>BUY NOW</div>
                  </div>
                  
                  <img src='/Shoe_3.png'  className={styles.image_3} alt="shoe"/>
                </div>
              
              

            </Carousel>
            
          </div>

 

      </div>

    </div>
  )
}

export default Guest_home