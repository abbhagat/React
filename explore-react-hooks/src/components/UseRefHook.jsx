import React, {useEffect, useState, useRef} from 'react';

export const UseRefHook = () => {

  const inputRef = useRef(null);

  const [timer, setTimer] = useState(0);
  const intervalRef = useRef(null);


  useEffect(() => {
    inputRef.current.focus();
    intervalRef.current = setInterval(() => {
      setTimer((prevTimer) => prevTimer + 1);
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <>
      <input id="input" ref={inputRef} type="text" placeholder="Focus me on load" />
      <p>Hook Timer: {timer} seconds</p>
      <button onClick={() => clearInterval(intervalRef.current)}>Clear Hook Timer</button>
    </>
  )
}
