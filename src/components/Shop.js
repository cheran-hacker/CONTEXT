import useCart from "../context/CartContext";
import CartView from "./CartView";
import Products from "./Products";
import {useState} from "react"
export default function Shop(){
    const[view,setView]=useState("products");
    const{cart} =useCart();
    return(
        <div>
            <button onClick={()=>setView("products")}>Products</button>
            <button onClick={()=>setView("cart")}>Cart({cart.length})</button>
            {view==="products" ?<Products/>:<CartView/>}
                 </div>
    );
}