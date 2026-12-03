import {useContext} from "react";
import {UserContext} from "./UserContext.jsx";

export const C = () => {
  const user = useContext(UserContext);
  return (
    <>
      <p>Welcome, {user.name}</p>
    </>
  )
}