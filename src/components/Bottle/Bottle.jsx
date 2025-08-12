import React from 'react';
import './Bottle.css';
const Bottle = ({bottle, handleAddToCart}) => {
    return (
        <div className='card'>
            <img className='img' src={bottle.img} alt="" />
            <h3>{bottle.name} </h3>
            <p>${bottle.price}</p>
            <p>Available: {bottle.stock}</p>
            <p>seller: {bottle.seller}</p>
            <button onClick={()=> handleAddToCart(bottle)} className='btn'>Buy Now</button>
        </div>
    );
};

export default Bottle;