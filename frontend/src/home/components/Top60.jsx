import React, { useState } from 'react'
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { toSlug } from '../../shared/utils/slug';

function Top60({ items = [] }) {
  const [page, setPage] = useState(0);
  const navigate = useNavigate();
  const perPage = 5;
  const totalPages = Math.ceil(items.length / perPage);
  const visible = items.slice(page * perPage, page * perPage + perPage);

  return (
    <div className='mt-10 w-full flex items-center justify-center gap-3'>
      <button onClick={() => setPage(p => p - 1)} disabled={page === 0} className='border border-neutral-400 p-1 disabled:opacity-30 hover:bg-neutral-100 flex-shrink-0'>
        <MdKeyboardArrowLeft className='text-2xl'/>
      </button>

      <div className='flex flex-row flex-wrap gap-4 justify-center'>
        {visible.map((item, i) => (
          <div key={i} className='flex flex-col gap-4 w-65 p-2 border border-neutral-500/30 rounded-sm font-normal' onClick={() => navigate(`/article/${toSlug(item.title)}`)}>
            <h1 className='line-clamp-2 hover:underline cursor-pointer'>{item.title}</h1>
            <div className='relative'>
              <img src={item.img} className='w-60 h-40 object-cover rounded-md'/>
              <div className='absolute bottom-0 left-1 text-9xl font-bold text-white w-fit px-2 leading-none'>{page * perPage + i + 1}</div>
            </div>
            <div className='h-10'></div>
          </div>
        ))}
      </div>

      <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages - 1} className='border border-neutral-400 p-1 disabled:opacity-30 hover:bg-neutral-100 flex-shrink-0'>
        <MdKeyboardArrowRight className='text-2xl'/>
      </button>
    </div>
  )
}

export default Top60
