import React, {useReducer} from 'react';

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

const initialState2 = {
  firstCounter: 0,
  secondCounter: 0
}

const reducer2 = (state, action) => { // based on action type, the reducer will perform the corresponding operation on the state
  switch (action.type) {
    case 'incr':
      return {...state, firstCounter: state.firstCounter + action.value};
    case 'decr':
      return {...state, firstCounter: state.firstCounter - action.value};
    case 'incr2':
      return {...state, secondCounter: state.secondCounter + action.value};
    case 'decr2':
      return {...state, secondCounter: state.secondCounter - action.value};
    case 'reset':
      return initialState2;
    default:
      return state;
  }
}

export const UserReducerHook = () => {

  const [count, dispatch]   = useReducer(reducer, initialState);  // count is the current state, dispatch is a function to send actions to the reducer
                                                                 // count is the entire state, not just a part of it. The reducer function will return the new state based on the action dispatched.
  const [count3, dispatch3] = useReducer(reducer, initialState);
  const [count2, dispatch2] = useReducer(reducer2, initialState2);

  return (
    <>
      <h2>useReducerHook  - Count : {count}</h2>
      <button onClick={() => dispatch('incr')}>Incr</button>
      <button onClick={() => dispatch('decr')}>Decr</button>
      <button onClick={() => dispatch('reset')}>Reset</button>
      <br/><br/>
      <h2>useReducerHook  - Count3 : {count3}</h2>
      <button onClick={() => dispatch3('incr')}>Incr</button>
      <button onClick={() => dispatch3('decr')}>Decr</button>
      <button onClick={() => dispatch3('reset')}>Reset</button>
      <br/><br/>
      <h2>useReducerHook with Object State</h2>
      First  Counter : {count2.firstCounter}
      <br/>
      Second Counter : {count2.secondCounter}
      <button onClick={() => dispatch2({type: 'incr', value: 1})}>Incr</button>
      <button onClick={() => dispatch2({type: 'decr', value: 1})}>Decr</button>
      <button onClick={() => dispatch2({type: 'incr', value: 5})}>Incr5</button>
      <button onClick={() => dispatch2({type: 'decr', value: 5})}>Decr5</button>
      <button onClick={() => dispatch2({type: 'incr2', value: 2})}>Incr2</button>
      <button onClick={() => dispatch2({type: 'decr2', value: 2})}>Decr2</button>
      <button onClick={() => dispatch2({type: 'reset'})}>Reset</button>
    </>
  )
}
