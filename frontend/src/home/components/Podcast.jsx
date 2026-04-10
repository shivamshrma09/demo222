import React, { useState } from 'react'

function VideoCard({ cover, title, videoId, category, duration, date }) {
  const [play, setPlay] = useState(false);
  return (
    <div className='relative w-full cursor-pointer border border-neutral-500/30 rounded-sm p-4 shadow-sm flex flex-col gap-3' onClick={() => setPlay(true)}>
      {title && <p className='font-[800]  text-xl line-clamp-2'>{title}</p>}
      {(category || duration || date) && (
        <p className='text-xs text-gray-400'>{category}{category && duration ? ' · ' : ''}{duration}{(category || duration) && date ? ' · ' : ''}{date}</p>
      )}
      {!play ? (
        <>
          <img src={cover} className='w-full h-56 object-cover'/>
          <div className='absolute inset-0 flex items-center justify-center mt-16'>
            <div className='bg-red-600 rounded-full w-12 h-12 flex items-center justify-center shadow-lg'>
              <div className='w-0 h-0 border-t-[9px] border-t-transparent border-b-[9px] border-b-transparent border-l-[16px] border-l-white ml-1'></div>
            </div>
          </div>
        </>
      ) : (
        <iframe width='100%' height='220' src={videoId} title={title} frameBorder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerPolicy='strict-origin-when-cross-origin' allowFullScreen/>
      )}
    </div>
  )
}

function Podcast({ items = [] }) {
  return (
    <div className='w-full px-4 mt-30'>
      <div className='flex flex-row gap-4'>
        <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot_2026-04-04_192043-removebg-preview.png' className='h-20 self-start mt-25 rotate-270 flex-shrink-0'/>
        <div className='grid grid-cols-3 gap-4 flex-1'>
          {items.map((item, i) => (
            <VideoCard key={i} cover={item.cover} title={item.title} videoId={item.videoId} category={item.category} duration={item.duration} date={item.date}/>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Podcast
