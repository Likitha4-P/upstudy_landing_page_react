import React from 'react'
import {Play,Star} from 'lucide-react'

const cards = (props) => {

  return (
    <>
    <div className='flex justify-between items-center mt-10 ml-35 mr-35 mb-0'>
        <div className='flex flex-col gap-3'>

        <div className='flex gap-2 text-4xl font-bold'>
             <h1>Our Most</h1>

             <h1 className='text-blue-500'>Popular Courses</h1>
        </div>
        <h5 className='text-xl font-light'>Let's join our best classes woth our famous instructor and institutes</h5>
       
        </div>

        <div className='font-semibold underline'>
           Explore More
        </div>

    </div>
    <div className='grid grid-cols-3 place-items-center gap-3 m-25 mt-10'>
    {props.courses.map((elem,idx)=>{
        return <div key={idx} id={idx} className=' w-[400px] h-[450px] m-3 rounded-2xl shadow-lg'>
        <div className='relative'>

            <img src={elem.img} alt="" className='rounded-2xl object-cover h-[200px] w-[400px]'/>
            <div className='absolute bottom-0 bg-white h-3 w-full'></div>
        </div>

        <div className='flex justify-between items-center'>
            <div className='flex justify-center items-center'>

            <Play color='white' stroke-width="3" style={{padding:'3px'}} className='bg-green-700 rounded-2xl m-3'/>
            <p className='font-semibold'> {elem.lessons}X Lessons</p>
            </div>
            <div className='flex justify-center items-center m-3'>

              {[...Array(elem.ratings)].map((temp, i) => (  // creating an empty array  so that i can loop that many times internally the array look like this if ratings = 4 then [undefined,undefined,undefined,undefined] is our array
                   <img key={i} src="https://i.pinimg.com/736x/e8/c3/14/e8c314d512ae77efef4d435eeb36e7a8.jpg" alt="" className='h-5 '/>
                ))}

            
           
            </div>


        </div>

        <div className='m-3'>
            <h3 className='font-bold text-xl h-15'>{elem.name}</h3>
        </div>
        <div className='bg-gray-400 h-0.5 m-3'></div>
        <div className='m-3 flex justify-between items-center'>
            <div className='flex justify-center items-center gap-2'>
                <img src="https://i.pinimg.com/736x/1f/cf/3c/1fcf3c0190a76e6a0bcc3e46293786ad.jpg" alt="" className='h-15 w-15 object-cover rounded-4xl' />
                <div>
                    <p className='font-semibold'>{elem.instructor}</p>
                    <p className='text-gray-700'>{elem.designation}</p>
                </div>
            </div>
            <div className='bg-[#fee9d7] px-3 py-3 rounded-3xl'>{elem.tag}</div>
        </div>
    </div>
    })}
    
    </div>
    </>
  )
}

export default cards
