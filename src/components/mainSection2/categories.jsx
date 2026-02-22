import React from 'react'
import Card from './cards.jsx'

const categories = (props) => {
  
  return (
    <>
    
    <div className='mt-30 flex flex-col justify-center items-center'>
      <h1 className='text-3xl font-bold'>Top Categories</h1>
      <div className='grid grid-cols-4 gap-5 mt-20'>
        {props.categories.map((element,idx) => {
            return <div key={idx} className='flex justify-center items-center w-[300px]  h-auto rounded-[100px]' style={{backgroundColor:element.color}}>
            <img src={element.icon} alt="" className='h-[70px] w-[70px] object-cover p-2 rounded-[100px]' />
            <p className='font-bold text-l px-3'>{element.item}</p>
        </div>

       
        
        
        
        
    })}
      </div>
      
    </div>

    <Card courses={props.courses}/>
    </>
  )
}

export default categories
