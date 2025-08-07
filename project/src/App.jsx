import React from 'react'
import { BrowserRouter,Route, Routes } from 'react-router-dom'
import  Navbar  from './Components/Navbar/Navbar'

import Allproducts from './Components/Pages/Allproducts/Allproducts'
import Mens from './Components/Pages/Mens/Mens'
import Female from './Components/Pages/Female/Female'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <div className='App'>
        <Navbar/>
      </div>
      <Routes>
        <Route path='/' element={<Allproducts/>}></Route>
        <Route path='/mens' element={<Mens/>}></Route>
        <Route path='/female' element={<Female/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App
