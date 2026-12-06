import './App.css'
import {Route, Routes} from "react-router-dom";
import {Home} from "./components/Home.jsx";
import {About} from "./components/About.jsx";
import {NavBar} from "./components/NavBar";

function App() {

  return (
    <>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="about" element={<About/>} />
      </Routes>
    </>
  )
}

export default App
