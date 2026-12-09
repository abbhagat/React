import './App.css'
import {ReduxDemo} from "./components/ReduxDemo";
import {AsyncActions} from "./components/AsyncActions";
import {CakeContainer} from "./components/CakeContainer";
import {Provider} from "react-redux";
import {store} from "./redux/store";

function App() {

  return (
    <Provider store={store}>
    <>
      <CakeContainer/>
      <ReduxDemo/>
      <AsyncActions/>
    </>
    </Provider>
  )
}

export default App
