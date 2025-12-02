import React from "react";
import styles from './Seller_sub.module.css';
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

const Seller_orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const seller_id = sessionStorage.getItem("Sid");
      
      const res = await axios.get(
        `http://localhost:5000/seller_home/sellerorders/${seller_id}`
      );

      setOrders(res.data.orders);
      console.log(res.data);
      
    };
    fetchOrders();
  }, []);

  return (
    <div className={styles.container}>

      <div className={styles.cardWrapper}>
        {orders.map((value, index) => (
          <div key={index} className={styles.card}>
            
            {/* Image */}
            <img 
              src={`http://localhost:5000${value.product.p_image1}`}
              alt={value.product.p_name}
              className={styles.productImage}
            />

            {/* Product Name */}
            <div className={styles.name}>{value.product.p_name}</div>

            {/* Ordered Date */}
            <div className={styles.date}>
              Ordered on: {new Date(value.orderedDate).toLocaleDateString()}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Seller_orders;
