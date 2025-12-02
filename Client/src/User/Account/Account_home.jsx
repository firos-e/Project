import React, { useEffect, useState } from "react";
import styles from "./Account.module.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import User_Routes from "../../Main_Routes/User_routes";
import { GiRunningShoe } from "react-icons/gi";
import Dropdown from "../../Contexts/DropdownContext/Dropdown/Dropdown";
import Footer from "../../Footer/Footer";


const Account_home = () =>{

        const [activeTab,setActiveTab] = useState("");
        const navigate = useNavigate();
        const location = useLocation();
    
        const homeReload = () =>{
           navigate('/user_home')
        }

        useEffect(() =>{
            if(location.pathname.includes("/user_account/profile")){
                setActiveTab("profile")
            }
            else if(location.pathname.includes("/user_account/orders")){
                setActiveTab("orders")
            }
            else if(location.pathname.includes("/user_account/wishlist")){
                setActiveTab("wishlist")
            }
            else {
                setActiveTab("")
            }
        },[]);

        const handleLogout = () =>{
            navigate("/seller_login")
        }

    return(
        <div>
            <div className={styles.body}>
                <div className={styles.navbar}>
                    <div className={styles.the_name} onClick={homeReload}><GiRunningShoe color="green" />EBLS</div>
                </div>

                <div className={styles.navbar_2}>

                    <div className={styles.nav_2_items} onClick={() => setActiveTab("profile")}>

                        <div><Link to= "/user_account/profile" style={{textDecoration:"none",color:"inherit"}}>Profile</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "profile" ? styles.the_clicked_line :""}`}></div>

                    </div>

                    <div className={styles.nav_2_items} onClick={() => setActiveTab("orders")}>
                        <div><Link to = "/user_account/orders/:Booking_ID" style={{textDecoration:"none",color:"inherit"}}>Orders</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "orders" ? styles.the_clicked_line: "" }`}></div>
                    </div>



                    <div className={styles.nav_2_items} onClick={() => setActiveTab("wishlist")}>
                        <div><Link to= "/user_account/wishlist" style={{textDecoration:"none",color:"inherit"}} >Wishlist</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "wishlist" ? styles.the_clicked_line: "" }`}></div>
                    </div>

                    <div className={styles.nav_2_items} onClick={handleLogout}>
                        <div><Link to="" style={{textDecoration:"none",color:"inherit"}}>Logout</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "logout" ? styles.the_clicked_line: "" }`}></div>
                    </div>
                    
                </div>

                  <User_Routes/>

                  <div style={{marginTop:"40px"}}>
                    <Footer />
                  </div>

                
            </div>
        </div>
    )
}

export default Account_home