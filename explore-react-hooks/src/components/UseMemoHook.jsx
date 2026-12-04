import React, {useMemo, useState} from 'react';

export const UseMemoHook = () => {

  const [counterOne, setCounterOne] = useState(0);
  const [counterTwo, setCounterTwo] = useState(0);

  const incrementCounterOne = () => {
    setCounterOne(counterOne + 1);
  }

  const incrementCounterTwo = () => {
    setCounterTwo(counterTwo + 1);
  }

  const isEven = useMemo(() => {
    console.log('Calculating isEven...');
    let i = 0;
    while (i < 2000000000) i++;
    return counterOne % 2 === 0;
  }, [counterOne]);

  return (
    <>
      <div>
        <button onClick={incrementCounterOne}>Counter One - {counterOne}</button>
        <span> {isEven ? 'Even' : 'Odd'}</span>
      </div>
      <div>
        <button onClick={incrementCounterTwo}>Counter Two - {counterTwo}</button>
      </div>
    </>
  )
}
