import React, { useContext, useState } from 'react'
import { CoffeeData } from '../Context/DataProvider'
import { Link, Outlet } from 'react-router-dom'
import Drinks from './Drinks'

const Menu = () => {
        const {coffee}=useContext(CoffeeData)
         const drinkCategory=[...new Set(coffee.map(category=>category.subcategory))]

  return (
   <>
   
      <div className='max-w-5xl mx-auto flex flex-col  md:flex-row gap-6 py-10'>
         <div>
        <ul className='flex flex-col text-center md:text-start gap-5'>
            <li className='text-[20px]'>Drinks</li>
            {
                drinkCategory.map(category=>{
                    return <li className='text-[#00000094] hover:text-black' ><Link to={`/menu/${category}`}>{category}</Link></li>
                })
            }
        </ul>
       </div>
       <Outlet />
      
      </div>
   
   </>
  )
}

export default Menu