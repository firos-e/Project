import React from "react";
import styles from "./User_pages.module.css";
import { IoStar } from "react-icons/io5";
import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";


const U_orders = () =>{
    const [Orders,setOrders] = useState([]);

    const { Booking_ID } = useParams();
    console.log("Booking_ID : ",Booking_ID);

    // const userId = sessionStorage.getItem("Uid");
    // console.log("userID:",userId);
    


    

useEffect(() => {
  const fetchOrders = async () => {
    const user_id = sessionStorage.getItem("Uid");
    const res = await axios.get(`http://localhost:5000/user_account/orders/${user_id}`);
    setOrders(res.data.orders);
  };
  fetchOrders();
}, []);



return (
    <div className={styles.body}>
      <div className={styles.head_name}>Your Orders</div>

      {Orders.length === 0 ? (
        <div style={{ textAlign: "center", color: "gray", marginTop: "40px" }}>
          No delivered orders yet 📦
        </div>
      ) : (
        Orders.map((order, index) => {
          const product = order.product_id;
          const booking = order.Booking_id;

          return (
            <div key={index} className={styles.content_div_2}>
              {/* ✅ Product Image */}
              <span>
                <img
                  src={`http://localhost:5000${product?.p_image1 || "/placeholder.png"}`}
                  alt={product?.p_name || "Product"}
                  className={styles.wishlist_img}
                />
              </span>

              {/* ✅ Product Details */}
              <div className={styles.item_details}>
                <span className={styles.item_brand}>
                  {product?.p_brand?.brandName || "Brand"}
                </span>
                <span className={styles.item_name}>{product?.p_name || "Product"}</span>
                <span className={styles.item_color}>{product?.p_color || "Color"}</span>
                <span className={styles.item_size}>Quantity: {order.cart_quantity}</span>
              </div>

              {/* ✅ Price */}
              <div className={styles.item_rate}>${product?.p_price || "0"}</div>

              {/* ✅ Delivery Info */}
              <div className={styles.ordered_details}>
                <span>
                  Ordered on:{" "}
                  {booking?.Date
                    ? new Date(booking.Date).toLocaleDateString()
                    : "—"}
                </span>
                <span>Status: Delivered ✅</span>
                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <IoStar color="orange" /> Rate and Review
                </span>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default U_orders