import React, { useRef, useState } from "react";
import styles from './guest.module.css';
import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, TextField } from "@mui/material";
import dayjs from "dayjs";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker, DesktopDatePicker } from "@mui/x-date-pickers";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { TextFields } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () =>{
    const [uname,setUname] = useState("");
    const [uBday,setUBday] = useState(null);
    const [uGender,setUGender] = useState("");
    const [umail,setUmail] = useState("");
    const [uPHNnumber,setUPHNnumber] = useState("");
    const [upswd1,setUpswd1] = useState("");
    const [upswd2,setUpswd2] = useState("");

    const dobref = useRef();

    const navigate = useNavigate();

    const handleSubmit = async () =>{
     
        // const datasToSend = new FormData();
        // datasToSend.append('UserName',uname);11
        // datasToSend.append('BirthDay',uBday ? uBday.format("YYYY-MM-DD") : "");
        // datasToSend.append('Gender',uGender);
        // datasToSend.append('UserEmail',umail);
        // datasToSend.append("UserPassowrd",upswd1);
        // datasToSend.append("UserContact",uPHNnumber);

        if (upswd1 != upswd2){
            alert("passwords are not same");
            document.getElementById("upswd2").focus();
            return;
        }
        else if (uname == ""){
            document.getElementById("uname").focus();
            return;
        }
        else if (!/^[A-Za-z ]+$/.test(uname)) {
          alert("Name cannot contain numbers or special characters");
           document.getElementById("uname").focus();
          return;
        }
        else if (!uBday){
            alert("Date of Birth Can't be Empty");
            dobref.current.focus();
            return;
        }
        else if (!uGender){
            alert("Gender Can't be Epmty");
            return;
        }
        else if (umail == ""){
            document.getElementById("umail").focus();
            return;
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(umail)) {
           alert("Please enter a valid email address");
           document.getElementById("umail").focus();
           return;
        }

        else if (uPHNnumber == ""){
            document.getElementById("uphone").focus();
            return;
        }
        else if (isNaN(uPHNnumber)) {
            alert("Contact Number Should be Numbers");
            setUPHNnumber("");
            document.getElementById("uphone").focus();
            return;
        }
        else if (upswd1 == ""){
            document.getElementById("upswd1").focus();
            return;
        }
        else if (upswd2 == ""){
            document.getElementById("upswd2").focus();
            return;
        }
        else {
            navigate("/seller_login");
        }



        try{

            const data = {
                UserName:uname,
                BirthDay: uBday ? Number(uBday.format("DDMMYYYY")) : null,
                Gender:uGender,
                UserEmail:umail,
                UserPassword:upswd1,
                UserContact:uPHNnumber
            }
           const res = await axios.post("http://localhost:5000/Register", data);
           console.log(res.data);
                       
            setUname("");
            setUmail("");
            setUBday(null);
            setUGender("");
            setUpswd1("");
            setUpswd2("");
            setUPHNnumber("");

            
        }
        catch(err){
            console.error("error in frontend",err);
            alert("insertion Failed")
        }
    }
    return(
        <div>
            <title>Register</title>
            <div  className={styles.body_3}>

            <div className={styles.main_container}>

                <div className={styles.shoe_container}>
                    <div style={{paddingLeft:"100px",paddingBottom:"200px",position:"relative"}}>
                     <span> <img src='/Addidas_logo.png'  className={styles.Addidas_logo}/></span>
                     
                    </div>

                    <div style={{ position:"absolute",paddingRight:"300px",paddingBottom:"400px"}}>
                        <span> <img src="/Shoe_5.png"  className={styles.Addidas_shoe_1}/></span>
                    </div>
                </div>

                <div className={styles.sign_container_2}>

                <div style={{paddingTop:"15px"}}>
                    <span className={styles.head_text_2}>Register Here</span>
                </div>

                <div style={{display:"flex",gap:"20px",justifyContent:"center",marginTop:"50px"}}>
                    <span className={styles.name_field}>
                      <TextField
                      id="uname"
                      variant="outlined"
                      label="Name"
                      type="text"
                      InputLabelProps={{
                      sx:{ color:'white',fontSize:'15px',fontFamily:'sans-serif'}}}
                      InputProps={{
                      sx:{color:'white',fontSize:'20px',fontFamily:'sans-serif'} }}
                      required
                      value={uname}
                      onChange={(e)=>setUname(e.target.value)}
                      autoFocus
                      />   
                    </span>

                    
                </div>

                <div style={{display:"flex",justifyContent:"center",gap:"20px",marginTop:"30px"}}>
                    <span>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={['DatePicker']}>
                        <DatePicker label="Date of Birth" id="DOB"
                        
                        value={uBday}
                        onChange={(newValue)=> setUBday(newValue)}
                        
                        ref={dobref}

                        slotProps={{
                            textField: {
                                InputLabelProps: {
                                    sx: {
                                            color: 'white',         // Label color
                                            fontSize: '16px',
                                        },
                                },

                                InputProps: {
                                    sx: {
                                            color: 'white',         // Text color
                                            fontSize: '20px',
                                            fontFamily: 'sans-serif',
                                            '& .MuiSvgIcon-root': {
                                            color: 'white',
                                            },
                                        },
                                },
                            }
                        }} 
                        />
                        </DemoContainer>
                        </LocalizationProvider>
                    </span>

                    <span>
                        <FormControl>
                        <FormLabel id="gender_radio_buttons" sx={{ color:'white' }}>Gender</FormLabel>
                            <RadioGroup row aria-labelledby="gender_radio_buttons" value={uGender} onChange={(e)=> setUGender(e.target.value)} >
                              <FormControlLabel value="Male" control={<Radio sx={{ color:'white'}} />} label="Male" sx={{ color:'white'}} />
                              <FormControlLabel value="Female" control={<Radio sx={{ color:'white' }} />} label="Female" sx={{ color:'white' }} />
                            </RadioGroup>
                        </FormControl>
                    </span>
                </div>

                <div style={{display:'flex',justifyContent:"center",gap:"30px",marginTop:"30px"}}>
                    <span style={{width:"50%"}}>
                        <TextField 
                        id="umail"
                          variant='outlined'
                          label='Email'
                          InputLabelProps={{ sx:{ color:"white",fontFamily:'sans-serif'}}}
                          inputProps={{ sx:{ color:"white",fontFamily:'sans-serif'}}}
                          required
                          value={umail}
                          onChange={(e)=> setUmail(e.target.value)}
                        />
                    </span>
                    <span style={{width:"50%"}}>
                        <TextField
                        id="uphone" 
                          variant="outlined"
                          label="Phone Number"
                          InputLabelProps={{ sx:{ color:"white",fontFamily:"sans-serif"}}}
                          inputProps={{ sx:{ color:'white',fontFamily:'sans-serif'}}}
                          required
                          value={uPHNnumber}
                          onChange={(e)=> setUPHNnumber(e.target.value)}
                        /> 
                    </span>
                </div>

                <div style={{display:'flex',justifyContent:"center",gap:"30px",marginTop:"30px"}}>
                    <span style={{width:"50%"}}>
                        <TextField 
                        id="upswd1"
                          variant='outlined'
                          label='Create Password'
                          type="password"
                          InputLabelProps={{ sx:{ color:"white",fontFamily:'sans-serif'}}}
                          inputProps={{ sx:{ color:"white",fontFamily:'sans-serif'}}}
                          required
                          value={upswd1}
                          onChange={(e)=> setUpswd1(e.target.value)}
                        />
                    </span>
                    <span style={{width:"50%"}}>
                        <TextField 
                        id="upswd2"
                          variant="outlined"
                          label="Re-Enter Password"
                          type="password"
                          InputLabelProps={{ sx:{ color:"white",fontFamily:"sans-serif"}}}
                          inputProps={{ sx:{ color:'white',fontFamily:'sans-serif'}}}
                          required
                          value={upswd2}
                          onChange={(e)=> setUpswd2(e.target.value)}
                        /> 
                    </span>
                </div>



                <button className={styles.login_btn} onClick={handleSubmit}>Save</button>
            </div>
            </div>
        </div>
        </div>
    )
}

export default Register