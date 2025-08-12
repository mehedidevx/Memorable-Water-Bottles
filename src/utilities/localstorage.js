
const getCartFromLocalStorage = () => {
   const storedCartString = localStorage.getItem('cart');
   if(storedCartString){
         const storedCart = JSON.parse(storedCartString);
         return storedCart;
   }
    return [];
}
const saveCartToLocalStorage = cart =>{
    const cartString = JSON.stringify(cart);
    localStorage.setItem('cart', cartString);
}


const addItemToCart = id =>{
    const cart = getCartFromLocalStorage();
  const newCart = [...cart, id];

    saveCartToLocalStorage(newCart);

}


const removeFromLocalStorage = id =>{
    const storedCart = getCartFromLocalStorage();
    const remainingCart = storedCart.filter(item => item !== id);
    saveCartToLocalStorage(remainingCart);
}

export {
    getCartFromLocalStorage as getStoreCart, saveCartToLocalStorage 
    , addItemToCart as addToStoredCart,
    removeFromLocalStorage as removeFromCart} 
    ;