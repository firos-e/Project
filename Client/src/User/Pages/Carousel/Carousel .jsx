import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Carousel.module.css";

const EndlessCarousel = () => {
  const [product_collection, setProduct_collection] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get("http://localhost:5000/user_home");
        setProduct_collection(res.data);
      } catch (err) {
        console.error("Frontend Error:", err);
      }
    };
    fetchProduct();
  }, []);

  const shoe_track_images = product_collection
    .map((product) => product.p_image1)
    .filter(Boolean);

  const infiniteImages = [...shoe_track_images, ...shoe_track_images];

  if (infiniteImages.length === 0) {
    return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;
  }

  return (
    <div className={styles.carousel}>
      <div className={styles.track}>
        {infiniteImages.map((src, i) => (
          <div key={i} className={styles.slide}>
            <img
              src={`http://localhost:5000${src}`}
              alt={`shoe-${i}`}
              className={styles.image}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EndlessCarousel;
