import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const DropdownContext = createContext();

export const DropdownProvider = ({ children }) =>{
    const navigate = useNavigate();
    const [dropShow,setDropShow] = useState(false);

    const handleDropdown = (value) =>{
            setDropShow(false);
        
            switch (value) {
                case "profile" : navigate("/user_account/profile");
                break;

                case "wishlist" : navigate("/user_account/wishlist");
                break;

                case "orders" : navigate("/user_account/orders/:Booking_ID");
                break;

                case "cart" : navigate("/user_cart");
                break;

                default: break;
            }  
        };
        return(
            <DropdownContext.Provider value={{dropShow, setDropShow, handleDropdown}}>
                {children}
            </DropdownContext.Provider>
        )
}