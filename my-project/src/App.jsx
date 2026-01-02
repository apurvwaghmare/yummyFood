import {BrowserRouter, Route, Routes} from "react-router-dom";
import './App.css';
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import OurFood from './Components/OurFood';
import Home from './Components/Home';
import AboutUS from './Components/AboutUS';
import SignIN from "./Components/SignIN";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const handleCart = () => {
    setCount(count + 1);
  }
  return (
    <>
        <BrowserRouter>
          <Header count={count}/>
          <Routes>
            <Route path="/" element={<Home handleCart={handleCart}/>} />
            <Route path="/aboutus" element={<AboutUS />}/>
            <Route path="/ourfood" element={<OurFood />}/>
            <Route path="/signin" element={<SignIN />}/>
          </Routes>
          <Footer/>
        </BrowserRouter>
    </>
  );
};

export default App;
