import {UserContext} from "./components/UserContext.jsx";
import {UseContextHook} from "./components/UseContextHook";
import {UseEffectHook} from "./components/UseEffectHook.jsx";
import {UseStateHook} from "./components/UseStateHook.jsx";
import {UserReducerHook} from "./components/UserReducerHook";
import {UserReducerHook_Global} from "./components/UserReducerHook_Global.jsx";
import {UseCallBackHook} from "./components/UseCallBackHook.jsx";
import {UseMemoHook} from "./components/UseMemoHook";
import {UseRefHook} from "./components/UseRefHook";

function App() {

  const user = {
    name: "John Doe",
    role: "Admin",
    isLoggedIn: true
  };

  return (
    <UserContext value={user}>
      <>
        <UseRefHook/>
        {/*<UseMemoHook/>*/}
        {/*<UseCallBackHook/>*/}
        {/*<UserReducerHook_Global/>*/}
        {/*<UserReducerHook/>*/}
        {/*<UseContextHook/>*/}
        {/*<UseEffectHook/>*/}
        {/*<UseStateHook/>*/}
      </>
    </UserContext>
  );
}

export default App
