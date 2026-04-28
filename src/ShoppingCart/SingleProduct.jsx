function SingleProduct({product,cart,setCart})
{


    var addProductToCart=(product)=>{
        setCart([...cart,product]);
    }
    var removeProduct=(product)=>{
        var balance=<cart className="filter"></cart>
    }

    return (
        <div className="card">
                    <h5>Id :{product.id}</h5>
                    <h5>Name :{product.name}</h5>
                    <h5>Price : {product.price}</h5>
                    <img src={product.image} alt="not found" width="200px"></img>
                    <button onClick={()=>{addProductToCart(product)}}>Add product to Cart</button>
                    <button onClick={()=>{removeProduct(product)}}>🗑️</button>
                </div>
    )
}
export default SingleProduct