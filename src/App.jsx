import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import { Home } from '../src/Pages/Home/Home'
import { AboutUs } from './Pages/About-Us/AboutUs'
import { NotFoundPage } from './Pages/NotFoundPage'
import { Login } from './layout/Header/NavTop/Login'

import { Activities } from './Pages/Activities/Activities'

function App() {
  

  return (
    <>

    
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<AboutUs/>}/>
      <Route path='/Activities' element={<Activities/>}/>
      <Route path='*' element={<NotFoundPage/>}/>
      <Route path='/Login' element={<Login/>}/>
    </Routes>
    </BrowserRouter>
   
    </>
  )
}

export default App
