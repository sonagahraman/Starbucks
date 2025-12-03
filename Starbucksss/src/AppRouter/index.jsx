import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from '../Layout'
import Home from '../pages/Home'
import Menu from '../pages/Menu'
import { CoffeeData } from '../Context/DataProvider'
import Drinks from '../pages/Drinks'
import Detail from '../pages/Detail'
import Basket from '../pages/Basket'

const AppRouter = () => {

  return (
  <Routes>
   
    <Route path='/' element={<Layout />}>
     <Route index element={<Home />} />
     <Route path='menu' element={<Menu />}>
      <Route index element={<Drinks />} />
      <Route path=':category' element={<Drinks />} />
     </Route>
      <Route path='menu/category/:kofe' element={<Detail />} />
      <Route path='menu/category/basket' element={<Basket />} />
    </Route>
  
  </Routes>
  )
}

export default AppRouter