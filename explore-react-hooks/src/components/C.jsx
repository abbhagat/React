import {useContext} from "react";
import {UserContext} from "./UserContext.jsx";
import {D} from "./D.jsx";

export const C = () => {
  const user = useContext(UserContext);
  return (
    <>
      <p>Welcome, {user.name}</p>
      <D/>
    </>
  )
}