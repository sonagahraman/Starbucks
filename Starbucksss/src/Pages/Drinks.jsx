import React, { useContext } from 'react'
import { CoffeeData } from '../Context/DataProvider'
import { Link, useParams } from 'react-router-dom'

const Drinks = () => {
    
    const {coffee,basket,setBasket,setBadge,badge}=useContext(CoffeeData)
    const {category} =useParams()
    const handleBasket=(item)=>{
          let newarr=[...basket]
          setBadge(badge+1)
        const index=newarr.findIndex(i=>i.id==item.id)
        if(index==-1){
          newarr.push({...item,count:1})
        
        }else{
          newarr[index].count+=1
        }
           setBasket(newarr)
        
           
    }
  return (
  <div className='flex flex-col justify-around  min-h-[300px]'>
    <h2 className='text-[28px] menustyle'>{category?category:'Menu'}</h2>
    <div className=' flex flex-wrap gap-3.5'>
     {
      coffee.filter(drink=>drink.subcategory==category).map(item=>{
        return (
           <div className=' w-[300px] flex items-center gap-1.5'>
           <img className='w-[50px] h-[50px] md:w-[100px] md:h-[100px] object-cover rounded-full' src={item.img} alt="drinks" />
             <div>
            <Link to={`/menu/category/${item.id}`}><p className='md:text-[19px] menustyle '>{item.name}</p></Link>
            <button className='text-amber-950 font-bold cursor-pointer' onClick={()=>handleBasket(item)}>Add to basket</button>
             </div>
        </div>
        )
       
     
      })
     }
    </div>
  
  </div>
  )
}

export default Drinks