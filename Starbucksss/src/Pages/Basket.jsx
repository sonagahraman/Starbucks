import React, { useContext } from 'react'
import { CoffeeData } from '../Context/DataProvider'

const Basket = () => {
    const{basket,setBasket,setBadge,badge}=useContext(CoffeeData)
    const handleReset=()=>{
        setBasket([])
        setBadge(0)
    }
    const handleDelete=(item)=>{ 
        const arr=[...basket]
        const index=arr.findIndex(i=>i.id==item.id)
      if(item.count>1){
          arr[index].count-=1
      }else{
        arr.splice(index,1)
      }
      setBasket(arr)
      setBadge(badge-1)
    }
  return (
   <>
     <div className='min-h-[500px]'>
       
         {
           
        basket && basket.length>0 ?<div>{
         basket.map(item=>{
           
            return (
                <div className='flex items-center gap-6 shadow-md mt-5 py-3.5'>
                   <img className='w-[70px] h-[70px] object-contain rounded-full' src={item.img} alt="basketItem" />
                   <div>
                    <p>{item.name}</p>
                   <p>count:{item.count}</p>
                   </div>
                   <button onClick={()=>handleDelete(item)} className='text-[20px] cursor-pointer text-red-500'>Sil</button>
                </div>
            )
        })
    }
     <div className='w-full flex justify-center'>
         <button className='text-center py-5 text-orange-400 font-bold text-3xl cursor-pointer' onClick={handleReset}>Sebeti bosalt</button>
     </div>
       </div> : <h3 className='text-center mt-9 text-4xl'>Sebet bosdur</h3>
      }
     </div>
   </>
  )
}

export default Basket