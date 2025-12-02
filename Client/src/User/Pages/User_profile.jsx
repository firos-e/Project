import React, { useState } from "react";
import styles from "./User_pages.module.css";
import TextField from '@mui/material/TextField';
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


const U_profile = () =>{

    const [foredit,setForedit] = useState(true);
    const [foredit2,setForedit2] = useState(true);
    const [foredit3,setForedit3] = useState(true);
    const [editCancel,setEditCancel] = useState();

    const [userdata,setUserdata] = useState({ });

    const navigate = useNavigate();

    const handleEdit = () =>{
        setForedit((prev) => !prev);
    }
    const handleEdit2 = () => {
        setForedit2((prev) =>!prev);
    }

    const handleEdit3 = () =>{
        setForedit3((prev) => !prev);
    }

    
    const fetchUser = async () =>{
        try{
            const UserID = sessionStorage.getItem("Uid");

            if(UserID){
                console.log(UserID);
            }
            else {
                console.error("No User Found");
            }

            const res = await axios.get(`http://localhost:5000/user_home/${UserID}`);
            console.log("Current User:",res.data);
            setUserdata(res.data);
        }
        catch (err){
            console.error("Frontend Error",err);
        }
    }

    useEffect(()=>{
        fetchUser();
    },[]);

    const deleteAccount = async () =>{
        try{
            const UserID = sessionStorage.getItem("Uid");
            const res = await axios.delete(`http://localhost:5000/user_account/profile/${UserID}`);
            // console.log("deleted:", Uid);
            navigate("/seller_login")
        }
        catch(err){
            console.error("Frontend Error",err);
        }
    };

    const updateUserName = async () =>{
        try{
            if(!foredit){
                const UserID = sessionStorage.getItem("Uid");
                const res = await axios.patch(`http://localhost:5000/user_account/profile/${UserID}`,{UserName: userdata.UserName.trim()});
                setUserdata(res.data);
                setForedit(true);
                alert("Updation Success");
            }
        }
        catch(err){
            console.error("Frontend error");
        }
    };

    const updateUserEmail =  async () =>{
        try{
            if(!foredit2){
                const UserID = sessionStorage.getItem("Uid");
                const res  =await axios.patch(`http://localhost:5000/user_account/profile/${UserID}`,{UserEmail: userdata.UserEmail.trim()});
                setUserdata(res.data);
                setForedit2(true);
                alert("Updation Success");
            }
        }
        catch(err){
            console.error("Frontend Error");
        }
    };

    const updatePhoneNbr = async () =>{
        try{
            if(!foredit3){
                const UserID = sessionStorage.getItem("Uid");
                const res = await axios.patch(`http://localhost:5000/user_account/profile/${UserID}`, {UserContact: userdata.UserContact.trim() });
                setUserdata(res.data);
                setForedit3(true);
                alert("Updation Success");
            }
        }
        catch(err){
            console.error("FrontEnd Error",err);
        }
    }

    return(
        <div>
            <div className={styles.body}>
                <div className={styles.head_name}>Welcome { userdata.UserName || "U Bitch.." }</div>

                <div className={styles.person_info}>
                    <span style={{display:"flex",gap:"50px",padding:"10px"}}>
                        <h4>Personal Information</h4>
                        { foredit ? 
                          <p style={{fontWeight:"bold",fontSize:"15px",color:"blue",cursor:"pointer"}} onClick={handleEdit}>Edit</p>
                          : <p style={{fontWeight:"bold",fontSize:"15px",color:"blue",cursor:"pointer"}} onClick={handleEdit}>Cancel</p>
                        }
                        
                    </span>

                    <div>
                        <span style={{display:"flex",gap:"50px",padding:"10px"}}>
                            <TextField 
                             variant="outlined"
                             value={userdata.UserName || "Loading.."}
                             onChange={(e)=> setUserdata({ ...userdata, UserName: e.target.value })}
                             InputLabelProps={{ sx:{color:"rgb(25, 99, 236)"} }}
                             disabled={foredit}  
                            />
                            { foredit ? "" : <button className={styles.save_btn} onClick={updateUserName}>Save</button>}
                        </span>
                    </div>

                    {/* <div style={{padding:"20px"}}>
                        <FormControl>
                            <FormLabel id="disabled-radio-btns">Gender</FormLabel>
                            <RadioGroup row aria-labelledby="disabled-radio-btns" name="disabled-radio-row-btns">
                                <FormControlLabel control={<Radio/>} value="male" label="Male" disabled={foredit} />
                                <FormControlLabel control={<Radio/>} value="female" label="Female" disabled={foredit} />
                            </RadioGroup>
                        </FormControl>
                    </div> */}

                </div>

                <div className={styles.person_info}>
                    <span style={{display:"flex",gap:"50px",padding:"10px"}}>
                        <h4>Email Address</h4>
                        { foredit2 ? 
                          <p style={{fontWeight:"bold",fontSize:"15px",color:"blue",cursor:"pointer"}} onClick={handleEdit2}>Edit</p>
                          : <p style={{fontWeight:"bold",fontSize:"15px",color:"blue",cursor:"pointer"}} onClick={handleEdit2}>Cancel</p>
                        }
                    </span>

                    <div style={{display:"flex",gap:"50px",padding:"20px"}}>
                        <TextField 
                            variant="outlined"
                            value={userdata.UserEmail}
                            onChange={(e)=> setUserdata({ ...userdata, UserEmail: e.target.value})}
                            InputLabelProps={{ sx:{color:"rgb(25, 99, 236)"} }}
                            disabled={foredit2}  
                        />

                        { foredit2 ? "" : <button className={styles.save_btn} onClick={updateUserEmail}>Save</button>}

                    </div>
                </div>

                <div className={styles.person_info} >
                    <span style={{display:"flex",gap:"50px",padding:"10px"}}>
                        <h4>Mobile Number</h4>
                        { foredit3 ? 
                          <p style={{fontWeight:"bold",fontSize:"15px",color:"blue",cursor:"pointer"}} onClick={handleEdit3}>Edit</p>
                          : <p style={{fontWeight:"bold",fontSize:"15px",color:"blue",cursor:"pointer"}} onClick={handleEdit3}>Cancel</p>
                        }
                    </span>

                    <div style={{display:"flex",gap:"50px",padding:"20px"}}>
                        <TextField 
                            variant="outlined"
                            value={userdata.UserContact}
                            onChange={(e)=> setUserdata({ ...userdata, UserContact: e.target.value })}
                            InputLabelProps={{sx:{color:"rgb(25, 99, 236)"} }}
                            disabled={foredit3}  
                        />

                        { foredit3 ? "" : <button className={styles.save_btn} onClick={updatePhoneNbr}>Save</button>}

                    </div>
                </div>

                <div className={styles.faq}>
                    <span>
                        <h4>FAQ</h4>
                        <span>
                            <p style={{padding:"10px",paddingTop:"20px"}}><b>What happens when I update my email address (or mobile number)?</b></p>
                            <p style={{padding:"10px"}}>Your login email id (or mobile number) changes, likewise. You'll receive all your account related communication on your updated email address (or mobile number).</p>
                            <p style={{padding:"10px"}}><b>When will my EBLS account be updated with the new email address (or mobile number)?</b></p>
                            <p style={{padding:"10px"}}>It happens as soon as you confirm the verification code sent to your email (or mobile) and save the changes.</p>
                            <p style={{padding:"10px"}}><b>What happens to my existing EBLS account when I update my email address (or mobile number)?</b></p>
                            <p style={{padding:"10px"}}>Updating your email address (or mobile number) doesn't invalidate your account. Your account remains fully functional. You'll continue seeing your Order history, saved information and personal details.</p>
                            <p style={{padding:"10px"}}><b>Does my Seller account get affected when I update my email address?</b></p>
                            <p style={{padding:"10px"}}>EBLS has a 'single sign-on' policy. Any changes will reflect in your Seller account also.</p>
                        </span>
                    </span>
                </div>

                <div className={styles.delete_btn } onClick={deleteAccount}> [ Delete Account ] </div>

            </div>
        </div>
    )
}

export default U_profile