import {useAuth} from "./Auth.jsx";

export const Profile = () => {

  const auth = useAuth();

  const handleLogout = () => {
    auth.logout();
  }

  return (
    <>
      <p>Welcome {auth.user}</p>
      <button onClick={handleLogout}>Logout</button>
    </>
  )
}