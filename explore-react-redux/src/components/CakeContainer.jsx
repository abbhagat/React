import { useSelector, useDispatch } from 'react-redux';
import { buyCake } from '../redux/cakes/cakeActions.js';

export const CakeContainer = () => {

  const numOfCakes = useSelector((state) => state.numOfCakes);

  const dispatch = useDispatch();

  return (
    <>
      <h2>Number of cakes - {numOfCakes}</h2>
      <button onClick={() => dispatch(buyCake())}>
        Buy Cake
      </button>
    </>
  );
};
