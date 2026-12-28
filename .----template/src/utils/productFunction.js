import products from '../data/products.js';
// -------------search product------------------
function searchProduct(searchText){
    let text= searchText.toLowerCase().trim();
    let search =products.find(value=>{value.name===text;});
    if (search){
return search;
    }
}
// -------------get product by ID--------------------
function getProductById(searchID){
    let product= products.find(value=>{return value.id===searchID});
    return product;
}
//------------------- sort product by price-----------------
function sortProductByPrice(){
    let sorted= [...products].sort((a,b)=> {return a.price-b.price});
    return sorted;
}
function sortProductByCatageory(){
    let sorted= [...products].sort((a,b)=>{a.catageory.localeCompare(b.catageory)});
    return sorted;
}
function GetProductNames(){
    let names=products.map(values=>{return values.name});
    return names;
}
function productCount(){
    return products.length;
}
export {searchProduct};
export {getProductById};
export {sortProductByPrice};
export {sortProductByCatageory};
export {GetProductNames};
export {productCount};

