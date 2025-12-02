import React, { useEffect, useState } from "react";
import styles from './Seller_sub.module.css';
import axios from "axios";
import { MdDelete } from "react-icons/md";

const Seller_inventory = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
  const fetch_prdts = async () => {
    try {
      const sellerId = sessionStorage.getItem("Sid");
      console.log(sellerId);
      

      if (!sellerId) {
        console.log("Seller ID missing.");
        return;
      }

      const res = await axios.get(
        `http://localhost:5000/seller_home/sellerInventory/${sellerId}`
      );

      setProducts(res.data);
      console.log(products);
      
    } catch (err) {
      console.error("Frontend error:", err);
    }
  };

  fetch_prdts();
}, []);

    const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/seller_home/sellerInventory/${id}`);
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };


  return (
    <div className={styles.container}>
      {/* <h2>Inventory</h2> */}

      <div className={styles.productList}>
  {products.map((p) => (
    <div className={styles.card} key={p._id}>
      {p.p_image1 && (
        <img
          src={`http://localhost:5000${p.p_image1}`}
          className={styles.image}
          alt={p.p_name}
        />
      )}
      <h3>{p.p_name}</h3>
      <p>Price: ₹{p.p_price}</p>
      <p>Stock: {p.p_stock}</p>
      {/* Delete button */}
            <button
              className={styles.deleteBtn}
              onClick={() => handleDelete(p._id)}
            >
              <MdDelete size={30} color="red" />
            </button>
    </div>
  ))}
</div>

    </div>
  );
};

export default Seller_inventory;
