import { useSelector, useDispatch } from 'react-redux';
import { buyCake } from '../redux/cakes/cakeActions.js';

export const CakeContainer = () => {

  const numOfCakes = useSelector((state) => state.cake.numOfCakes);

  const dispatch = useDispatch();  // returns a reference to the dispatch function from the Redux store. You can use it to dispatch actions as needed.

  return (
    <>
      <h2>Number of cakes - {numOfCakes}</h2>
      <button onClick={() => dispatch(buyCake())}>
        Buy Cake
      </button>
    </>
  );
};
