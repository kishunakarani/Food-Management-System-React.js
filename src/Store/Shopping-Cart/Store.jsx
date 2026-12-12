import { configureStore } from "@reduxjs/toolkit"; 
import cartSlice from "../Shopping-Cart/CartSlice"
import cartSliceUi from "../Shopping-Cart/CartSliceUi"; 

const store = configureStore({
     reducer: { 
        cart: cartSlice.reducer, 
        cartUi: cartSliceUi.reducer 
    } })
    
export default store;