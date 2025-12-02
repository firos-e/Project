import React from 'react'
import styles from './pages.module.css';
import { Button, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';
const Category = () => {
  const [categoryname,setCategoryname] = useState("");
  const [categorydatas,setCategorydatas] = useState([]);

  const handlesubmit = async () =>{
    try{
      const data = { categoryName:categoryname}
      const res = await axios.post("http://localhost:5000/admin/category", data);
      alert("insertion successfull");
      console.log(res);
      setCategoryname("");
      fetchCategory();
    }
    catch(err){
      console.error("error in inserting cateogry(frontend)",err);
    }
  }

  const fetchCategory = async () =>{
    try{
      const res = await axios.get("http://localhost:5000/admin/category");
      setCategorydatas(res.data);
    }
    catch (err){
      console.error("frontend error in fetching category",err);
      
    }
  }

  useEffect(()=>{
    fetchCategory();
  },[]);

  const handleDelete = async (id) =>{
    try{
      const  res = await axios.delete(`http://localhost:5000/admin/category/${id}`)
      setCategorydatas(res.data);
      fetchCategory();
    }
    catch(err){
      res.send("frontend error in deleting",err);
    }
  }
  return (
    <div>
        <div className={styles.main_container}>
          <h1 className={styles.heading}>Category</h1>

          <div className={styles.input_field}>
            <TextField 
              variant='standard'
              label="Category"
              InputLabelProps={{ sx:{ color:'white',fontSize:'30px'}}}
              inputProps={{ sx:{ color:'white',fontSize:'30px'}}} 
              onChange={(e)=>setCategoryname(e.target.value)}
              value={categoryname}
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
                {categorydatas.map((res, index) => (
                  <TableRow key={res._id}>
                    <TableCell sx={{ color: 'white' }}>{index + 1}</TableCell>
                    <TableCell sx={{ color: 'white' }}> {res.categoryName}</TableCell>
                    <TableCell sx={{ color: 'white' }}> 
                      <IconButton sx={{ color:"white"}} onClick={()=>handleDelete(res._id)}> <DeleteIcon/> </IconButton>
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

export default Category