import useCart from "../context/CartContext";
import addCart from "../context/CartContext"
const PRODUCTS=[
    {id:1,name:"Laptop"},
    {id:2,name:"Mobile"},
    {id:3,name:"USB C Type"},
    {id:4,name:"Mouse"}
];
export default function Products(){
    const{useCart}=useCart();
    return (
        <div>
            <h3>Products</h3>       
            {PRODUCTS.map((p)=>(
                <div key={p.id} style={{marginBottom:'8px'}} >
                    {p.name}{" "}
                    <button onClick={()=>addCart}>Add Cart</button>
                </div>
            ))
            }
        </div>
    );

}