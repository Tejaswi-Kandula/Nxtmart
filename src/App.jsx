import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "./components/Homepage";
import LoginForm from "./components/LoginForm";
import Cart from "./components/Cart";
import NotFound from './components/NotFound'
import React from 'react'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage/>}></Route>
        <Route path="/login" element={<LoginForm />}></Route>
        <Route path="/cart" element={<Cart />} ></Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
