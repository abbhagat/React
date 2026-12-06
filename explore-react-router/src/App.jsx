import React from "react";
import './App.css'
import {Route, Routes} from "react-router-dom";
import {Home} from "./components/Home.jsx";
import {NavBar} from "./components/NavBar";
import {OrderSummary} from "./components/OrderSummary.jsx";
import {NoMatch} from "./components/NoMatch.jsx";
import {Products} from "./components/Products";
import {FeaturedProducts} from "./components/FeaturedProducts.jsx";
import {NewProducts} from "./components/NewProducts.jsx";
import {Users} from "./components/Users";
import {UserDetails} from "./components/UserDetails.jsx";
import {Admin} from "./components/Admin";
import {Profile} from "./components/Profile";
import {AuthProvider} from "./components/Auth";
import {Login} from "./components/Login";
const About = React.lazy(() => import("./components/About.jsx"));

function App() {

  return (
    <>
      <AuthProvider>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="about" element={
          <React.Suspense fallback="Loading...">
          <About/>
          </React.Suspense>
        } />
        <Route path="order-summary" element={<OrderSummary/>} />
        <Route path="products" element={<Products/>}>
          <Route index element={<FeaturedProducts/>} />
          <Route path="featured" element={<FeaturedProducts/>} />
          <Route path="new" element={<NewProducts/>} />
        </Route>
        <Route path="users" element={<Users/>}>
        <Route path=":userId" element={<UserDetails/>} />
        <Route path="admin" element={<Admin/>} />
        </Route>
        <Route path="profile" element={<Profile/>} />
        <Route path="login" element={<Login/>} />
        <Route path="*" element={<NoMatch/>} />
      </Routes>
      </AuthProvider>
    </>
  )
}

export default App
