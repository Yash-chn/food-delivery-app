import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { addToCart, getCartData, removeQtyFromCart } from "../Service/CartService";

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {

    const [foodList, setFoodList] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [token, setToken] = useState(localStorage.getItem("token") || "");

    const increaseQty = async (foodId) => {
         setQuantities((prev) => ({...prev, [foodId]: (prev[foodId] || 0)+1}));
         await addToCart(foodId, token);
    };

    const decreaseQty = async (foodId) => {
        setQuantities((prev) => ({...prev, [foodId]: prev[foodId] > 0 ? prev[foodId] -1 : 0}));
        await removeQtyFromCart(foodId, token);
    };

    const fetchFoodList = async () => {
        try {
            const response = await axios.get("http://localhost:8080/api/foods");
            setFoodList(response.data);
        } catch (error) {
            console.log("ERROR:", error);
        }
    };

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();
            const storedToken = localStorage.getItem("token");
            if (storedToken) {
                setToken(storedToken);
                await loadCartData(storedToken);
            }
        }
        loadData();
    }, []);

    const removeFromCart = (foodId) => {
        setQuantities((prevQuantities) => {
            const updatedQuantities = {...prevQuantities};
            delete updatedQuantities[foodId];
            return updatedQuantities;
        })
    }

    const loadCartData = async (tkn) => {
        const items = await getCartData(tkn || token);
        setQuantities(items || {});
    }

    const contextValue = {
        foodList,
        increaseQty, 
        decreaseQty,
        quantities,
        removeFromCart,
        token,
        setToken,
        setQuantities,
        loadCartData,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};