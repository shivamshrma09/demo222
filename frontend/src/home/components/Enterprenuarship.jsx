import React from 'react'

function Enterprenuarship({ items = [] }) {
  const [big, ...rest] = items;
  return (
    <div className='flex flex-row gap-4'>
      {/* Left: big image + title from props */}
      {big && (
        <div className='w-1/2  flex flex-col gap-2'>
          <img src={big.img} className='w-full object-cover max-h-90'/>
          <h2 className='text-4xl  leading-snug font-[1000] hover:text-[#0E9384] cursor-pointer'>{big.title}</h2>
        </div>
      )}
      {/* Right: 2 columns */}
      <div className='w-1/2 grid grid-cols-2 gap-4'>
        {rest.slice(0, 4).map((item, i) => (
          <div key={i} className='flex flex-col gap-2 border border-neutral-200 p-3 hover:shadow-md transition-shadow cursor-pointer'>
            <img src={item.img} className='h-32 w-full object-cover'/>
            <h1 className='text-base font-bold hover:underline leading-snug line-clamp-2'>{item.title}</h1>
            <p className='text-xs text-gray-500 line-clamp-2'>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Enterprenuarship
