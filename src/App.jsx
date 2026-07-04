import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HotelDetails from "./pages/HotelDetails";


const App = () => {
  return (
    <Routes>
      < Route path="/" element={<Home />} />
      <Route path="/hotel/:id" element={<HotelDetails />} />
    </Routes>
  )
}

export default App