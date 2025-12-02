import React from 'react';
import styles from './seller.module.css';
import { Button, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, TextField } from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useState } from 'react';
import axios from 'axios';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const Selller_reg = () => {
    const [cname,setCname] = useState("");
    const [cmail,setCmail] = useState("");
    const [pswd1,setPswd1] = useState("");
    const [pswd2,setPswd2] = useState("");
    const [cnumber,setCnumber] = useState("");
    const [cAddress,setCAddress] = useState("");
    const [cProof,setCProof] = useState(null)

    const [sellerDataClctn,setSellerDataClctn] = useState([]);

    const handleSubmit = async () =>{

        const datasToSend = new FormData();
        datasToSend.append('CompanyName',cname);
        datasToSend.append('CompanyEmail',cmail);
        datasToSend.append('Password',pswd2);
        datasToSend.append('ContactNumber',cnumber);
        datasToSend.append( 'CompanyAddress',cAddress);

        if (cProof) datasToSend.append('companyProof',cProof);

        if ( cname === ""){
            document.getElementById("name").focus();
            return;
        }
        else if ( cmail === ""){
            document.getElementById("email").focus();
            return;
        }
        else if ( pswd1 === ""){
            document.getElementById("pswd1").focus();
            return;
        }
        else if ( pswd2 === ""){
            document.getElementById("pswd2").focus();
            return;
        }
        else if (cnumber === ""){
            document.getElementById("phone").focus();
            return;            
        }
        else if (cAddress === ""){
            document.getElementById("address").focus();
            return;    
        }
        else if (document.getElementById("proof") === ""){
            alert("At least one prof is compelsory");
            return;
        };



        if ( pswd1 != pswd2){
            alert("Passwords are not same");
            return;
        }



        try{
            axios.post("http://localhost:5000/seller_reg", datasToSend)
            .then((res=>{
                console.log(res.data);
            }));
            setCname("");
            setCmail("");
            setPswd1("");
            setPswd2("");
            setCnumber("");
            setCAddress("")
        }
        catch (err){
            console.error("frontend error in posting seller",err);
            
        }
    }
  return (
    <div>
        <title>Register</title>
        <div>
            <div className={styles.body_2}>

                {/* <div className={styles.bg_text}>BOOTS</div> */}

                <div className={styles.main_container_2}>

                    <div className={styles.shoe_container_2}>
                        <div style={{position:"absolute",paddingTop:"100px"}}>
                            <span> <img src="/Shoe_6.png"  className={styles.boots_shoe }/></span>
                        </div>                     
                    </div>

                    <div className={styles.reg_container_1}>

                        <div className={styles.reg_head_1}>
                             <span >Register Your Company And Start Earning Today</span>
                        </div>

                        <div style={{display:"flex",gap:"60px",justifyContent:"center",marginTop:"20px",paddingLeft:"100px"}}>

                            <span className={styles.name_field}>
                                <TextField
                                    id="name"
                                    variant="standard"
                                    label="Company Name"
                                    type="text"
                                    InputLabelProps={{
                                    sx:{ color:'black',fontWeight:"bold",fontSize:'15px',fontFamily:'Times New Roman'}}}
                                    InputProps={{
                                    sx:{color:'black',fontSize:'20px',fontFamily:'Times New Roman'} }}
                                    required
                                    sx={{width:"200px"}}
                                    onChange={(e) => setCname(e.target.value)}
                                    value={cname}
                                />   
                            </span>
                        
                            <span className={styles.name_field_2}>
                                <TextField
                                    id="email"
                                    variant="standard"
                                    label="Email Address"
                                    type="text"
                                    InputLabelProps={{
                                    sx:{ color:'black',fontWeight:"bold",fontSize:'15px',fontFamily:'Times New Roman'}}}
                                    InputProps={{
                                    sx:{ color:'black',fontSize:'20px',fontFamily:'Times New Roman' } }}
                                    required
                                    sx={{width:"200px"}}
                                    onChange={(e) => setCmail(e.target.value)}
                                    value={cmail}
                                />   
                            </span>

                        </div>

                        {/* <div style={{display:"flex",justifyContent:"center",gap:"20px",marginTop:"30px"}}>
                            <span>
                               <LocalizationProvider  dateAdapter={AdapterDayjs}>
                               <DemoContainer components={['DatePicker']}>
                               <DatePicker label="Birth Day"   slotProps={{
                                textField: {
                                InputLabelProps: {
                                    sx: {
                                            color: 'black',         // Label color
                                            fontSize: '16px',
                                            fontWeight:'bold',
                                            fontFamily:'Times New Roman',
                                        },
                                },

                                InputProps: {
                                    sx: {
                                            color: 'black',         // Text color
                                            fontSize: '20px',
                                            fontFamily:'Times New Roman',
                                            '& .MuiSvgIcon-root': {
                                            color: 'black',
                                            },
                                        },
                                },
                                   }}}/>
                               </DemoContainer>
                                </LocalizationProvider>
                            </span>

                            <span>
                              <FormControl>
                               <FormLabel id="gender_radio_buttons" sx={{ color:'black',fontFamily:'Times New Roman' }}>Gender</FormLabel>
                               <RadioGroup
                                row
                                aria-labelledby="gender_radio_buttons" >
                                <FormControlLabel value="Male" control={<Radio sx={{ color:'white'}} />} label="Male" sx={{ color:'black',fontFamily:'Times New Roman'}} />
                                <FormControlLabel value="Female" control={<Radio sx={{ color:'white' }} />} label="Female" sx={{ color:'black', fontFamily:'Times New Roman' }} />
                              </RadioGroup>
                              </FormControl>
                            </span>
                        </div> */}

                        

                        <div style={{display:'flex',justifyContent:"center",gap:"60px",marginTop:"0px",paddingLeft:"100px"}}>
                            
                                <span className={styles.name_field_2}>
                                    <TextField 
                                        id="pswd1"
                                        variant="standard"
                                        label="Create your Passowrd"
                                        type='password'
                                        InputLabelProps={{ sx:{ color:"black",fontFamily:'Times New Roman',fontWeight:"bold"}}}
                                        inputProps={{ sx:{ color:'black',fontFamily:'Times New Roman' }}}
                                        required
                                        sx={{width:"200px"}}
                                        onChange={(e) => setPswd1(e.target.value)}
                                        value={pswd1}
                                    /> 
                                </span>

                                <span className={styles.name_field_2}>
                                    <TextField 
                                        id="pswd2"
                                        variant="standard"
                                        label="Confirm Password"
                                        type='password'
                                        InputLabelProps={{ sx:{ color:"black",fontFamily:'Times New Roman',fontWeight:"bold"}}}
                                        inputProps={{ sx:{ color:'black',fontFamily:'Times New Roman' }}}
                                        required
                                        sx={{width:"200px"}}
                                        onChange={(e) => setPswd2(e.target.value)}
                                        value={pswd2}
                                    /> 
                                </span>
                        </div>

                        <div style={{display:'flex',justifyContent:"center",gap:"60px",marginTop:"0px",paddingLeft:"100px"}}>
                            
                                <span className={styles.name_field_2}>
                                    <TextField 
                                        id="phone"
                                        variant="standard"
                                        label="Contact Number"
                                        type='number'
                                        InputLabelProps={{ sx:{ color:"black",fontFamily:'Times New Roman',fontWeight:"bold"}}}
                                        inputProps={{ sx:{ color:'black',fontFamily:'Times New Roman' }}}
                                        required
                                        sx={{width:"200px"}}
                                        onChange={(e) => setCnumber(e.target.value)}
                                        value={cnumber}
                                    /> 
                                </span>

                                <span className={styles.name_field_2}>
                                    <TextField 
                                       id="address"
                                        variant="standard"
                                        label="Company Address"
                                        InputLabelProps={{ sx:{ color:"black",fontFamily:'Times New Roman',fontWeight:"bold"}}}
                                        inputProps={{ sx:{ color:'black',fontFamily:'Times New Roman' }}}
                                        required
                                        sx={{width:"200px"}}
                                        onChange={(e) => setCAddress(e.target.value)}
                                        value={cAddress}
                                    /> 
                                </span>
                        </div>

                        <div style={{paddingTop:"30px",paddingLeft:"-50px"}}>
                            <span className={styles.name_field_2}>
                                <button className={styles.upload_btn}>Upload A Company Proof</button>
                                <input type="file" id="proof" className={styles.filePicker} accept='image/*'  onChange={(e) =>setCProof(e.target.files[0])} />
                            </span>
                        </div>
                        
                        <button className={styles.login_btn} onClick={handleSubmit} >Register</button>

                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Selller_reg