import React, { use, useRef, useState } from 'react';
import styles from './Footer.module.css';
import { FaFacebookSquare, FaWhatsappSquare, FaYoutubeSquare } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";

const Footer = () => {
    const [sign,setSign] = useState(false);
    const [mailValue,setMailValue] = useState("");

    const handleSignUp = () =>{
        setSign(true)
    }

    const handlereset = () =>{
        setSign(false);
        setMailValue("")
    }
  return (
    <div>
        <div className={styles.body}>
      
                <div className={styles.signUpHeadText} >SignUp to become a New Seller </div>

            <div className={styles.signUpWrapper}>   
                <input type='text' placeholder='EMAIL' className={styles.searchBar} onChange={(e) => { setMailValue(e.target.value); handleSignUp(); }} value={mailValue} />
                {
                    sign &&
                        <div className={styles.searchWrapper}>
                            <button className={styles.signBTN} onClick={handlereset}>Cancel</button> <button className={styles.signBTN}>SignUP</button>
                        </div>
                }   
            </div>  

            <div className={styles.detailsContainer} >

                <div className={styles.smallContainer}>
                    <div className={styles.contents} >ABOUT US <div className={styles.the_line}></div> </div>
                    <div className={styles.contents} >CONTACT US <div className={styles.the_line}></div> </div>
                    <div className={styles.contents} >LOCATE US <div className={styles.the_line}></div> </div>
                    <div className={styles.contents} >MAGAZINE <div className={styles.the_line}></div> </div>
                </div>

                <div className={styles.smallContainer}>
                    <div className={styles.contents} >SHIPPING INFORMATION <div className={styles.the_line}></div> </div>
                    <div className={styles.contents} >RETURN & EXCHANGE <div className={styles.the_line}></div> </div>
                    <div className={styles.contents} >LEGAL <div className={styles.the_line}></div> </div>
                    <div className={styles.contents} >CAREERS <div className={styles.the_line}></div> </div>
                </div>

                <div className={styles.smallContainer}>
                    <div className={styles.app_logos} >
                        <FaFacebookSquare color='blue' size={30} />
                        <FaSquareInstagram color='red' size={30} /> 
                        <FaWhatsappSquare color='green' size={30} />
                        <FaYoutubeSquare color='red' size={30} />
                    </div>
                </div>


            </div>

        </div>
    </div>
  )
}

export default Footer