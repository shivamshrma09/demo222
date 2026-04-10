import React from 'react'

function International({ items = [] }) {
  const left = items.slice(0, 2);
  const center = items[2];
  const right = items.slice(3, 5);

  return (
    <div className='flex flex-row gap-6 w-full px-4 items-start'>

      {/* Left: 2 small cards */}
      <div className='flex flex-col gap-4 w-1/4'>
        {left.map((item, i) => (
          i === 0 ? (
            // Top left: report card style
            <div key={i} className='flex flex-col gap-2 cursor-pointer border border-neutral-500/30 p-4'>
              <p className='text-xs text-gray-400'>{item.category} · {item.date}</p>
              <p className='text-base font-bold hover:underline line-clamp-2'>{item.title}</p>
              {item.desc && <p className='text-xs text-gray-500 line-clamp-3'>{item.desc}</p>}
              <button className='text-xs font-semibold text-[#0E9384] border border-[#0E9384] px-3 py-1 w-fit hover:bg-[#0E9384] hover:text-white transition'>Read Now</button>
            </div>
          ) : (
            // Bottom left: normal card
            <div key={i} className='flex flex-col gap-2 cursor-pointer'>
              <img src={item.img} className='w-full h-36 object-cover'/>
              <p className='text-md font-semibold hover:underline line-clamp-2'>{item.title}</p>
              {item.desc && <p className='text-xs text-gray-500 line-clamp-2'>{item.desc}</p>}
            </div>
          )
        ))}
      </div>

      {/* Center big */}
      {center && (
        <div className='flex flex-col gap-3 w-2/4 cursor-pointer'>
          <img src={center.img} className='w-full h-96 object-cover'/>
          <p className='text-5xl mt-7 hover:underline font-[1000] leading-[3rem]'>{center.title}</p>
        </div>
      )}

      {/* Right: 2 small cards */}
      <div className='flex flex-col gap-4 w-1/4'>
        {right.map((item, i) => (
          i === 0 ? (
            // Top right: report card style
            <div key={i} className='flex flex-col gap-2 cursor-pointer border border-neutral-500/30 p-4'>
              <p className='text-xs text-gray-400'>{item.category} · {item.date}</p>
              <p className='text-base font-bold hover:underline line-clamp-2'>{item.title}</p>
              {item.desc && <p className='text-xs text-gray-500 line-clamp-3'>{item.desc}</p>}
              <button className='text-xs font-semibold text-[#0E9384] border border-[#0E9384] px-3 py-1 w-fit hover:bg-[#0E9384] hover:text-white transition'>Read Now</button>
            </div>
          ) : (
            // Bottom right: normal card
            <div key={i} className='flex flex-col gap-2 cursor-pointer'>
              <img src={item.img} className='w-full h-36 object-cover'/>
              <p className='text-md font-semibold hover:underline line-clamp-2'>{item.title}</p>
              {item.desc && <p className='text-xs text-gray-500 line-clamp-2'>{item.desc}</p>}
            </div>
          )
        ))}
      </div>

    </div>
  )
}

export default International
