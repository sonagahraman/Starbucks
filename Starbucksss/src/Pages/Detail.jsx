import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CoffeeData } from '../Context/DataProvider'

const Detail = () => {
    const {kofe}=useParams()
  const {coffee}=useContext(CoffeeData)
    const[calori,setCalori]=useState('')
  return (
    <div>
      {
        coffee.filter(item=>item.id==kofe).map(item=>{
            return <div className='py-10'>
                 <div className='w-full h-[200px] bg-[#1e3932] '>
                  <div className='flex items-center max-w-2xl mx-auto md:justify-between'>
                    <img className='w-[100px] h-[100px]  md:w-[200px] md:h-[200px] object-contain' src={item.img} alt="detailImg" />
                   <div>
                    <h3 className='text-white md:text-[28px] menustyle'>{item.name}</h3>
                  <p className='text-white text-[19px]'>{calori}</p>
                   </div>
                  </div>
                 </div>
                 <div className='max-w-5xl mx-auto py-4 px-2.5 md:px-0 flex flex-col md:flex-row gap-8'>
                  <div className='md:w-[50%]'>
                    <h5 className=' text-[24px] text-[#000000de] border-b-4 border-[#d4e9e2] font-semibold py-2'>Size options</h5>
                   <div className='py-6 flex items-center justify-evenly'>
                     {
                      item.sizes.map(olcu=>{
                        return <button onClick={()=>setCalori(olcu.calories)} className='cursor-pointer  flex flex-col '>
                                <img src={olcu.surl} alt="sizeImg" />
                               <p>{olcu.size}</p>
                               <p>{olcu.capacity}</p>
                        </button>
                      })
                    }
                   </div>
                  </div>
                  <div className='md:w-[50%]'>
                     <h5 className=' text-[24px] text-[#000000de] border-b-4 border-[#d4e9e2] font-semibold py-2'>What's included</h5>
                    
                      <fieldset className='border border-[#00000094] rounded-2xl w-full my-2.5 px-1'>
                        <legend className='text-[#00000094]'>Milk</legend>
                        <select name="" id="" className='w-full border-0 outline-0 p-2 text-[20px]'>
                          <option value="">Nonfat milk</option>
                          <option value="">2% milk</option>
                          <option value="">Whole milk</option>
                          <option value="">Cococnut</option>
                        </select>
                      </fieldset>

                       <fieldset className='border border-[#00000094] rounded-2xl w-full my-2.5 px-1'>
                        <legend className='text-[#00000094]'>Ice</legend>
                        <select name="" id="" className='w-full border-0 outline-0 p-2 text-[20px]'>
                          <option value="">Extra ice</option>
                          <option value="">Light ice</option>
                          <option value="">No ice</option>
                          <option value="">Ice</option>
                        </select>
                      </fieldset>
                    
                  </div>
                 </div>
            </div>
        })
      }
    </div>
  )
}

export default Detail