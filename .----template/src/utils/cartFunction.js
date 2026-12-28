// ................-------------. Add to cart-----------------...............................
import cart from "../data/cart.js";
import products from "../data/products.js";
import coupons from "../data/coupons.js";
function AddToCart(productID)
{
    let check = products.find((product)=>{
product.id===productID
    } );
    let avalible = cart.find(value=>{value.id=== products.id;});
    if(check){
        if(avalible===true)
        {
            avalible.quantity++;
        }
        else{
        cart.push({...check,quantity:1});
         }
    }
}
// ................----------..Remove from cart......----------------..................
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
//  ------------Get Cart Total(kitni products with quantities ka baad total)..................
function GetCartTotal(){
let total = cart.reduce((sum,value)=>{
    return sum +(value.price*value.quantity);
},0);
return total;
}
// --------------------------------clear cart-----------------------------------
function ClearCart(){
cart.splice(0,cart.length);
}
// .......................Get Cart COunt(Total products ki quantity count krna)--------------------------------
function GetCartCount(){
let CartCount= cart.reduce((sum,value)=>{
        return sum+value.quantity;
},0);
return CartCount;
}
// ---------Get Cart Items--------------------------
function GetCartItems(){
let view= cart.map(value=>{ return value;});
return view;
}
//-------------------- Apply Coupon VAlidate Function----------------------
function ApplyCoupon(search){
let check = coupons.find(value=>{value.code===search});
if(check)
{
    return coupons;
}
else {
    return 0;
}
}
// --------------------Calculate Discount Amount(ya btata ha k total ma sa kitna paisa cut huna ha)------------
function CalculateDiscountAmount(total,discount){
let amount= (total*discount)/100;
return amount;
}
// --------------------Get Final Total-------------------
function GetFinalTotal(total,discountAmmount){
    let FinalTotal=total-discountAmmount;
    return FinalTotal;
}
// -------------------IsEmptyCart--------------------------
function IsEmptyCart(){
    if (cart.length<=0){
        return true;
    }
    else {return false;}
}
//  ------------------------Get Product Quantity--------------------------
function GetProductQuantity(productID){
let quantityCheck=cart.find(value=>{value.id===productID});
if(quantityCheck){
 return quantityCheck.quantity; 
}
else {
    console.log("empty cart");
    return 0;
}
}
// ----------------is product in cart-----------------------------
function IsProductInCart(productID){
    let productCheck= cart.some((value)=>{value.id===productID});
    return productCheck;
}

// ==============================EXPORTS==========================================
export default AddToCart;
export { RemoveFromCart };
export {GetCartTotal};
export {ClearCart};
export {GetCartCount};
export {GetCartItems};
export {ApplyCoupon};
export {CalculateDiscountAmount};
export {GetFinalTotal};
export {IsEmptyCart};
export { GetProductQuantity};
export {IsProductInCart};
