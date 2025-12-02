import React, { useEffect, useState } from "react";
import styles from "./User_pages.module.css";
import { FaHeart } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const U_wishlist = () => {
  const [wish_data, setWish_data] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const user_ID = sessionStorage.getItem("Uid"); // ✅ get current logged-in user
      const res = await axios.get(`http://localhost:5000/user_account/wishlist/${user_ID}`);
      console.log(res.data);
      setWish_data(res.data);
    } catch (err) {
      console.error("Frontend Error:", err);
    }
  };

  const handle_delete = async (_id) =>{
    try{
        await axios.delete(`http://localhost:5000/user_account/wishlist/${_id}`);
        fetchWishlist();
    }
    catch (err){
        console.error("Fronend error",err);
        
    }
  };

  const handle_ToCart = async (wishlistItemId) =>{
    // user_ID = sessionStorage.getItem('Uid');
    try{
        await axios.post(`http://localhost:5000/user_account/wishlist/addToCart/${wishlistItemId}`);
        console.log(wishlistItemId);
        fetchWishlist();
        alert("item is moved to cart")
        
    }
    catch(err){
        console.error("Frontend Error",err);
    }
  };

  const handleProductHome = (id) =>{
        navigate(`/product_home/${id}`);
    }

  return (
    <div className={styles.body}>
      <div className={styles.head_name}>MY WISHLIST</div>

      {wish_data.length === 0 ? (
        <div style={{ textAlign: "center", color: "gray", marginTop: "40px" }}>
          No items in wishlist 💔
        </div>
      ) : (
        wish_data.map((item, index) => (
          <div key={index} className={styles.content_div_2}>
            {/* Product Image */}
            <span>
              <img
                src={`http://localhost:5000${item.Product_ID?.p_image1 || "/placeholder.png"}`}
                alt={item.Product_ID?.p_name}
                className={styles.wishlist_img}
                 onClick={() => handleProductHome(item.Product_ID._id)}
              />
              
            </span>

            {/* Product Details */}
            <div className={styles.item_details}>
              <span className={styles.item_brand}>
                {item.Product_ID?.p_brand?.brandName || "Brand"}
              </span>
              <span className={styles.item_name}>
                {item.Product_ID?.p_name || "Product"}
              </span>
              <span className={styles.item_color}>
                {item.Product_ID?.p_color || "Color"}
              </span>
              <span className={styles.item_size}>Size : - {item.Selected_size}</span>
            </div>

            {/* Price */}
            <div className={styles.item_rate}>
              ₹{item.Product_ID?.p_price || "0"}
            </div>

            {/* Buttons */}
            <div className={styles.btns_space}>
              <button className={styles.wishlist_btn} onClick={()=>handle_delete(item._id)} >REMOVE</button>
              <button className={styles.wishlist_btn} onClick={()=>handle_ToCart(item._id)} >ADD TO CART</button>
              {/* <button className={styles.wishlist_btn}>BUY NOW</button> */}
            </div>

            {/* Heart icon */}
            <div className={styles.heart}>
              <FaHeart size={20} color="green" />
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default U_wishlist;
