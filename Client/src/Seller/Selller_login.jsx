import React from "react";
import styles from './Seller.module.css';
import { TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from 'axios';

const Seller_login = () =>{
    const [email,setEmail] = useState("");
    const [pswd,setPswd] = useState("");
    const navigate = useNavigate();

    const handleSellerReg = () =>{
        navigate('/seller_reg')
    }

    const handleUserReg = () =>{
        navigate("/Register")
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();

        if(email === ""){
            document.getElementById("emailID").focus();
            return;
        }
        else if (pswd === ""){
            document.getElementById("pswdID").focus();
            return;
        }
        else {
            
        }

       try{
         const data = { email: email, password: pswd };

        const res = await axios.post("http://localhost:5000/seller_login", data)
            
        console.log(res);
        const {id,login} = res.data;
        console.log(login);
        
        
        if (login === "Seller"){
            sessionStorage.setItem("Sid",id);
            navigate("/seller_home");
        }
        else if(login === "User"){
            sessionStorage.setItem("Uid",id);
            navigate("/user_home")
        }
        else{
            alert("Credendtials Not Found");
            return;
        }
       }
            
         catch (err){
            console.error("frontend error", err);

            if (err.response?.status === 401) {
      alert("Credentials not Found");
    } else {
      alert("Server error, please try again later");
    }
        }
    }

    return(
        <div>
            <title>Login</title>
            <div className={styles.body}>
                <div className={styles.main_container_1}>

                    <div className={styles.shoe_container_1}>
                        <img src="\L_shoe_1.png" className={styles.shoe_img_1} />
                    </div>

                    <div className={styles.login_container_1}>
                        <div className={styles.head_1}>Welcome</div>

                        <div style={{ marginTop:"50px"}}>
                            <TextField 
                               id="emailID"
                               variant="standard"
                               label="Email"
                               type="email"
                               sx={{ width:'300px'}}
                               InputLabelProps={{ sx:{ fontSize:"20px",fontWeight:'bold'}}}
                               inputProps={{ sx: { color:'white'}}}
                               onChange={(e) =>setEmail(e.target.value)}
                               value={email}
                            />
                        </div>

                        <div style={{ marginTop:"30px"}}>
                            <TextField 
                               id="pswdID"
                               variant="standard"
                               label="Password"
                               type="password"
                               sx={{ width:'300px'}}
                               InputLabelProps={{ sx:{ fontSize:"20px",fontWeight:'bold'}}}
                               inputProps={{ sx: { color:'white'}}}
                               onChange={(e) => setPswd(e.target.value)}
                               value={pswd}
                            />
                        </div>

                        <div style={{marginTop:"30px"}}>
                            <span className={styles.create_ac_1} onClick={handleUserReg}>
                                &nbsp; Sign Up &nbsp;  
                            </span>
                        
                            <span className={styles.forgot_pswd_1} onClick={handleSellerReg}>
                                &nbsp; Become a seller&nbsp;
                            </span>
                        </div>

                        <button className={styles.login_btn_1} onClick={handleSubmit}>Login</button>

                        <span style={{marginTop:"30px"}}>Or Login with</span>

                        <div style={{display:"flex",gap:"50px",marginTop:"30px"}}>
                          <span style={{cursor:"pointer"}}><img src="/Google_logo.png" style={{width:"50px", height:"50px",transform:"rotateZ(-20deg)",cursor:"pointer"}}/></span>
                          <span style={{cursor:"pointer"}}><img src="/FB_logo.png" style={{width:"50px",height:"50px"}}  /></span>
                          <span style={{cursor:"pointer"}}><img src="/Twitter_logo.png" style={{Width:"50px",height:"50px"}}/></span>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Seller_login