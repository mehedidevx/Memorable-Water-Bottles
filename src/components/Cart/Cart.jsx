import React from 'react';
import './Cart.css';
const Cart = ({cartItem, handleRemoveFromCart}) => {
    console.log(cartItem);
    return (
        <div >
            <h3>Cart: {cartItem.name}</h3>
            <img className='image' src={cartItem.img} alt="" />
            <button onClick={()=>handleRemoveFromCart(cartItem.id)}>X</button>
        </div>
    );
};

export default Cart;