import React, {useContext} from 'react'
import {B} from "./B.jsx";
import {CountContext} from "./UserReducerHook_Global.jsx";

export const A = () => {
  const countContext = useContext(CountContext);
  return (
    <>
      {/*<h2>Global useReducerHook in Component A - Count : {countContext.count}</h2>*/}
      <button onClick={() => countContext.dispatch('incr')}>Incr</button>
      <button onClick={() => countContext.dispatch('decr')}>Decr</button>
      <button onClick={() => countContext.dispatch('reset')}>Reset</button>
      <br/><br/>
      <B/>
    </>
  )
}