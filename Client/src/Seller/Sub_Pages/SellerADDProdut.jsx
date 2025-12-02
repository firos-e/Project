import React, { useState } from 'react';
import styles from './Seller_sub.module.css';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import axios from 'axios';
import { useEffect } from 'react';
import { FormControl, FormLabel, InputLabel, MenuItem, Radio, RadioGroup, Select } from '@mui/material';


const SellerADDProdut = () => {
  const [brandCollection,setBrandCollection] = useState([]);
  const [ctgry,setCtgry] = useState([]);
  const [name,setName] = useState("");
  const [brand,setBrand] = useState("");
  const [sex,setSex] = useState("");
  const [size,setSize] = useState([]);
  const [category,setCategory] = useState("");
  const [color,setColor] = useState("");
  const [stock,setStock] = useState("");
  const [description,setDescription] = useState("");
  const [price,setPrice] = useState("");
  const [selectedImages,setSelectedImages] = useState([null, null, null, null]);
  const [imagefiles,setImagefiles] = useState([null, null, null, null]);

  const handleIMGdisplay = (e, index) =>{
    const file = e.target.files[0];
    if (file) {
      const imgURL = [...selectedImages];
      const imgFILE = [...imagefiles];

      imgURL[index - 1] = URL.createObjectURL(file);
      imgFILE[index - 1] = file;
      
      setSelectedImages(imgURL);
      setImagefiles(imgFILE);
    }
  };

  const fetchBrand_Category = async () =>{
    try{
      const res = await axios.get("http://localhost:5000/seller_home/sellerAddProduct");
      console.log("Fetched Items:", res.data);
      setBrandCollection(res.data.brand);
      setCtgry(res.data.category);
    }
    catch (err){
      console.error("Frontend Error",err);
    }
  };

  useEffect(()=>{
    fetchBrand_Category();
  },[]);

  const handleSizeChange = (e) => {
  const value = e.target.value; // "6", "7" etc.
  setSize((prev) =>
    prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]
  );
};


  const handleSubmit = async (e) =>{

    e.preventDefault();
    const sellerID = sessionStorage.getItem("Sid");

      const formdata = new FormData();

      formdata.append("p_name", name);
      formdata.append("p_brand", brand);
      formdata.append("p_sex", sex);
      formdata.append("p_size", JSON.stringify(size));
      formdata.append("p_category", category);
      formdata.append("p_color", color);
      formdata.append("p_stock", Number(stock));
      formdata.append("p_details", description);
      formdata.append("p_price", price);
     formdata.append("seller_id", sellerID);  

      imagefiles.forEach((file, index) => {
      if (file) {
        formdata.append(`p_image${index + 1}`, file); 
      }
      }); 

    try{
      const res =  await axios.post("http://localhost:5000/seller_home/sellerAddProduct",
         formdata, { headers: { "Content-Type": "multipart/form-data"}} );
         console.log("Upload Successfull:", res.data);

         setName("");
         setBrand("");
         setSex("");
         setSize([]);
         setCategory("");
         setColor("");
         setStock("");
         setDescription("");
         setPrice("");
         setSelectedImages([null, null, null, null]);
         setImagefiles([null, null, null, null]);
         
    }
    catch (err){
      console.error("Frontend Error",err);  
      
    }
  };

  const handleReset = () =>{
    setName("");
         setBrand("");
         setSex("");
         setSize([]);
         setCategory("");
         setColor("");
         setStock("");
         setDescription("");
         setPrice("");
         setSelectedImages([null, null, null, null]);
         setImagefiles([null, null, null, null]);
  }


  return (
     <div>
        <div className={styles.body}>
          <div className={styles.name_btn_wrapper}>
            <div className={styles.head_name}>Add A New Product</div>
            <div className={styles.btn_wrapper}>
             <button className={styles.submitBTN} onClick={handleReset} >CANCEL</button>
             <button className={styles.submitBTN} onClick={handleSubmit} >ADD</button>
            </div>
          </div>
           

           <div style={{display:"flex",gap:"50px",justifyContent:"center"}}>

            

            <div className={styles.container_1}>

              <div className={styles.small_container} style={{marginTop:"40px"}}>
                <span className={styles.item_name} >NAME</span>
                <span> <input type="text" name="Shoe_name" placeholder='model name' 
                  className={styles.text_field} value={name} onChange={(e)=> setName(e.target.value)} />
                </span>
              </div>

              <div className={styles.small_container} style={{marginTop:"40px"}}>
                {/* <span className={styles.item_name}> BRAND </span>
                <span> <input type="text" name="Shoe_name" placeholder='brand name' className={styles.text_field} /> </span> */}
                <FormControl variant="standard" sx={{ m: 1, minWidth: 300,height:100,borderRadius:20 }}>
                  <InputLabel id="demo-simple-select-standard-label" sx={{ fontSize:"20px"}} >
                    Select Brand
                  </InputLabel>
                  <Select value={brand} onChange={(e)=> setBrand(e.target.value)} >
                  {
                    brandCollection.map((brand) =>(
                    <MenuItem key={brand._id} value={brand._id}>
                     {brand.brandName}
                    </MenuItem>
                     ))
                  }          
                  </Select>  
                </FormControl>
              </div>

              <div className={styles.small_container} style={{marginTop:"0px"}}>
                  <span  className={styles.custom_radio}>
                    <FormControl>
                        <FormLabel id="gender_radio_buttons">For</FormLabel>
                            <RadioGroup row aria-labelledby="gender_radio_buttons" value={sex} onChange={(e)=>setSex(e.target.value)} >
                              <FormControlLabel value="Male" control={<Radio  />} label="Male" />
                              <FormControlLabel value="Female" control={<Radio  />} label="Female" />
                              <FormControlLabel value="Unisex" control={<Radio  />} label="Unisex" />
                            </RadioGroup>
                        </FormControl> 
                  </span>
              </div>

              <div className={styles.small_container} style={{marginTop:"30px"}}> 
                <span className={styles.item_name} >Size Available :</span>    
              </div>

                <div style={{display:"flex",marginTop:"20px"}}>
                      <FormGroup row style={{display:"flex",gap:"20px"}} >
                       <FormControlLabel control={<Checkbox size='small' sx={{color:"red"}} onChange={handleSizeChange} checked={size.includes("6")} value="6" />} label="6"  />
                       <FormControlLabel control={<Checkbox size='small' sx={{color:"red"}} onChange={handleSizeChange} checked={size.includes("7")} value="7" />} label="7" />
                       <FormControlLabel control={<Checkbox size='small' sx={{color:"red"}} onChange={handleSizeChange} checked={size.includes("8")} value="8" />} label="8" />
                       <FormControlLabel control={<Checkbox size='small' sx={{color:"red"}} onChange={handleSizeChange} checked={size.includes("9")} value="9" />} label="9" />
                       <FormControlLabel control={<Checkbox size='small' sx={{color:"red"}} onChange={handleSizeChange} checked={size.includes("10")} value="10" />} label="10" />
                       <FormControlLabel control={<Checkbox size='small' sx={{color:"red"}} onChange={handleSizeChange} checked={size.includes("11")} value="11" />}  label="11" />
                     </FormGroup>
              </div>

              <div className={styles.small_container} style={{marginTop:"40px"}}>
                {/* <span className={styles.item_name}> Cateogry </span>
                <span> <input type="text"  placeholder='formal,casual,running etc' className={styles.text_field} /> </span> */}
                <FormControl variant="standard" sx={{ m: 1, minWidth: 300,height:100,color:"white" }}>
                <InputLabel id="demo-simple-select-standard-label" sx={{ fontSize:"20px"}} >
          Select Category
        </InputLabel>
        <Select value={category} onChange={(e) =>setCategory(e.target.value)}>
          {
            ctgry.map((category) =>(
              <MenuItem key={category._id} value={category._id}>
                {category.categoryName}
              </MenuItem>
            ))
          }          
        </Select>  
      </FormControl>
              </div>

              <div className={styles.small_container} style={{marginTop:"40px"}}>
                <span className={styles.item_name}> Color </span>
                <span> 
                  <input type="text"  placeholder='color' className={styles.text_field} value={color} onChange={(e)=>setColor(e.target.value)} /> 
                </span>
              </div>

              <div className={styles.small_container} style={{marginTop:"40px",paddingBottom:"40px"}}>
                <span className={styles.item_name}> Stock </span>
                <span> 
                  <input type="number"  placeholder='Item stock' className={styles.text_field} value={stock} onChange={(e) =>setStock(e.target.value)} /> 
                </span>
              </div>

              <div className={styles.small_container} style={{marginTop:"40px",paddingBottom:"40px"}}>
                <span className={styles.item_name}> Price </span>
                <span> 
                  <input type="number"  placeholder='Price' className={styles.text_field} value={price} onChange={(e) =>setPrice(e.target.value)} /> 
                </span>
              </div>

              <div className={styles.small_container} style={{marginTop:"20px",paddingBottom:"40px"}}>
                <span className={styles.item_name}> Product Details </span>
                <span> 
                  <textarea placeholder='product fulll details' className={styles.text_field} value={description} onChange={(e)=>setDescription(e.target.value)} /> 
                </span>
              </div>


         
            </div>

           <div className={styles.container_2} >

            
              {
                [1,2,3,4].map((num) =>(
                  <div className={styles.imageWrapper} style={{marginTop:"40px"}} key={num}>

                    <label htmlFor={`imgPicker${num}`} className={styles.uploadBtn}> Upload Image {num}</label>
                    <input type='file' accept='image/*' 
                          id={`imgPicker${num}`} 
                          onChange={(e) => handleIMGdisplay(e,num)}
                          className={styles.imgPicker}
                          
                     />
                    <span>
                      {
                        selectedImages[num - 1] && (
                          <img src={selectedImages[num - 1]} alt={`Selected Image ${num}`} className={styles.image} />
                        )
                      }
                    </span>
                  </div>
                ))
              }
  
           </div>
             
           </div>
        </div>
    </div>
  )
}

export default SellerADDProdut