import React from 'react'

function FundingRound({ items = [] }) {
  return (
    <div className='flex flex-row gap-8 w-full px-4 items-start'>

      {/* Rotated image */}
      <img
        src={items[0]?.sectionImg}
        className='h-24 rotate-270 flex-shrink-0 self-center'
      />

      {/* 3 Cards */}
      {items.slice(0, 3).map((item, i) => (
        <div key={i} className='flex flex-col gap-4 flex-1 cursor-pointer'>
          <img src={item.img} className='w-full h-36 object-cover'/>
          <h2 className='text-base font-bold leading-snug line-clamp-2'>{item.title}</h2>
          <p className='text-sm text-gray-500 line-clamp-2'>{item.desc}</p>

          {/* Timeline */}
          <div className='flex flex-col mt-1'>
            {item.timeline && item.timeline.map((t, j) => (
              <div key={j} className='flex flex-row items-start gap-3'>
                <div className='flex flex-col items-center'>
                  <div className='w-3 h-3 rounded-full bg-red-200 flex-shrink-0 mt-1'></div>
                  {j < item.timeline.length - 1 && <div className='w-[1px] h-6 bg-neutral-500/30'></div>}
                </div>
                <span className='text-xs text-gray-500 pb-1'>{t}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default FundingRound
