import {NavLink} from "react-router-dom";

export const NavBar = () => {

  const navLinkStyles = ({isActive}) => {
    return {
      fontWeight:     isActive ? 'bold' : 'normal',
      textDecoration: isActive ? 'none' : 'underline',
      color:          isActive ? 'red'  : 'blue'
    }
  }

  return (
    <>
      <nav>
        <NavLink style={navLinkStyles} to="/">Home</NavLink>
        <NavLink style={navLinkStyles} to="/about">About</NavLink>
        <NavLink style={navLinkStyles} to="/products">Products</NavLink>
        <NavLink style={navLinkStyles} to="/users">Users</NavLink>
      </nav>
    </>
  )
}
