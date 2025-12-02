import React, { useState } from 'react';
import styles from './pages.module.css';
import { Button, colors, FormControl, IconButton, InputLabel, MenuItem, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import { useEffect } from 'react';
import axios from 'axios';

const Place = () => {

  const [plcName,setPlcName] = useState("");
  const [districtDatas,setDistrictDatas] = useState([]);
  const [selectedDistrict,setSelectedDistrict] = useState("");
  const [placedatas,setPlacedatas] = useState([])
  
    // const action = () =>{
    //   setPlcName("")
    // }
  
    // const alertftn = () =>{
    //   if(setPlcName == ""){
    //     alert("Enter the District Name");
    //     return true;
    //   }
    // }

     const fetchdistrict = async () =>{
        try{
          const res = await axios.get("http://localhost:5000/admin/district");
          console.log("fetched district:", res.data);        
          setDistrictDatas(res.data);
        }catch (err){
          console.error("Frontend Error in fetching district list",err);          
        }
      };

    useEffect(()=>{
      fetchdistrict();
      fetchplace();
    },[]);


    const handleSubmit = async () =>{
      try{
        const data = { placeName:plcName, districtID:selectedDistrict };
        await axios.post("http://localhost:5000/admin/place", data);
          alert("Insertion Successfull");
          console.log("Place Name: ", data);
          
          setPlcName("");   
          setSelectedDistrict("");
          fetchplace();       
        
      }
      catch (err){
        console.error(err.message);        
      }
    }
      
    const fetchplace = async () =>{
      try{
         axios.get("http://localhost:5000/admin/place")
        .then((res)=>{
          console.log("Data fetched:",res);
          setPlacedatas(res.data);          
        });
      }
      catch(err){
        console.error("Error in frontend fetching(place)");
      }
    };

    const handleDelete = async (id) =>{
      try{
        axios.delete(`http://localhost:5000/admin/place/${id}`)
        .then((res)=>{
          console.log("updated list:",res.data);
          setPlacedatas(res.data);
        });
      }
      catch (err){
        console.error("Frontend  Error in deleting",err);
        
      }
    }
    


  return (
<div>
  <div className={styles.main_container}>

    <h1 className={styles.heading}>Add  Place</h1>
        

    <div className={styles.drop_down}>
      <FormControl variant="standard" sx={{ m: 1, minWidth: 300,height:100,color:"white" }}>
        <InputLabel id="demo-simple-select-standard-label" sx={{ fontSize:"20px",color:"white"}} >
          Select District
        </InputLabel>
        <Select  onChange={(e) => setSelectedDistrict(e.target.value)} value={selectedDistrict} sx={{color:"white"}}>
          {
            districtDatas.map((district) =>(
              <MenuItem key={district._id} value={district._id} InputProps={{ sx:{color:'white'}}}>
                {district.DistrictName}
              </MenuItem>
            ))
          }          
        </Select>  
      </FormControl>
    </div>

    <div className={styles.place_input_field}>
          <TextField
                      id="standard-basic"
                      label="Place Name"
                       variant='standard'
                       sx={{ minWidth:'300'}}
          
                       InputLabelProps={{
                        sx:{ color:'white',fontSize:'15px'}
                       }}
          
                      InputProps={{
                        sx:{fontSize:'30px',color:'white'}
                      }}
                      value={plcName}
                      onChange={(e) => setPlcName(e.target.value)}
            />
        </div>

        <div style={{display:"flex",justifyContent:"center",marginTop:"10px",gap:"50px"}}>
            <div className={styles.buttons}>
              <Button variant="outlined" startIcon={<DeleteIcon />}>Cancel</Button>
            </div>  

            <div  className={styles.button_two}>
               <Button variant="contained" endIcon={<SendIcon />} onClick={handleSubmit}>Submit</Button>  
            </div> 
        </div> 

          <div className={styles.content_wrapper} >
            <TableContainer>
              <Table sx={{minWidth:500}}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{color:'white'}}>ID</TableCell>
                    <TableCell sx={{color:'white'}}>District</TableCell>
                    <TableCell sx={{color:'white'}}>Place</TableCell>
                    <TableCell sx={{color:"white"}}>Action</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {
                    placedatas.map((res,index) =>(
                      <TableRow key={res._id} >
                        <TableCell sx={{color:'white'}}>{index + 1}</TableCell>
                        <TableCell  sx={{color:"white"}}>{res.districtID?.DistrictName}</TableCell>
                        <TableCell  sx={{color:"white"}}>{res.placeName}</TableCell>
                        <TableCell  sx={{color:"white"}}>
                          <IconButton  sx={{color:"white"}} onClick={() =>handleDelete(res._id)}> <DeleteIcon/> </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  }
                </TableBody>
              </Table>
            </TableContainer>
          </div>

  </div>
</div>
  ) 
}

export default Place