import React, { useState } from "react";
import styles from './User_pages.module.css';
import { CiSearch } from "react-icons/ci";
import { GiRunningShoe } from "react-icons/gi";
import Dropdown from "../../Contexts/DropdownContext/Dropdown/Dropdown";
import { Navigate, useNavigate } from "react-router-dom";
import Footer from "../../Footer/Footer";
import axios, { Axios } from "axios";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import IconButton from '@mui/material/IconButton'; 
import Button from "@mui/material/Button";
import { FaShoppingBag } from "react-icons/fa";
import { LuFileHeart } from "react-icons/lu";

const ShoeDisplay = () =>{
    const navigate = useNavigate();
    const [selectedSize, setSelectedSize] = useState("");
    const [productCollection,setProductCollection] = useState({});

    const homeReload = () =>{
        navigate('/user_home')
    }


const { id } = useParams(); // fetching the curesponding products id from the home page
    
    const fetchProduct = async () =>{
        try{
            const res =  await axios.get(`http://localhost:5000/product_home/${id}`);
            console.log("Fetched Product:", res.data);
            setProductCollection(res.data)
            
        }
        catch (err){
            console.error("Frontend Error",err);
            
        }
    };  

  

    useEffect(()=>{
        fetchProduct();
    },[id]);

    const handleCart = async () =>{
        // console.log(ProductId);
        // console.log(sessionStorage.getItem('Uid'));

        if (selectedSize === ""){
            alert("Select size");
            return;
        }

       try {
    const UserId = sessionStorage.getItem("Uid");
    const ProductId = productCollection._id;

    const data = {
      User_id: UserId,
      product_id: ProductId,
      cart_status: "Added",
      cart_quantity: 1,
      Selected_size: selectedSize,
      Amount: productCollection.p_price,
      Ordered_Items:[{ Selected_size: selectedSize, product_id: ProductId}]
    };

    const res = await axios.post("http://localhost:5000/product_home", data);
    console.log("Booking and Cart:", res.data);

    // ✅ Save booking ID from backend response
    const bookingId = res.data.booking?._id;
    if (bookingId) {
      sessionStorage.setItem("Booking_ID", bookingId);
      console.log("Booking ID saved:", bookingId);
    }

    alert("Added to cart");
  } catch (err) {
    console.error("FrontEnd Error", err);
  }
    };

    const toggleSize = (size) => {
      setSelectedSize(size);
    };

    const handle_Wishlist =  async (ProductId) =>{

        if (selectedSize === ""){
            alert("Select size");
            return;
        }

        const User_ID = sessionStorage.getItem('Uid');

        try{
            const data = {
                User_ID: User_ID,
                Product_ID: ProductId,
                Selected_size: selectedSize,
            }

            const res = await axios.post("http://localhost:5000/product_home/wishlist", data)
            console.log(res.data);
            alert("wishlisted")
        }
        catch(error){
            console.error("Frontend Error",error);
            
        }
    };

   const handle_Buy = async () =>{
    
    if (selectedSize === ""){
            alert("Select size");
            return;
    }

    const UserId = sessionStorage.getItem("Uid");
    const ProductId = productCollection._id;

    try{

    const data = {
      User_id: UserId,
      product_id: ProductId,
      cart_status: "Added",
      cart_quantity: 1,
      Selected_size: selectedSize,
      Amount: productCollection.p_price,
      Ordered_Items:[{ Selected_size: selectedSize, product_id: ProductId}],
    };

    const res = await axios.post("http://localhost:5000/product_home/payment", data);
    console.log("Booking and Cart:", res.data);

    const bookingId = res.data.new_booking?._id;

    if (!bookingId) {
      console.error("Booking ID missing from backend response");
      return;
    }

    navigate(`/payment/${bookingId}`);

    }
    catch(err){
        console.error("front end error",err);
        
    }
   }



    return(
        <div>
            <div className={styles.body_3}>
                <div className={styles.navbar} >

                    <span>
                        <input type="text" name="search_area" placeholder="Search for products, brands and more" className={styles.searchBar} /> 
                        <button className={styles.search_btn}> <CiSearch size={35} color="green" /></button>
                    </span>

                    <div className={styles.head_name} onClick={homeReload}> <GiRunningShoe color="green" />EBLS</div>
                        
                    <Dropdown />                     

                </div>

                <div className={styles.container_wrapper}>

                    <div className={styles.shoe_image_container}>
                      
                        {productCollection.p_image1 && (
                          <img src={`http://localhost:5000${productCollection.p_image1}`} alt="Shoe_1" className={styles.shoe_images} />
                        )}
                        {productCollection.p_image2 && (
                          <img src={`http://localhost:5000${productCollection.p_image2}`} alt="Shoe_2" className={styles.shoe_images} />
                        )}
                        {productCollection.p_image3 && (
                          <img src={`http://localhost:5000${productCollection.p_image3}`} alt="Shoe_3" className={styles.shoe_images} />
                        )}
                        {productCollection.p_image4 && (
                          <img src={`http://localhost:5000${productCollection.p_image4}`} alt="Shoe_4" className={styles.shoe_images} />
                        )}
                      
                    </div>

                    <div className={styles.details_container}>

                        <div style={{fontFamily:"'Times New Roman', Times, serif",fontSize:"20px",color:"grey"}}> {productCollection.p_sex}</div>
                        <div style={{fontSize:"25px",fontWeight:"bold",fontFamily:"'Times New Roman', Times, serif",color:"darkgreen"}}> {productCollection.p_name} </div>
                        <div style={{fontFamily:"'Times New Roman', Times, serif",fontSize:"20px",color:"grey"}}> {productCollection ?.p_brand ?.brandName} </div>
                        <div style={{fontFamily:"'Times New Roman', Times, serif",fontSize:"20px",color:"grey"}}> $ {productCollection.p_price} </div>
                        <div style={{fontFamily:"'Times New Roman', Times, serif",fontSize:"20px",color:"grey"}}>
                            select your size (UK)
                            <div style={{display:'flex',gap:"10px",paddingTop:"10px"}}>
                                {/* <div > 
                                   <button onClick={() => setBtnClrChange(prev => !prev)} className={ `${styles.BTNsize} ${btnClrChange ? styles.clkdBTN : '' }` } > 9 </button> 
                                </div> */}

                                {/* <div onClick={() => setBtnClrChange(prev => !prev)}> 
                                   <button className={ `${styles.BTNsize} ${btnClrChange ? styles.clkdBTN : '' }` } > 2 </button> 
                                </div> */}
                                {/* <button onClick={() => setBtnClrChange(prev => !prev)} className={ `${styles.BTNsize} ${btnClrChange ? styles.clkdBTN : '' }` }>22</button>
                                <button className={styles.BTNsize}>3</button>
                                <button className={styles.BTNsize}>4</button> */}

                                {productCollection.p_size?.map((size, index) => (
                                    <button
                                      key={index}
                                      onClick={() => toggleSize(size)}
                                      className={`${styles.BTNsize} ${selectedSize.includes(size) ? styles.clkdBTN : ''}`}
                                    >
                                      {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div style={{fontFamily:"'Times New Roman', Times, serif",fontSize:"20px",color:"grey",marginTop:"30px"}}> Product  Details</div>
                        <div className={styles.product_dtls}> {productCollection.p_details} </div>

                        <div className={styles.btn_wrapper} >

                            <Button variant="outlined" startIcon={<AddShoppingCartIcon />} color="success" onClick={()=>handleCart(productCollection._id)} >
                                Add TO Cart
                            </Button>

                            <Button variant="outlined" startIcon={<LuFileHeart />} color="success" onClick={()=>handle_Wishlist(productCollection._id)} >
                                Add To Wishlist 
                            </Button>
                            
                            <Button variant="outlined" startIcon={<FaShoppingBag  />} color="success" onClick={() =>handle_Buy(productCollection._id)}>
                                Buy Now 
                            </Button>
                        </div>
                    </div>

                </div>
                                    
            </div>
            <Footer /> 
        </div>
    )
}
export default ShoeDisplay