import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import NavBar from "./Pages/NavBar";
import UserLogin from "./Pages/UserLogin";
import AdminLogin from "./Pages/AdminLogin";
import Signup from './Pages/SignUp';
import Products from './Pages/Product';
import { CartProvider } from "./Pages/Cart";
import AdminDashboard from "./Pages/AdminDashboard";

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Navigate to="/user" replace />} />
        <Route path="/user" element={<UserLogin />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<CartProvider/>} />
        <Route path="/admindashboard" element={<AdminDashboard/>} />
      </Routes>
    </>
  );
}
