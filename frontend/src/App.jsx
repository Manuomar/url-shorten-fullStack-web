import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx'

import Navbar from './Components/Navbar.jsx'
import Footer from './Components/Footer.jsx'
import Stats from './Pages/Stats.jsx'
import AllURL from './Pages/AllURL.jsx'
import ProtectedRoute from './Components/ProtectedRoute.jsx'
function App() {


  return (
    <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
         <Route path ='/stats' element ={<ProtectedRoute><Stats/></ProtectedRoute> } />
         <Route path ='/getall' element ={<ProtectedRoute><AllURL/></ProtectedRoute>} />
        </Routes>
        <Footer />
    </BrowserRouter>
  )
}

export default App
