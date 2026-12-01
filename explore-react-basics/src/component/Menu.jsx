import React from 'react';
import {MenuItem} from "./MenuItem.jsx";

export const Menu = () => {

  const handleOrder = (itemName, price) => {
    alert(`You have ordered ${itemName} for $${price}`);
  };


  return (
    <div>
      <h2>Our Menu</h2>
      <MenuItem name="Pizza"  price={10} onOrder={handleOrder}/>
      <MenuItem name="Burger" price={5}  onOrder={handleOrder}/>
      <MenuItem name="Pasta"  price={8}  onOrder={handleOrder}/>
    </div>
  );
};
