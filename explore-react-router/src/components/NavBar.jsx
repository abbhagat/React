import {NavLink} from "react-router-dom";
import {useAuth} from "./Auth.jsx";

export const NavBar = () => {

  const navLinkStyles = ({isActive}) => {
    return {
      fontWeight:     isActive ? 'bold' : 'normal',
      textDecoration: isActive ? 'none' : 'underline',
      color:          isActive ? 'red'  : 'blue'
    }
  }

  const auth = useAuth();

  return (
    <>
      <nav>
        <NavLink style={navLinkStyles} to="/">Home</NavLink>
        <NavLink style={navLinkStyles} to="/about">About</NavLink>
        <NavLink style={navLinkStyles} to="/products">Products</NavLink>
        <NavLink style={navLinkStyles} to="/users">Users</NavLink>
        <NavLink style={navLinkStyles} to="/profile">Profile</NavLink>
      </nav>
      {
        auth.user ? (<button onClick={auth.logout}>Logout</button>) : (<NavLink style={navLinkStyles} to="/login">Login</NavLink>)
      }
    </>
  )
}
