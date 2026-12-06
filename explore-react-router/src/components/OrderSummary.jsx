import {useNavigate} from "react-router-dom";

export const OrderSummary = () => {

  const navigate = useNavigate();

  return (
    <>
      <p>Order Confirmed!</p>
      <button onClick={() => navigate('/')}>Back</button>
      <button onClick={() => navigate(-1)}>Go Back</button> {/*-1 means go back to the previous page*/}
    </>
  )
}