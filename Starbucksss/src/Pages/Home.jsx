import React from 'react'
import HomeImg from '../assets/home-1-007bee2c.webp'
import HomeImgTwo from '../assets/home-2-3f927dfd.webp'
import HomeImgThree from '../assets/home-3-b6a4028f.jpg'
import HomeImgFour from '../assets/home-4-8ce16fbd.jpg'
import HomeImgFive from '../assets/home-5-79db11e3.jpg'
const Home = () => {
  return (
    <>
    
     <div className='w-full md:flex py-3.5'>
      <div className='md:w-[50%]'>
        <img className='w-full h-[50vh] md:h-screen object-cover' src={HomeImg} alt="homeImg" />
      </div>
      <div className='h-[50vh] md:w-[50%] md:h-screen flex  items-center justify-center bg-[#006241]'>
       <div className='w-[60%] text-center flex flex-col gap-3.5 items-center'>
         <h2 className='menustyle md:text-[50px] text-white font-semibold'>Coffee lovers unite</h2>
        <p className='text-white md:text-[24px] menustyle'>Celebrate your love of coffee with Starbucks® Rewards and start earning your faves for free.*</p>
        <a className='py-1 px-4 border border-amber-50 text-white rounded-2xl hover:bg-[#024d34]' href="">Join now</a>
       </div>
      </div>
     </div>
       <div className='w-full flex flex-col-reverse md:flex-row py-3.5'>
         <div className=' h-[50vh] md:w-[50%] md:h-screen flex  items-center justify-center bg-[#1e3932]'>
       <div className='w-[60%] text-center flex flex-col gap-3.5 items-center'>
         <h2 className='menustyle md:text-[50px] text-white font-semibold'>Coffee friends forever</h2>
        <p className='text-white md:text-[24px] menustyle'>Celebrate your love of coffee with Starbucks® Rewards and start earning your faves for free.*</p>
        <a className='py-1 px-4 border border-amber-50 text-white rounded-2xl hover:bg-[#024d34]' href="">Send an eGift</a>
       </div>
      </div>
      <div className=' md:w-[50%] '>
        <img className='w-full h-[50vh] md:h-screen object-cover' src={HomeImgTwo} alt="homeImg" />
      </div>
     
     </div>

       <div className='w-full md:flex py-3.5'>
      <div className='md:w-[50%]'>
        <img className='w-full h-[50vh] md:h-screen object-cover' src={HomeImgThree} alt="homeImg" />
      </div>
      <div className='h-[50vh] md:w-[50%] md:h-screen flex  items-center justify-center bg-[#1e3932]'>
       <div className='w-[60%] text-center flex flex-col gap-3.5 items-center'>
         <h2 className='menustyle md:text-[50px] text-white font-semibold'>Boost of let’s go</h2>
        <p className='text-white md:text-[24px] menustyle'>Celebrate your love of coffee with Starbucks® Rewards and start earning your faves for free.*</p>
        <a className='py-1 px-4 border border-amber-50 text-white rounded-2xl hover:bg-[#024d34]' href="">Order now</a>
       </div>
      </div>
     </div>
       <div className='w-full flex flex-col-reverse md:flex-row py-3.5'>
         <div className=' h-[50vh] md:w-[50%] md:h-screen flex  items-center justify-center bg-[#006241]'>
       <div className='w-[60%] text-center flex flex-col gap-3.5 items-center'>
         <h2 className='menustyle md:text-[50px] text-white font-semibold'>Ready to refuel</h2>
        <p className='text-white md:text-[24px] menustyle'>Celebrate your love of coffee with Starbucks® Rewards and start earning your faves for free.*</p>
        <a className='py-1 px-4 border border-amber-50 text-white rounded-2xl hover:bg-[#024d34]' href="">Order now</a>
       </div>
      </div>
      <div className=' md:w-[50%] '>
        <img className='w-full h-[50vh] md:h-screen object-cover' src={HomeImgFour} alt="homeImg" />
      </div>
     
     </div>
     <div className='w-full md:flex py-3.5'>
      <div className='md:w-[50%]'>
        <img className='w-full h-[50vh] md:h-screen object-cover' src={HomeImgFive} alt="homeImg" />
      </div>
      <div className='h-[50vh] md:w-[50%] md:h-screen flex  items-center justify-center bg-[#d69a2d]'>
       <div className='w-[60%] text-center flex flex-col gap-3.5 items-center'>
         <h2 className='menustyle md:text-[50px] text-white font-semibold'>It’s bright and it’s back</h2>
        <p className='text-white md:text-[24px] menustyle'>Celebrate your love of coffee with Starbucks® Rewards and start earning your faves for free.*</p>
        <a className='py-1 px-4 border border-amber-50 text-white rounded-2xl hover:bg-[#a5761f]' href="">Order now</a>
       </div>
      </div>
     </div>
    
    </>
  )
}

export default Home