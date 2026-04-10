import React from 'react'
import { useNavigate } from 'react-router-dom';
import { toSlug } from '../utils/slug';

function FlashNews({ img, time, date, updatedAt, title, desc, tag }) {
  const navigate = useNavigate();
  return (
    <div onClick={() => navigate(`/article/${toSlug(title)}`)} className='flex flex-col gap-3 cursor-pointer shadow-md hover:shadow-lg transition-shadow border border-neutral-100 p-3'>
      {/* Image */}
      <img src={img} className='w-full h-44 object-cover'/>

      <div className='px-3 pb-4 flex flex-col gap-2'>
        {/* Time + Date + Updated at + Red dot */}
        <div className='flex items-center justify-between'>
          <span className='text-xs text-gray-400'>{time} &nbsp;|&nbsp; {date}</span>
          <div className='flex items-center gap-1'>
            <span className='text-xs text-gray-400'>Updated at {updatedAt}</span>
            <span className='w-2 h-2 rounded-full bg-red-500 inline-block'></span>
          </div>
        </div>

        {/* Title */}
        <h2 className='text-base font-bold leading-snug line-clamp-2 hover:underline'>{title}</h2>

        {/* Description */}
        <p className='text-sm text-gray-500 line-clamp-2'>{desc}</p>

        {/* Red tag */}
        {tag && <span className='text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 w-fit rounded-lg'>{tag}</span>}
      </div>
    </div>
  )
}

export default FlashNews
