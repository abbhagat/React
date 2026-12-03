import {createContext} from "react";

export const UserContext = createContext({
  name: "Guest",
  role: "Guest",
  isLoggedIn: false
});