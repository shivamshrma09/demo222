import React from 'react'

function SubscribeNewsletter() {
  return (
    <div className='border mt-5 flex flex-col justify-center  items-center gap-4  p-5 border-neutral-500/30 bg-[#0E9384]/30   text-black'>
      <h1 className='text-black font-bold text-3xl items-center'>Subscribe the Newsletter</h1>
      <p>Make profitable decisions with Investment Ideas.
Join ETPrime to unlock expert insights and smart market tools for in-depth market analysis.
</p>

<div>
    <input type="email" placeholder='Enter your email' className='px-3 py-2   focus:ring-1 focus:ring-[#0E9384] ' />
    <button className='bg-[#0E9384] text-white px-4 py-2  ml-2 hover:bg-[#0c7a6d] transition'>Subscribe</button>
</div>

      
    </div>
  )
}

export default SubscribeNewsletter
