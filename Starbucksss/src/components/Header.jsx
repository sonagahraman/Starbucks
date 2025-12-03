import React, { useContext } from 'react'
import StarbucksLogo from '../assets/starbucks-logo.svg'
import { FaBars, FaBasketShopping, FaLocationDot } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import Offcanvas from './Offcanvas';
import { CoffeeData } from '../Context/DataProvider';
const Header = () => {
  const{badge}=useContext(CoffeeData)
  return (
    <header className='h-[100px] shadow-md'>
       <nav className='max-w-6xl mx-auto flex justify-between items-center h-full'>
          <div className='flex items-center w-full justify-between md:w-auto  md:gap-6'>
            <Link to="/"><img className='w-[50px] h-[50px] object-cover' src={StarbucksLogo} alt="starbucksLogo" /></Link>
          <ul className='hidden md:gap-5 md:flex'>
            <li><Link className='text-[#000000de] font-bold text-[15px]  uppercase menustyle' to="/menu">Menu</Link></li>
            <li><a className='text-[#000000de] font-bold text-[15px]  uppercase menustyle' href="">Rewards</a></li>
            <li><a className='text-[#000000de] font-bold text-[15px] uppercase menustyle' href="">Gift cards</a></li>
          </ul>
         
          <Offcanvas />
          </div>

          <div className='hidden md:flex items-center gap-5'>
            <Link to="/menu/category/basket" className='flex items-center gap-1 font-semibold relative' href=""><FaBasketShopping /><span className='w-4 h-4 flex items-center justify-center rounded-full bg-red-600 absolute bottom-4 -right-0.5 text-white'>{badge}</span></Link>
            <a className='border py-1 px-4 rounded-2xl font-bold hover:bg-gray-400 ' href=""> Sign in</a>
            <a className='py-1 px-4 rounded-2xl bg-black text-white' href="">Join now</a>
          </div>

       </nav>
    </header>
  )
}

export default Header