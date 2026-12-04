import React, {useCallback, useState} from 'react'
import {Title} from "./Title.jsx";
import {Count} from "./Count.jsx";
import {Button} from "./Button.jsx";

export const UseCallBackHook = () => {

  const [age, setAge] = useState(25);
  const [salary, setSalary] = React.useState(50000);

  const incrementAge = useCallback(() => {
    setAge(age + 1);
  }, [age]);

  const incrementSalary = useCallback(() => {
    setSalary(salary + 1000);
  }, [salary]);

  return (
    <>
      <Title />
      <Count text="Age" count={age} />
      <Button handleClick={incrementAge}>Increment Age</Button>
      <Count text="Salary" count={salary} />
      <Button handleClick={incrementSalary}>Increment Salary</Button>
    </>
  )
}