import {useRef} from "react";

export const WastedRenderer = (props) => {
  const renderCountRef = useRef(1);
  return (
    <>
      <b>({renderCountRef.current++})</b>{props.value}
    </>
  )
}