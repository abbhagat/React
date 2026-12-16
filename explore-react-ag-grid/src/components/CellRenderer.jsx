import {useCallback} from "react";

export const CellRenderer = (props) => {

  // const onDollar = useCallback(() => window.alert('Dollar ' + props.value), []);
  const onAt     = useCallback(() => window.alert('@ ' + props.value), []);
  return (
    <>
      {/*<button onClick={onDollar}>$</button>*/}
      <button onClick={onAt}>{props.buttonText}</button>
      {props.value}
    </>
  )
}
