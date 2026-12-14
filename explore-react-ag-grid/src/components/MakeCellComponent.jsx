import React from "react";

export const MakeCellComponent = (props) => {
  return (
    <>
      <button onClick={() => window.alert("Action !")}>+</button>
      {props.value}
    </>
  )
}