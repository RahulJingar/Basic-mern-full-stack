import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Login"; 
import Signup from './Components/Signup'
import AllData from "./Components/AllData";
import FindOne  from "./Components/FindOne";
import Forget from './Components/Forget';
import Insert from './Components/Insert';
import Reset from './Components/Reset';
import Delete from './Components/Delete';
import SortData from "./Components/SortData";
import AddToCart from "./Components/AddToCart";
import NewDate from "./Components/NewDate";
import BmiCalculater from "./Components/BmiCalculater";

const App = () => {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/allData" element={<AllData />} />
          <Route path="/getOne" element={<FindOne />} />
          <Route path="/forget" element={<Forget />} />
          <Route path="/insert" element={<Insert />} />
          <Route path="/reset" element={<Reset />} />
          <Route path="/bmiCalculater" element={<BmiCalculater/>} />
          <Route path="/delete" element={<Delete />} />
          <Route path="/sort" element={<SortData />} />
          <Route path="/addToCart" element={<AddToCart />} />
          <Route path="/newDate" element={<NewDate/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
