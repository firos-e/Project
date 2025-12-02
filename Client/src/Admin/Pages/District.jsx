import React, { useEffect, useState } from 'react';
import styles from './pages.module.css';
import { Button, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import axios from 'axios';

const District = () => {

  const [disName,setDisName] = useState('');
  const [districtDatas,setDistrictDatas] = useState([ ]);

  // const action = () =>{
  //   setDisName("")
  // }

  // const alertftn = () =>{
  //   if(disName == ""){
  //     alert("Enter the District Name");
  //     return true;
  //   }
  // }

  const HandleSubmit = async () => {
  try {
    const data = { DistrictName: disName };
    axios.post('http://localhost:5000/admin/district', data).then((response) => {
        console.log(response);})
        alert("Insertion Successfully bch");
        
        setDisName("");
        fetchdistrict();
  } catch (err) {
    console.error("Error submitting district:", err);
  } 
};


const fetchdistrict = async () =>{
  try {
      const res = await axios.get("http://localhost:5000/admin/district");
      setDistrictDatas(res.data); 
    } 
  catch (err) {
      console.error("Error fetching districts:", err);
    }
}

const handleDelete = (id) =>{
  try{
     axios.delete(`http://localhost:5000/admin/district/${id}`)
    .then((res) =>{
      console.log("Updates List : ",res.data);
      setDistrictDatas(res.data);
    })
  }
  catch (err){
    console.error("Error in deleting districts:",err);
  }
}

 useEffect(() => {
    fetchdistrict();
  }, []);

  return (
    <div>
        <div className={styles.main_container}>
          <h1 className={styles.heading}>Add District</h1>
          
          <div className={styles.input_field}>
            <TextField  
            id="standard-basic"
            label="District Name"
             variant='standard'

             InputLabelProps={{
              sx:{ color:'white',fontSize:'15px'}
             }}

            InputProps={{
              sx:{fontSize:'30px',color:'white'}
            }}
           value={disName}
           onChange={(e) =>setDisName(e.target.value)}/>
          </div>

          <div style={{display:"flex",justifyContent:"center",marginTop:"50px",gap:"50px"}}>
            <div className={styles.buttons}>
             <Button variant="outlined" startIcon={<DeleteIcon />} >Cancel</Button>
            </div>  

            <div  className={styles.button_two}>
              <Button variant="contained" endIcon={<SendIcon />} onClick={HandleSubmit}>Submit</Button>


            </div> 
          </div> 

          <div className={styles.content_wrapper}>
            <TableContainer>
              <Table sx={{ minWidth:500}}>
                <TableHead>
                  <TableRow >
                    <TableCell sx={{ color:'white'}}>ID</TableCell>
                    <TableCell sx={{ color:'white'}}>District Name</TableCell>
                    <TableCell sx={{ color: 'white'}}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                {districtDatas.map((row, index) => (
                  <TableRow key={row._id}>
                    <TableCell sx={{ color: 'white' }}>{index + 1}</TableCell>
                    <TableCell sx={{ color: 'white' }}> {row.DistrictName}</TableCell>
                    <TableCell sx={{ color: 'white' }}> 
                      <IconButton sx={{ color:"white"}} onClick={() => handleDelete(row._id)} > <DeleteIcon/> </IconButton>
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


export default District