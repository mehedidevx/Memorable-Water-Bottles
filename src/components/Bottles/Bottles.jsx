import React, { use, useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./Bottles.css";
import Cart from "../Cart/Cart";
import { addToStoredCart, getStoreCart, removeFromCart } from "../../utilities/localstorage";

const Bottles = ({ bottlesPromise }) => {
  const [cart, setCart] = useState([]);
  const bottles = use(bottlesPromise);
  console.log(bottles);

  useEffect(() => {
    const storedCartIds = getStoreCart();
    for(const id of storedCartIds){
        const cartBottle = bottles.find(bottle => bottle.id === id);
        if(cartBottle){
            setCart(prev => [...prev, cartBottle]);
        }
    }
  }, [bottles]);

  const handleAddToCart = (bottle) => {
    console.log("bottle added to cart", bottle);
    const newCart = [...cart, bottle];
    setCart(newCart);

    addToStoredCart(bottle.id);
  };
  const handleRemoveFromCart = id =>{
      console.log('remove from cart', id);
      const remaining = cart.filter(cartItem => cartItem.id !== id);
      setCart(remaining);
      removeFromCart(id);
  }
  return (
    <div className="bottles-container">
      <h3>Bottle: {bottles.length}</h3>
      <p>Added to Cart: {cart.length}</p>
      <div style={{ display: "flex", gap: "20px" }}>
        <div className="bottle-container">
          {bottles.map((bottle) => (
            <Bottle
              handleAddToCart={handleAddToCart}
              key={bottle.id}
              bottle={bottle}
            ></Bottle>
          ))}
        </div>
        <div>
          {cart.map((cartItem) => (
            <Cart handleRemoveFromCart={handleRemoveFromCart}   cartItem={cartItem}  ></Cart>
           
          ))}
        </div>
      </div>
    </div>
  );
};

export default Bottles;
