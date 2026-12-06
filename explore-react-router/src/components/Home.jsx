import React from 'react';
import {useNavigate} from "react-router-dom";

export const Home = () => {

  const navigate = useNavigate();

  return (
    <>
      <p>Home Page</p>
      <button onClick={() => navigate('order-summary')}>Place Order</button>
      <button onClick={() => navigate('order-summary', {replace: true})}>Place Order With Clearing History</button>
    </>
  )
}