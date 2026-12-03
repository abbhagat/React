import React, {useEffect, useState} from 'react'

export const UseEffectHook = () => {

  const [count, setCount]     = useState(0);
  const [x, setX]             = useState(0);
  const [y, setY]             = useState(0);
  const [name, setName]       = useState('');
  const [display, setDisplay] = useState(true);

  const handleMouseMove = (e) => {
    console.log('Mouse Event');
    setX(e.clientX);
    setY(e.clientY);
  }

  // Called after every render or re-render of the component
  useEffect(() => {
    document.title = `You clicked ${count} times`;
    console.log('useEffect called');
  }, [count]); // Dependency array, effect will run only when 'count' changes

  useEffect(() => {
    console.log('Mouse Event Listener inside useEffect Hook');
    window.addEventListener('mousemove', handleMouseMove);
    // Cleanup function to remove the event listener when the component unmounts or before the next effect runs
    return () => {
      console.log('Component unmounted');
      window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [display]);

  return (
    <>
      {count}
      <button type={"button"} onClick={() => setDisplay(!display)}>Toggle Display</button>
      {display && `Effect-Hook -> X Position: ${x} Y Position: ${y}`}
      <input type={"text"} value={name} onChange={(e) => setName(e.target.value)}/>
      <button type={"button"} onClick={() => setCount(prevCount => prevCount + 1)}>Click {count} times</button>
    </>
  )
}
