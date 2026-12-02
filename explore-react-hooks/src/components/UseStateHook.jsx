import React, {useState} from "react";

export const UseStateHook = () => {

  const [count, setCount] = useState(0);

  // Object use case
  const [name,  setName]  = useState({
    firstName: "Abhinaw",
    lastName:  "Bhagat"
  });

  // Array use case
  const [items, setItems] = useState([]);

  const handleClick = () => {
    setCount(prevCount =>  prevCount + 1);
  }

  return (
    <>
      <h2>Count: {count}</h2>
      <button type={"button"} onClick={handleClick}>Click</button>
      <button type={"button"} onClick={() => setCount(0)}>Reset</button>
      <button type={"button"} onClick={() => setCount(prevCount => prevCount + 1)}> Incr-Count   </button>
      <button type={"button"} onClick={() => setCount(prevCount => prevCount - 1)}> Dcr-Count    </button>
      <button type={"button"} onClick={() => setCount(prevCount => prevCount + 5)}> Incr-CountBy5</button>

      <br/><br/><br/><br/><br/>

      <form>
        <input type={"text"} value={name.firstName} onChange={(e) => setName({...name, firstName: e.target.value})}/>
        <input type={"text"} value={name.lastName}  onChange={(e) => setName({...name, lastName:  e.target.value})}/>
        <h2>First Name: {name.firstName}</h2>
        <h2>Last  Name: {name.lastName}</h2>
        <h3>{JSON.stringify(name)}</h3>
      </form>

      <br/><br/><br/><br/><br/>

      <h3>Item Details</h3>
      <button type={"button"} onClick={() => setItems([...items, {id: items.length, value: Math.floor(Math.random() * 10) + 1}])}>Add Item</button>
      <ul>
        {items.map(item => (<li key={item.id}>{item.value}</li>))}
      </ul>
    </>
  )
}
