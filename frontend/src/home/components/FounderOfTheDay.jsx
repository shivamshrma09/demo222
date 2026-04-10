import React from 'react'

function FounderOfTheDay({ name, post, img, sections = [] }) {
  const left = sections.slice(0, 3);
  const right = sections.slice(3, 6);

  return (
    <div className='flex flex-row gap-6 w-full px-4 items-start'>

      {/* Left: 3 sections */}
      <div className='w-1/4 flex flex-col gap-6'>
        {left.map((sec, i) => (
          <div key={i} className='flex flex-col gap-1 pt-3'>
            <h2 className='text-base font-bold'>{sec.title}</h2>
            <p className='text-sm text-gray-600 leading-relaxed'>{sec.content}</p>
          </div>
        ))}
      </div>

      {/* Center: big image + name + post */}
      <div className='w-2/4 flex flex-col items-center gap-2'>
        <img src={img} className='w-full h-96 object-cover'/>
        <h1 className='text-4xl font-bold text-center mt-3'>{name}</h1>
        <p className='text-sm text-gray-500 text-center'>{post}</p>
      </div>

      {/* Right: 3 sections */}
      <div className='w-1/4 flex flex-col gap-6'>
        {right.map((sec, i) => (
          <div key={i} className='flex flex-col gap-1 pt-3'>
            <h2 className='text-base font-bold'>{sec.title}</h2>
            <p className='text-sm text-gray-600 leading-relaxed'>{sec.content}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default FounderOfTheDay
