    import React, { useEffect, useState } from "react";
    import styles from './user.module.css';
    import { CiHeart, CiSearch } from "react-icons/ci";
    import { GiRunningShoe } from 'react-icons/gi'
    import { BsPersonWorkspace} from "react-icons/bs";
    import { TiShoppingCart } from "react-icons/ti";
    import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
    import { Carousel } from 'react-responsive-carousel';
    import { Link, useNavigate } from "react-router-dom";
    import Dropdown from "../Contexts/DropdownContext/Dropdown/Dropdown";
    import Footer from "../Footer/Footer";
    import axios from "axios";
    import { motion } from "framer-motion";
    import useEmblaCarousel from "embla-carousel-react";
import EndlessCarousel from "./Pages/Carousel/Carousel ";
    // import EndlessCarousel from "./Pages/Carousel/Carousel";



    const UserHome = () =>{
        const [search,setSearch] = useState(false);
        const [activeSlide,setActiveSlide] = useState(0);
        const navigate = useNavigate();
        const [userName,setUserName] = useState({ });
        const [product_collection,setProduct_collection] = useState([]);
        // const [hovered, setHovered] = useState(
        //         new Array(Math.min(product_collection.length, 8)).fill(false)
        //     ); // hover state for this card
        const [hoveredIMG,setHoveredIMG] = useState(null);
        const [hoveredIMG2,setHoveredIMG2] = useState(null);

        const [emblaRef] = useEmblaCarousel({
          loop: true,
          align: "center",
          skipSnaps: false,
          containScroll: "trimSnaps",
          speed: 4,
        });

        const homeReload = () =>{
            window.location.reload();
        }

        const handelSearch = () =>{
            setSearch(prev => !prev);
        }

        const fetchProduct = async () =>{
            try{
                const res = await axios.get("http://localhost:5000/user_home");
                console.log("Fetched Product:", res.data);
                
                setProduct_collection(res.data);
            }
            catch (err){
                console.error("FrontEnd Error",err);
            }
        }


        useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add(styles.show);
        }
        else {
            entry.target.classList.remove(styles.show);      }
        });
    }, {
        threshold: 0.1,
    });

    const elements = document.querySelectorAll(`.${styles.new_arrival}`);
    elements.forEach(el => observer.observe(el));

    fetchProduct();   

    return () => observer.disconnect();

    }, []);

    //      useEffect(() => {
    //     const script = document.createElement("script");
    //     script.type = "module";
    //     script.src = "https://unpkg.com/@splinetool/viewer@1.10.22/build/spline-viewer.js";
    //     document.body.appendChild(script);
    //   }, []);

        // const shoe_track_images = product_collection.map((product) => product.p_image1).filter(Boolean); 

        const handleAccount = () =>{
            navigate('/user_account/profile');
        }

        const handleWishlist = () =>{
            navigate('/user_account/wishlist')
        }

        const handleCart = () =>{
            navigate('/user_cart')
        }

        // const fetchUser = async () =>{
        //     try{
        //         const userID = sessionStorage.setItem("Uid");

        //         if (!userID){
        //             console.error("No User Found");
        //             return;
        //         }

        //         const res = await axios.get(`http://localhost:5000/user_home/${userID}`);
        //         console.log("Fetched User:", res.data);
        //         setUserName(res.data); 
        //     }
        //     catch (err){
        //         console.error("Frontend Error",err);
                
        //     }
        // }

        const handleProductHome = (id) =>{
            navigate(`/product_home/${id}`);
        }

        const handle_complaint = () => {
         navigate("/complaint");
        };

        

        return(
            <div>
                <div className={styles.body}>

                    <div className={styles.navbar}>

                        <div className={styles.search_wrapper}>
                                <input type="text" placeholder="Search For Products, Brands and More" className={styles.the_searchBar} />
                                <button className={styles.search_btn}><CiSearch size={35} color="green" /></button>
                            </div>

                        <span className={styles.the_name} onClick={homeReload}><GiRunningShoe color="green" />EBLS</span>  

                        <div style={{paddingTop:"15px"}}><Dropdown /></div>

                                        
                        <div style={{paddingTop:"5px",display:"flex",marginLeft:"-170px"}}>
                            <span style={{marginLeft:"20px",marginTop:"10px",cursor:"pointer"}} onClick={handleWishlist}><CiHeart size={30} /></span>
                            <span style={{marginLeft:"20px",marginTop:"10px",cursor:"pointer"}} onClick={handleAccount}><BsPersonWorkspace size={30} /></span>
                            <span style={{marginLeft:"20px",marginTop:"10px",cursor:"pointer"}} onClick={handleCart}><TiShoppingCart size={30} /></span>
                        </div>
                    </div>

                    <div className={styles.navbar_2}>
                        <div  className={styles.nav_2_content}>
                            <div>Footwear</div>
                            <div className={styles.the_line}></div>
                        </div>
                        <div  className={styles.nav_2_content}>
                            <div>Brands</div>
                            <div className={styles.the_line}></div>
                        </div>
                        <div  className={styles.nav_2_content}>
                            <div>Blog</div>
                            <div className={styles.the_line}></div>
                        </div>
                        <div  className={styles.nav_2_content}>
                            <div>New Arrivals</div>
                            <div className={styles.the_line}></div>
                        </div>
                        <Link to="/complaint" className={styles.nav_2_content}>
                          <div >Complaints</div>
                          <div className={styles.the_line}></div>
                        </Link>   
                    </div>

                    {/* <div>
                        <spline-viewer url="https://prod.spline.design/vT2I5e0oSHXV2M0N/scene.splinecode" ></spline-viewer>
                    </div> */}

                    

                    {/* <div className={styles.the_popular}>
      {shoe_track_images.length > 0 ? (
        <Carousel
          autoPlay
          infiniteLoop
          interval={2500}
          stopOnHover={true}
          showIndicators={false}
          showArrows={false}
          showStatus={false}
          showThumbs={false}
          centerMode={true}
          centerSlidePercentage={25}
          selectedItem={activeSlide % shoe_track_images.length}
          onChange={(index) => setActiveSlide(index)}
          swipeable
          emulateTouch
          transitionTime={700}
        >
          {shoe_track_images.map((src, i) => {
            const isActive = i === activeSlide;
            return (
              <div
                key={i}
                className={`${styles.slide_container} ${
                  isActive ? styles.active : ""
                }`}
              >
                <motion.img
                  src={`http://localhost:5000${src}`}
                  alt={`shoe-${i}`}
                  className={styles.slide_image}
                  animate={
                    isActive
                      ? {
                          y: [0, -10, 0],
                          scale: [1, 1.05, 1],
                        }
                      : { scale: 0.9, opacity: 0.8 }
                  }
                  transition={{
                    duration: 2,
                    repeat: isActive ? Infinity : 0,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  }}
                  whileHover={
                    isActive
                      ? { scale: 1.1, rotateY: 0 }
                      : { scale: 0.9 }
                  }
                />
              </div>
            );
          })}
        </Carousel>
      ) : (
        <p>Loading carousel...</p>
      )}
    </div> */}
    <div style={{marginTop:"50px"}}>
        <EndlessCarousel/>
    </div>

                    <div className={styles.new_arrival_txt}>Sneaker Launches</div>
                    

                    {/* <div className={styles.new_arrival}>

                        {product_collection.slice(0, 4).map((product, index) => {
                           return (
                            <div 
                             key={index} 
                             className={styles.shoe_cards}
                                              
                             onMouseEnter={() => setHoveredIMG(index)} 
                             onMouseLeave={() => setHoveredIMG(null)}

                            >
                            <div className={styles.card_wrapper}>
                              <img
                               src={`http://localhost:5000${hoveredIMG === index && product.p_image2 ? product.p_image2 : product.p_image1}`}
                                alt={product.p_name}
                                style={{ width: "370px", height:"420px" }} 
                            />
                             </div>
                    </div>
                          );
                       })}
                    </div> */}

                    <div className={styles.new_arrival}>
                       {product_collection.slice(0, 4).map((product, index) => {
                           return (
                            <div className={styles.scroll_content}>
                                <div className={styles.card_wrapper}
                                 key={index} 
                                 onMouseEnter={() => setHoveredIMG(index)} 
                                 onMouseLeave={() => setHoveredIMG(null)}
                                 
                                 onClick={() =>handleProductHome(product._id)}
                                >
                                    <img
                                     src={`http://localhost:5000${hoveredIMG === index && product.p_image2 ? product.p_image2 : product.p_image1}`}
                                     alt={product.p_name}
                                     style={{ width: "400px", height:"430px",
                                        transition: "opacity 0.5s ease-in-out",
                                        transform: hoveredIMG === index ? "scale(.9 )" : "scale(1)",
                                        transition: "transform 0.5s ease-in-out"
                                      }}  
                                    />
                                    <span className={styles.product_category} > {product.p_name} </span>
                                    {/* <span className={styles.product_name} >$  {product.p_price}</span> */}
                                </div>
                            </div>
                          );
                       })}
                    </div>

                    <div className={styles.new_arrival}>
                       {product_collection.slice(4, 8).map((product, index) => {
                           return (
                            <div className={styles.scroll_content_2}>
                                <div className={styles.card_wrapper}
                                 key={index} 
                                 onMouseEnter={() => setHoveredIMG2(index)} 
                                 onMouseLeave={() => setHoveredIMG2(null)}
                                 onClick={() =>handleProductHome(product._id)}
                                >
                                    <img
                                     src={`http://localhost:5000${hoveredIMG2 === index && product.p_image2 ? product.p_image2 : product.p_image1}`}
                                     alt={product.p_name}
                                     style={{ width: "400px", height:"430px",
                                        transform: hoveredIMG2 === index ? "scale(.9)" : "scale(1)",
                                        transition: "transform 0.5s ease-in-out"
                                      }} 
                                    />
                                    <span className={styles.product_category} > {product.p_name} </span>
                                    {/* <span className={styles.product_name} >$    {product.p_price}</span> */}
                                </div>

                            </div>
                          );
                       })}
                    </div>

                    <div className={styles.container_3}>

                        <div className={styles.text_content}>
                            Whats in your Mind  ?
                        </div>

                        <div style={{display:"flex",gap:"150px",marginTop:"20px"}}>
                            <span className={styles.text_content}>Sneakers <div className={styles.the_line}></div></span>
                            <span className={styles.text_content}>Loafers <div className={styles.the_line}></div></span>
                        </div>

                        <div style={{display:"flex",gap:"150px"}}>
                            <span className={styles.text_content}>Formals <div className={styles.the_line}></div></span>
                            <span className={styles.text_content}>Boots <div className={styles.the_line}></div></span>
                            <span className={styles.text_content}>Sandals <div className={styles.the_line}></div></span>
                        </div>

                        <div style={{display:"flex",gap:"150px"}}>
                            <span className={styles.text_content}>Running Shoes <div className={styles.the_line}></div></span>
                            <span className={styles.text_content}>Football/Soccer <div className={styles.the_line}></div></span>
                        </div>

                        <div style={{display:"flex",gap:"100px"}}>
                            <span className={styles.text_content}>Women's Heels and Flats <div className={styles.the_line}></div></span>
                            
                        </div>
                    </div>

                    <div className={styles.container_4}>

                        <Carousel showStatus={false}  showThumbs={false}>

                        {/* <div style={{ display: "flex", justifyContent: "center" }}>

                            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                            <img src="/Jordaney_1.png" className={styles.quater_images} />
                            <img src="/Jordaney_2.png" className={styles.quater_images} />
                            </div>

                            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                                <img src="/Jordaney_3.png" className={styles.quater_images_2} />
                                <img src="/Jordaney_4.png" className={styles.quater_images_2} />
                            </div>

                        </div> */}

                        <div>
                            <div>
                                <img src="/Jodan_blue_1.png" className={styles.quater_images}/>
                                <img src="/Jordan_blue_2.png" className={styles.quater_images_2}/>
                            </div>
                        </div>

                        <div>
                            <div>
                                <img src="/Jodan_blue_1.png" className={styles.quater_images}/>
                                <img src="/Jordan_blue_2.png" className={styles.quater_images_2}/>
                            </div>
                        </div>

                        </Carousel>
                    </div>
                    
                    <div style={{marginTop:"40px"}}>
                        <Footer />
                    </div>

                </div>
            </div>
        )
    }

    export default UserHome