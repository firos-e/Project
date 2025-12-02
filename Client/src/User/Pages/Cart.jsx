import React, { useState } from "react";
import styles from "./User_pages.module.css";
import { CiSearch } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { FaHeart } from "react-icons/fa";
import { TbPackages } from "react-icons/tb";
import { LiaPowerOffSolid } from "react-icons/lia";
import { GiRunningShoe } from "react-icons/gi";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import Dropdown from "../../Contexts/DropdownContext/Dropdown/Dropdown";
import Footer from "../../Footer/Footer";
import axios from "axios";
import { useEffect } from "react";

const Cart = () => {
  const navigate = useNavigate();
  const [cartdatas, setCartdatas] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [total, setTotal] = useState(0);
  const [booking, setBooking] = useState();

  const fetchCartItems = async () => {
    try {
      const UID = sessionStorage.getItem("Uid");
      const Cart = await axios.get(`http://localhost:5000/user_cart/${UID}`);
      console.log(Cart.data.cart);
      setCartdatas(Cart.data.cart);      
      // const booking_id = cartdatas.Booking_id;
      setBooking(Cart.data.cart[0]?.Booking_id?._id); // console.log("BookValue",booking);

      const initialQuantities = {};
      Cart.data.cart.forEach((item) => {
        initialQuantities[item._id] = 1;
      });
      setQuantities(initialQuantities);
    } catch (err) {
      console.error({ message: "FrotEnd Error", error: err });
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  const calculateTotal = async () => {
    const total = cartdatas.reduce((acc, item) => {
      const price = item.product_id.p_price;
      const qnty = quantities[item._id];
      return acc + price * qnty;
    }, 0);
    setTotal(total);
  };

  useEffect(() => {
    calculateTotal();
  }, [cartdatas, quantities]);

  useEffect(() => {
    if (booking) {
      console.log("✅ Booking ID updated:", booking);
    }
  }, [booking]);

  // const booking_id = cartdatas[0]?.Booking_id;
  // console.log("hai",booking_id);

  // if (!booking_id) {
  //   console.error("No booking_id found for user cart");
  //   return;
  // }

  //             useEffect(() => {
  //   if (booking) {
  //     console.log("BookValue updated:", booking);
  //   }
  // }, [booking]);

  useEffect(() => {
    if (!booking) return;
    const updateBookingTotal = async () => {
      try {
        await axios.patch(`http://localhost:5000/user_cart/${booking}`, {
          Amount: total,Quantity: quantities,
        });
        // console.log(quantities);
        
        // console.log("✅ Updated total for booking:", booking, "→", total);
      } catch (err) {
        console.error("Frontend error patching booking total:", err);
      }
    };
    updateBookingTotal();
  }, [total, booking]);

  // const update_price = async () =>{
  //     try{
  //         const userID = sessionStorage.getItem('Uid');
  //         const res = await axios.patch(`http://localhost:5000/user_cart/${userID}`,{})
  //     }
  //     catch (err){
  //         console.error("fronted error in updating",err);

  //     }
  // }

  const IncreaseQNTY = (id, stock) => {
    if (quantities[id] >= stock) {
      alert(`Only ${stock} available`);
    }
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] < stock ? prev[id] + 1 : 1,
    }));
  };

  const DecreaseQNTY = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));
  };

  const handleDelete = async (_id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/user_cart/${_id}`);
      setCartdatas((prev) => prev.filter((item) => item._id !== _id));
      // console.log("Deleted Item:", );
    } catch (error) {
      console.error({ message: "Frontend error", error: error.message });
    }
  };

  const homeReload = () => {
    navigate("/user_home");
  };

  const Total_price = () => {
    setCartdatas(`{p_price}`);
  };

  const handleBooking = () => {
    if (cartdatas.length === 0) {
      alert("Cart is Empty 💔");
      return true;
    }
    const Booking_ID = booking;
    navigate(`/payment/${Booking_ID}`);
    setCartdatas([""]);
  };

  const handleProductHome = (id) =>{
        navigate(`/product_home/${id}`);
    }

  return (
    <div>
      <div className={styles.body_2}>
        <div className={styles.navbar}>
          <span>
            <input
              type="text"
              name="search_area"
              placeholder="Search for products, brands and more"
              className={styles.searchBar}
            />
            <button className={styles.search_btn}>
              {" "}
              <CiSearch size={35} color="green" />
            </button>
          </span>

          <div className={styles.head_name} onClick={homeReload}>
            {" "}
            <GiRunningShoe color="green" />
            EBLS
          </div>

          <Dropdown />
        </div>

        <div style={{ display: "flex", gap: "50px" }}>
          <div className={styles.container_1}>
            {cartdatas.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  color: "gray",
                  marginTop: "200px",
                }}
              >
                No items in cart 💔
              </div>
            ) : (
              cartdatas.map((item, index) => (
                <div className={styles.content_div_2} key={index}
                  >
                  <span>
                    <img
                      src={`http://localhost:5000${item.product_id.p_image1}`}
                      className={styles.wishlist_img}
                      onClick={() => handleProductHome(item.product_id._id)}
                      style={{cursor:"pointer"}}
                    />
                  </span>

                  <div className={styles.item_details}>
                    <span className={styles.item_brand}>
                      {" "}
                      {item.product_id.p_brand.brandName}{" "}
                    </span>
                    <span className={styles.item_name}>
                      {" "}
                      {item.product_id.p_name}{" "}
                    </span>
                    <span className={styles.item_color}>
                      {" "}
                      {item.product_id.p_color}{" "}
                    </span>
                    <span className={styles.item_size}>
                      {" "}
                      Size : {item.Selected_size}{" "}
                    </span>
                  </div>

                  <div className={styles.cart_price}>
                    <span> Price : ${item.product_id.p_price} </span>
                    <span>Quantity : {quantities[item._id]} </span>
                    <span className={styles.qntyWrapper}>
                      <button
                        className={styles.qntyBTNS}
                        onClick={() => DecreaseQNTY(item._id)}
                      >
                        -
                      </button>
                      {/* <div> {item.quantities} </div> */}
                      <button
                        className={styles.qntyBTNS}
                        onClick={() =>
                          IncreaseQNTY(item._id, item.product_id.p_stock)
                        }
                      >
                        +
                      </button>
                    </span>
                  </div>

                  <div className={styles.btns_space}>
                    <button
                      className={styles.remove_btn}
                      onClick={() => handleDelete(item._id)}
                    >
                      {" "}
                      REMOVE{" "}
                    </button>
                  </div>
                </div>

                // <div className={styles.cart_container}>

                //     <span>
                //         <img src="/Shoe_3.png" className={styles.order_img} />
                //     </span>

                //     <div className={styles.item_details} >
                //         <span className={styles.item_brand}> BRAND </span>
                //         <span className={styles.item_name}> VANS  Casuals </span>
                //         <span className={styles.item_color}> COLOR </span>
                //         <span className={styles.item_size}> SIZE </span>
                //     </div>

                //     <div className={styles.cart_price}>
                //         <span>$Price</span>
                //         <span>Quantity : </span>
                //         <span className={styles.qntyWrapper} >
                //             <button className={styles.qntyBTNS} onClick={handleDecrease(item.id)} >-</button>
                //             <div> {item.quantity} </div>
                //             <button className={styles.qntyBTNS} onClick={handleIncrease(item.id)} >+</button>
                //         </span>
                //     </div>

                //     <div className={styles.btns_space}>
                //         <button  className={styles.btns}> REMOVE </button>
                //     </div>

                // </div>
              ))
            )}
          </div>

          <div className={styles.container_2}>
            <div className={styles.price_details}>Price Details</div>

            <div className={styles.wrapper}>
              <div className={styles.itemss_name}>
                {cartdatas.map((item, index) => (
                  <div key={index}>
                    <span>{item.product_id.p_name}</span>
                  </div>
                ))}
              </div>

              <div className={styles.item_price}>
                {cartdatas.map((item, index) => (
                  <div key={index}>
                    <span> ( {quantities[item._id]} )</span>
                  </div>
                ))}
              </div>

              <div className={styles.item_price}>
                {cartdatas.map((item, index) => (
                  <div key={index}>
                    <span>$ {item.product_id.p_price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* <div className={styles.detail_1} >
                                <span>Discounnt</span>
                                <span style={{color:"green"}}>- 68</span>
                            </div> */}

            <div className={styles.detail_2}>
              <span>Delivery Fee</span>
              <span>₹6</span>
            </div>

            <div className={styles.detail_2}>
              <span style={{ fontWeight: "bold" }}>Total Amount</span>
              <span style={{ fontWeight: "bold", color: "green" }}>
                $ {total}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.container_3}>
          <button className={styles.buyNow_btn} onClick={handleBooking}>
            Place Order
          </button>

          <span style={{ fontSize: "17px", color: "grey" }}>
            {" "}
            <IoShieldCheckmarkOutline size={30} />
            Safe and Secure Payments.Easy returns. <br></br>100% Authentic
            products.
            <GiRunningShoe size={30} color="grey" /> Assuered
          </span>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
