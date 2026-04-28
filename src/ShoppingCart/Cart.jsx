import SingleProduct from "./SingleProduct";

function Cart({cart,setCart})
{
    return (<>
    {cart.map((product)=>{

        return <SingleProduct      product={product} cart={cart} setCart={setCart}></SingleProduct>
    })}
    </>)
}
export default Cart;