import React from 'react'

const heroSection = () => {
    return (
        <div className='relative'>


            <div className='bg-transparent absolute left-0 top-0 w-full h-full'>
                <div className='flex flex-col w-2/6 h-[85%] justify-between m-10'>
                    <h5 className='text-xl font-semibold text-shadow-lg'>Learn from 20,000+ Quality courses</h5>
                    <div>
                        <h1 className='text-7xl font-bold text-shadow-lg/50'>The Best
                            <br />Platform To<br />
                            Empower Skills</h1>
                    </div>
                    <div>
                        <button className='w-[300px] text-xl shadow-xl/30  bg-green-500 font-bold text-zinc-800 rounded-lg p-4'>Start Learning Now</button>
                        <div className='flex py-3'><p className='font-bold text-l text-shadow-lg'>Start Your Education Journey</p><p className='text-shadow-lg font-bold text-l text-blue-800'>, For a Better Future</p></div>
                    </div>
                </div>

            </div>

            <div className='absolute top-50 bottom-50 right-30 bg-[#f9ba5fcc] rounded-lg shadow-xl/30 w-[350px] h-[250px] flex gap-1 flex-col justify-center items-center'>
                <div className='relative w-full flex justify-center items-center mt-5'>
                
                 <img src="https://i.pinimg.com/1200x/60/a4/7c/60a47c5b8183181d21d6e830e4c9bb66.jpg" alt="" className='w-[100px] h-[100px]  rounded-[50%] object-cover absolute left-8'/>
                 <img src="https://i.pinimg.com/1200x/42/19/2d/42192d1a3b5ddacb79a5232f4864f4a3.jpg" alt="" className='w-[100px] h-[100px]  rounded-[50%] object-cover absolute left-23'/>
                 <img src="https://i.pinimg.com/736x/ef/67/9a/ef679a89fab2fb0f157b340afdef64af.jpg" alt="" className='w-[100px] h-[100px]  rounded-[50%] object-cover absolute left-40'/>
                 <img src="https://i.pinimg.com/736x/d3/da/32/d3da32986892e747edb038e555c91617.jpg" alt="" className='w-[100px] h-[100px]  rounded-[50%] object-cover absolute left-55'/>
                </div>


                <h4 className='text-xl mt-15 font-bold'>100k+</h4>
                <h6 className='text-l font-bold'>Total Enrolled Students</h6>
            </div>

            <img src="/upstudy_main.png" alt="Main Image" className='w-full h-[90vh]
       object-cover rounded-lg'/>
       <div className='bg-[#fbdfe9] shadow-lg/100 shadow-cyan-800/50  w-full h-25 rounded-[100%] absolute bottom--1'> </div>
       <div className='bg-[#fbdfe9] shadow-lg/100 shadow-cyan-800/50 w-full h-25 rounded-[100%] absolute bottom--1'> </div>
       <div className='bg-[#fbdfe9] shadow-lg/100 shadow-cyan-800/50 w-full h-25 rounded-[100%] absolute bottom--1'> </div>
       <div className='bg-[#fbdfe9] shadow-lg/100 shadow-cyan-800/50 w-full h-25 rounded-[100%] absolute bottom--1'> </div>

        </div>
    )
}

export default heroSection
