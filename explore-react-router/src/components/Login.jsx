import React, {useState} from 'react';
import {useAuth} from "./Auth.jsx";
import {useNavigate} from "react-router-dom";

export const Login = () => {

  const [user, setUser] = useState('')
  const auth = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    auth.login(user);
    navigate('/');
  }

  return (
    <>
      <label htmlFor="username">Username: </label>
      <input type="text" id="username" value={user} onChange={(e) => setUser(e.target.value)} />
      <button onClick={() => handleLogin}>Login</button>
    </>
  )
}
