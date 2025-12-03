import React, { createContext, useEffect, useState } from 'react'
export const CoffeeData=createContext()
const DataProvider = ({children}) => {
  const [basket,setBasket]=useState([])
  const[badge,setBadge]=useState(0)
    const [coffee,setCoffee]=useState([])
    useEffect(()=>{
       fetch('https://starbucks-data.vercel.app/data/Starbucks.json')
       .then(res=>res.json())
       .then(data=>setCoffee(data))
    },[])
  return (
    <CoffeeData.Provider value={{coffee,basket,setBasket,setBadge,badge}}>
      {
        children
      }
    
    </CoffeeData.Provider>
  )
}

export default DataProvider