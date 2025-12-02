import React from 'react';
import styles from './pages.module.css';
import { Button, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';

const Brand = () => {
  const [brandname,setBrandname] = useState("")
  const [branddatas,setBranddatas] = useState([]);

  const handlesubmit = async () =>{
    try{
      const data = { brandName:brandname};
      axios.post("http://localhost:5000/admin/brand", data)
      .then((res)=>{
        console.log(res); });
        alert("insertion successfull")
        setBrandname("");
        fetchBrand(); 
    }
    catch (err){
      console.error("error in inserting brand(frontend",err);
    }
  };

  const fetchBrand = async () =>{
    try{
      const res = await axios.get("http://localhost:5000/admin/brand");
      console.log(res);
      setBranddatas(res.data);
    }
    catch (err){
      console.error("error in frontend fetching brand",err);
      
    }
  };

  useEffect(()=>{
    fetchBrand();
  },[]);

  const handledelete =  (id) =>{
    try{
      axios.delete(`http://localhost:5000/admin/brand/${id}`)
      .then((res)=>{
        console.log("updated list:", res.data);
        setBranddatas(res.data);
      })
    }
    catch (err){
      console.error("frontend error in deleting brand",err);
    }
  }


  return (
    <div>
        <div className={styles.main_container}>
          <h1 className={styles.heading}>Brand</h1>

          <div className={styles.input_field}>
            <TextField 
              variant='standard'
              label="band name"
              InputLabelProps={{ sx:{ color:'white',fontSize:'30px'}}}
              inputProps={{ sx:{ color:'white',fontSize:'30px'}}} 
              onChange={(e)=>setBrandname(e.target.value)}
              value={brandname}
            />            
          </div>

          <div style={{display:"flex",justifyContent:"center",marginTop:"50px",gap:"50px"}}>
            <div className={styles.buttons}>
             <Button variant="outlined" startIcon={<DeleteIcon />} >Cancel</Button>
            </div>  

            <div  className={styles.button_two}>
              <Button variant="contained" endIcon={<SendIcon />} onClick={handlesubmit} >Submit</Button>
            </div> 
          </div>

          <div className={styles.content_wrapper}>
            <TableContainer>
              <Table sx={{ minWidth:500}}>
                <TableHead>
                  <TableRow >
                    <TableCell sx={{ color:'white'}}>ID</TableCell>
                    <TableCell sx={{ color:'white'}}>Brand Name</TableCell>
                    <TableCell sx={{ color: 'white'}}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                {branddatas.map((res, index) => (
                  <TableRow key={res._id}>
                    <TableCell sx={{ color: 'white' }}>{index + 1}</TableCell>
                    <TableCell sx={{ color: 'white' }}> {res.brandName}</TableCell>
                    <TableCell sx={{ color: 'white' }}> 
                      <IconButton sx={{ color:"white"}} onClick={()=>handledelete(res._id)}> <DeleteIcon/> </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              </Table>
            </TableContainer>
          </div>
        </div>
    </div>
  )
}

export default Brand