import React from 'react'
import Image from 'next/image'

const Banner = () => {
  return (
    <div className='h-[237px] bg-black flex items-center justify-center'>
        <div className='h-[157px] w-[1700px] relative '>
            <Image  src={"/banner.jpg"} fill alt='' className='object-cover'/>
        </div>
        
    </div>
  )
}

export default Banner