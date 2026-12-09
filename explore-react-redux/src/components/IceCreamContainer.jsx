import {useDispatch, useSelector} from "react-redux";
import {buyIceCream} from "../redux/icecream/iceCreamActions.js";

export const IceCreamContainer = () => {
  const numOfIceCreams = useSelector((state) => state.iceCream.numOfIceCreams);

  const dispatch = useDispatch();  // returns a reference to the dispatch function from the Redux store. You can use it to dispatch actions as needed.

  return (
    <>
      <h2>Number of IceCream - {numOfIceCreams}</h2>
      <button onClick={() => dispatch(buyIceCream())}>
        Buy IceCream
      </button>
    </>
  );
}
