import React, { useEffect, useState } from "react";
import styles from './SellerHome.module.css';
import { CiSearch } from "react-icons/ci";
import { Link, useLocation } from "react-router-dom";
import Seller_Routes from "../Main_Routes/Seller_Routes";


const Seller_home = () =>{
    const [activeTab,setActiveTab] = useState("");
    const location = useLocation()

    const homeReload = () =>{
        window.location.reload();
    }

    useEffect(() =>{
        if(location.pathname.includes("/seller_home/sellerAddProduct")){
            setActiveTab("new_product")
        }
        else if (location.pathname.includes("/seller_home/sellerInventory")) {
            setActiveTab("inventory");
        }
        else if (location.pathname.includes("/seller_home/sellerorders")){
            setActiveTab("orders");
        }
        else if (location.pathname.includes("/seller_home/sellerpayments")){
            setActiveTab("payments");
        }
        else if (location.pathname.includes("/seller_home/sellergrowth")){
            setActiveTab("growth");
        }
        else if (location.pathname.includes("/seller_home/sellercomplaints")){
            setActiveTab("complaints");
        }
        else if (location.pathname.includes("/seller_home/sellerreviews")){
            setActiveTab("reviews");
        }
        else {
            setActiveTab("")
        }
        
        
    })




    return(
        <div>
            <div className={styles.body}>
                <div className={styles.navbar}>
                    <div className={styles.the_name} onClick={homeReload}>EBLS</div>
                </div>

                <div className={styles.navbar_2}>
                    
                    <div className={styles.nav_2_items} onClick={() => setActiveTab("profile")}>

                        <div><Link to="/seller_home/" style={{textDecoration:"none",color:"inherit"}}>Profile</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "profile" ? styles.the_clicked_line :""}`}></div>
                    </div>

                    <div className={styles.nav_2_items} onClick={() => setActiveTab("new_product")}>

                        <div><Link to="/seller_home/sellerAddProduct" style={{textDecoration:"none",color:"inherit"}}>Add Product</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "new_product" ? styles.the_clicked_line :""}`}></div>
                    </div>

                    <div className={styles.nav_2_items} onClick={() => setActiveTab("inventory")}>
                        <div><Link to ="/seller_home/sellerInventory" style={{textDecoration:"none",color:"inherit"}}>Inventory</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "inventory" ? styles.the_clicked_line: "" }`}></div>
                    </div>

                    <div className={styles.nav_2_items} onClick={() => setActiveTab("orders")}>
                        <div><Link to="/seller_home/sellerorders" style={{textDecoration:"none",color:"inherit"}} >Orders</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "orders" ? styles.the_clicked_line: "" }`}></div>
                    </div>

                    {/* <div className={styles.nav_2_items} onClick={() => setActiveTab("growth")}>
                        <div><Link to="/seller_home/sellergrowth" style={{textDecoration:"none",color:"inherit"}} >Growth</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "growth" ? styles.the_clicked_line: "" }`}></div>
                    </div> */}

                    {/* <div className={styles.nav_2_items} onClick={() => setActiveTab("complaints")}>
                        <div><Link to="/seller_home/sellercomplaints" style={{textDecoration:"none",color:"inherit"}} >Complaints</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "complaints" ? styles.the_clicked_line: "" }`}></div>
                    </div> */}

                    <div className={styles.nav_2_items} onClick={() => setActiveTab("reviews")}>
                        <div><Link to="/seller_home/sellerreviews" style={{textDecoration:"none",color:"inherit"}}>Reviews</Link></div>
                        <div className={`${styles.the_line} ${activeTab === "reviews" ? styles.the_clicked_line: "" }`}></div>
                    </div>

                    <div>
                        <input type="text" placeholder="Search Your Product" className={styles.the_searchBar}/>
                        <button className={styles.search_btn}><CiSearch size={30}  /></button>
                    </div>

                </div>

                <Seller_Routes />
            </div>
        </div>
    )
}

export default Seller_home