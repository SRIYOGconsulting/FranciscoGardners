'use client'
import Link from 'next/link'
import React, { useState } from 'react'

const Navbar = () => {
  const [visible ,setVisible] = useState(true);
  return (
    <>
    {visible && 
    <div className='relative w-full bg-[#074842] text-white  '>
    <div className='max-w-7xl mx-auto py-2.5 px-5  md:space-y-0'>
        <div className='w-full flex flex-row gap-2 sm:gap-3 items-center justify-center md:gap-4'>
             <div>
             <p className='text-center text-sm sm:text-[13px] lg:text-sm md:pb-0'>Make your garden ready for this Christmas. Francisco Gardeners is offering USD 100 cashback. Hurry Up</p>
             </div>
             <div className='flex gap-3 items-center'> 
    
             <Link href="/services" className='text-sm whitespace-nowrap flex-shrink-0 italic hover:bg-[#ebebeb] hover:text-[#074842] hover:border-none bg-transparent border border-[#ebebeb] px-3 py-1 rounded-md cursor-pointer'>Book Now</Link>
             <button className='text-sm sm:text-sm hover:bg-[#ebebeb] hover:text-[#074842] hover:border-none bg-transparent border border-[#ebebeb] px-2 py-1 rounded-md cursor-pointer' onClick={()=>setVisible(false)}>
              X
            </button>
            </div>
        
        </div>
    </div>
    </div>}
    </>
  )
}

export default Navbar
