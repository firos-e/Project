import React from "react";
import styles from './guest.module.css';
import { TextField } from "@mui/material";
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from "react-responsive-carousel";
import { useNavigate } from "react-router-dom";

const Login = () =>{
    const navigate = useNavigate();

    const handleRegister = () =>{
    navigate('/Register');
    }
    
    const handleHome = () =>{
      navigate("/user_home")
    }

return (
    <div>
      <title>Login</title>
        <div  className={styles.body_2}>

            <div className={styles.main_container}>

                <div className={styles.shoe_container}>
                    <div style={{paddingLeft:"100px",paddingTop:"120px"}}>
                     <span> <img src='/Nike_logo_2.png'  className={styles.nike_logo_1}/></span>
                     
                    </div>

                    <div style={{position:"absolute",paddingTop:"100px"}}>
                        <span> <img src="/Shoe_4.png"  className={styles.nike_shoe_4}/></span>
                    </div>
                </div>

                <div className={styles.sign_container_1}>

                    <div className={styles.head_text_1}>
                     <span >Welcome</span>
                    </div>

                    <div style={{ marginTop:"50px"}}>
                      <TextField
                        variant="standard"
                        label="Email"
                        type="email"
                        sx={{ width:'300px'}}
                        InputLabelProps={{ sx:{ fontSize:"20px",fontWeight:'bold'}}}
                        inputProps={{ sx: { color:'white'}}}
                       />   
                    </div>

                    <div style={{ marginTop:"30px"}}>
                      <TextField
                        variant="standard"
                        label="Password"
                        type="password"
                        sx={{ width:'300px'}}
                        InputLabelProps={{ sx:{ fontSize:"20px",fontWeight:'bold'}}}
                        inputProps={{ sx: { color:'white'}}}
                      />   
                    </div>

                    <div style={{marginTop:"30px"}}>

                        <span className={styles.Create_AC_1} onClick={handleRegister}>
                          &nbsp; Create an Account &nbsp;  
                        </span>

                        <span className={styles.forgot_pswd_1}>
                          &nbsp; Forgot Password !&nbsp;
                        </span>
                    </div>

                    <button className={styles.login_btn_1} onClick={handleHome}>Login</button>

                    <span style={{marginTop:"30px"}}>Or Login with</span>

                    <div style={{display:"flex",gap:"50px",marginTop:"40px"}}>
                        <span style={{cursor:"pointer"}}><img src="/Google_logo.png" style={{width:"50px", height:"50px",transform:"rotateZ(-20deg)",cursor:"pointer"}}/></span>
                        <span style={{cursor:"pointer"}}><img src="/FB_logo.png" style={{width:"50px",height:"50px"}}  /></span>
                        <span style={{cursor:"pointer"}}><img src="/Twitter_logo.png" style={{Width:"50px",height:"50px"}}/></span>
                    </div>
                </div>
            </div>
        </div>
       
    </div>
)}

export default Login