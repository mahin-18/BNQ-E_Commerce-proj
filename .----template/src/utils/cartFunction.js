// Add to cart
import cart from "../data/cart.js";
import products from "../data/products.js";
function AddToCart(productID)
{
    let check = products.find((product)=>{
product.id===productID
    } );
    if(check){
        cart.push(check);
    }
    else
    {
        console.log("item not found");
    }
}
function RemoveFromCart(productID){
    let index=cart.findIndex((product)=>{
        product.id===productID;});
if (index!==-1){
    cart.splice(index,1);
}
else {
    console.log("item not found");
}
    }

export default AddToCart;
export { RemoveFromCart };