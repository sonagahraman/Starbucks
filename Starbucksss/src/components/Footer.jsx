import React from 'react'
import { SlSocialFacebook, SlSocialSpotify, SlSocialYoutube } from "react-icons/sl";
import { SiFacebook, SiInstagram, SiPhotopea, SiTwinkly, SiYoutube } from "react-icons/si";
import { AiOutlineYoutube } from "react-icons/ai";
import { TfiTwitter } from "react-icons/tfi";
const Footer = () => {
  return (
    <footer className='py-1  shadow-[0_2px_8px_rgba(0,0,0,0.15)]'>
       
       <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-4 py-4'>
        <ul className='flex flex-col gap-5  items-center md:items-start'>
          <li><a className='capitalize text-[19px]' href="#">About us</a></li>
          <li><a className='text-[#00000094]  hover:text-black font-semibold ' href="#">Our Company</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Out Coffee</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Stories and News</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Starbucks Archive</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Investor Relations</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Customer Service</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Contact Us</a></li>
        </ul>
         <ul className='flex flex-col gap-5 items-center md:items-start'>
          <li><a className='capitalize text-[19px]' href="#">Careers</a></li>
          <li><a className='text-[#00000094]  hover:text-black font-semibold ' href="#">Culture and Values</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Inclusion, Diversity and Equity</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">College Achivement Plan</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Alumni Community</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">U.S. Careers</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">International Careers</a></li>
        </ul>
         <ul className='flex flex-col gap-5 items-center md:items-start'>
          <li><a className='capitalize text-[19px]' href="#">Social Impact</a></li>
          <li><a className='text-[#00000094]  hover:text-black font-semibold ' href="#">People</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Planet</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Environmental and Social Impact Reporting</a></li>
        </ul>
         <ul className='flex flex-col gap-5 items-center md:items-start'>
          <li><a className='capitalize text-[19px]' href="#">For Business Partners</a></li>
          <li><a className='text-[#00000094]  hover:text-black font-semibold ' href="#">Landlord Support Center</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Suppliers</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Corporate Gift Cards Sales</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Office and Foodservice Coffee</a></li>
        </ul>
         <ul className='flex flex-col gap-5 items-center md:items-start'>
          <li><a className='capitalize text-[19px]' href="#">Order and Pick Up</a></li>
          <li><a className='text-[#00000094]  hover:text-black font-semibold ' href="#">Order on the App</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Order on the Web</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Delivery</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Order and Pick Up Options</a></li>
          <li><a className='text-[#00000094] hover:text-black font-semibold  ' href="#">Explore and Find Coffee for Home</a></li>
        </ul>
       </div>
       <hr className='max-w-6xl mx-auto border-gray-400' />
       <div className='max-w-6xl mx-auto py-5'>
          <span className='border-8 border-black rounded-full inline-flex hover:drop-shadow-xl/25'><a href="#"><SlSocialSpotify className='w-5 h-5' /></a></span>
          <span className='border-8 border-black rounded-full inline-flex hover:drop-shadow-xl/25 ml-2.5'><a href="#"><SiFacebook className='w-5 h-5' /></a></span>
          <span className='border-8 border-black rounded-full inline-flex hover:drop-shadow-xl/25 ml-2.5'><a href="#"><SiPhotopea className='w-5 h-5' /></a></span>
          <span className='border-8 border-black rounded-full inline-flex hover:drop-shadow-xl/25 ml-2.5'><a href="#"><SiInstagram className='w-5 h-5' /></a></span>
          <span className='border-8 border-black rounded-full inline-flex hover:drop-shadow-xl/25 ml-2.5'><a href="#"><AiOutlineYoutube className='w-5 h-5' /></a></span>
          <span className='border-8 border-black rounded-full inline-flex hover:drop-shadow-xl/25 ml-2.5'><a href="#"><TfiTwitter className='w-5 h-5' /></a></span>

          <ul className='flex flex-col md:flex-row gap-2.5 my-5'>
            <li><a className='hover:underline px-3 md:px-0' href="#">Privacy Notice</a></li>
            <li><a className='md:border-l px-3 hover:underline' href="#">Terms of Use</a></li>
            <li><a className='md:border-l px-3 hover:underline' href="#">Do Not Share My Personal Information</a></li>
            <li><a className='md:border-l px-3 hover:underline' href="#">CA Supply Chain Act</a></li>
            <li><a className='md:border-l px-3 hover:underline' href="#">Cookie Preferences</a></li>
          </ul>
          <p className='text-[#00000094] text-center md:text-start'>&copy; {new Date().getFullYear()} Starbucks Coffee Company. All rights reserved.</p>
       </div>
       
    
    </footer>
  )
}

export default Footer