import {combineReducers, createStore} from "redux";
import * as redux from "redux";
import { createLogger } from 'redux-logger';

const BUY_CAKE = "BUY_CAKE";
const BUY_ICECREAM = "BUY_ICECREAM";

const initialCakeState = {
  numOfCakes: 10
}

const initialIceCreamState = {
  numOfIceCreams: 20
}

function buyCake() {
  return {
    type: BUY_CAKE,
    info: "First redux action"
  }
}

function buyIceCream() {
  return {
    type: BUY_ICECREAM,
    info: "Second redux action"
  }
}

const cakeReducer = (state = initialCakeState, action) => {
  switch (action.type) {
    case 'BUY_CAKE':
      return {
        ...state,
        numOfCakes: state.numOfCakes - 1
      }
    default:
      return state
  }
}

const iceCreamReducer = (state = initialIceCreamState, action) => {
  switch (action.type) {
    case 'BUY_ICECREAM':
      return {
        ...state,
        numOfIceCreams: state.numOfIceCreams - 1
      }
    default:
      return state
  }
}

export const ReduxDemo = () => {

  // Combine reducers
  const rootReducer = combineReducers({
    cake: cakeReducer,
    iceCream: iceCreamReducer
  });

  const logger = createLogger();
  const applyMiddleware = redux.applyMiddleware;

  const store = createStore(rootReducer, applyMiddleware(logger));

  console.log("Initial state", store.getState());
  // const unsubscribe = store.subscribe(() => console.log("Updated state", store.getState()));
  const unsubscribe = store.subscribe(() => {});
  store.dispatch(buyCake());
  store.dispatch(buyCake());
  store.dispatch(buyCake());
  store.dispatch(buyIceCream());
  store.dispatch(buyIceCream());
  unsubscribe();

  return (
    <>
      <p>React Redux Demo</p>
    </>
  )
}
