import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toSlug } from '../utils/slug';
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai'
import { BsBookmark, BsBookmarkFill } from 'react-icons/bs'

function NewsCard({ img, title, category, desc }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  return (
    <div onClick={() => navigate(`/article/${toSlug(title)}`)} className='flex flex-col cursor-pointer border border-neutral-100 shadow-sm hover:shadow-md transition-shadow rounded-md overflow-hidden'>
      {/* Image */}
      <img src={img} className='w-full h-44 object-cover'/>

      <div className='flex flex-col gap-2 p-4'>
        {/* Title + Category */}
        <div className='flex items-start justify-between gap-2'>
          <h2 className='text-base font-bold leading-snug hover:underline line-clamp-2 flex-1'>{title}</h2>
          {category && (
            <span className='text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded-lg whitespace-nowrap flex-shrink-0'>{category}</span>
          )}
        </div>

        {/* Description */}
        <p className='text-sm text-gray-500 line-clamp-2'>{desc}</p>

        {/* Like + Bookmark */}
        <div className='flex items-center gap-4 mt-1'>
          <button onClick={(e) => { e.stopPropagation(); setLiked(!liked); }} className='flex items-center gap-1 text-sm text-gray-400 hover:text-red-500 transition'>
            {liked ? <AiFillHeart className='text-red-500 text-lg'/> : <AiOutlineHeart className='text-lg'/>}
            <span>{liked ? 'Liked' : 'Like'}</span>
          </button>
          <button onClick={(e) => { e.stopPropagation(); setSaved(!saved); }} className='flex items-center gap-1 text-sm text-gray-400 hover:text-[#0E9384] transition'>
            {saved ? <BsBookmarkFill className='text-[#0E9384] text-lg'/> : <BsBookmark className='text-lg'/>}
            <span>{saved ? 'Saved' : 'Bookmark'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default NewsCard
