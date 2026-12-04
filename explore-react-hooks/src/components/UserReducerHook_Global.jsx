import React, {useReducer} from 'react';
import {A} from "./A.jsx";

const initialState = 0;

const reducer = (state, action) => { // based on action type, the reducer will perform the corresponding operation on the state
  switch (action) {
    case 'incr':
      return state + 1;
    case 'decr':
      return state - 1;
    case 'reset':
      return initialState;
    default:
      return state;
  }
}

export const CountContext = React.createContext(); // create a context to share the state and dispatch function across components

export const UserReducerHook_Global = () => {

  const [count, dispatch] = React.useReducer(reducer, initialState);  // count is the current state, dispatch is a function to send actions to the reducer

  return (
    <>
      <CountContext value={{count, dispatch}}>
      <h2>Global UseReducerHook - Count : {count}</h2>
        <A/>
      </CountContext>
    </>
  )
}
