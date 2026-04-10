import React, { useState } from 'react'
import { RxCross2 } from 'react-icons/rx'
import { MdOutlineNewspaper, MdOutlineSpeed } from 'react-icons/md'
import { BsLayoutTextWindowReverse } from 'react-icons/bs'
import { TbAd2 } from 'react-icons/tb'

const features = [
  { icon: <TbAd2 className='text-2xl text-[#0E9384]'/>, title: 'Ad lite', desc: 'A Minimal Ad Experience' },
  { icon: <BsLayoutTextWindowReverse className='text-2xl text-[#0E9384]'/>, title: 'HT Premium Articles', desc: 'Expertly crafted articles' },
  { icon: <MdOutlineSpeed className='text-2xl text-[#0E9384]'/>, title: 'Quickreads Segment', desc: 'News brief in summary format' },
  { icon: <MdOutlineNewspaper className='text-2xl text-[#0E9384]'/>, title: 'HT E-paper', desc: 'Access digital news experience' },
]

function Newsletter({ open, onClose }) {
  const [email, setEmail] = useState('');

  if (!open) return null;

  return (
    <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center' onClick={onClose}>
      <div className='bg-white w-full max-w-md mx-4 p-8 relative' onClick={e => e.stopPropagation()}>

        {/* Close */}
        <button className='absolute top-4 right-4 text-gray-400 hover:text-black' onClick={onClose}>
          <RxCross2 className='text-xl'/>
        </button>

        {/* Heading */}
        <h2 className='text-2xl font-bold mb-1'>Enjoy unlimited access</h2>
        <p className='text-sm text-gray-500 mb-6'>Subscribe Now! Get features like</p>

        {/* Features */}
        <div className='flex flex-col gap-4 mb-6'>
          {features.map((f, i) => (
            <div key={i} className='flex items-center gap-4'>
              {f.icon}
              <div>
                <p className='text-sm font-bold'>{f.title}</p>
                <p className='text-xs text-gray-500'>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Email input */}
        <div className='flex gap-2'>
          <input
            type='email'
            placeholder='Enter your email'
            value={email}
            onChange={e => setEmail(e.target.value)}
            className='flex-1 border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#0E9384]'
          />
          <button className='bg-[#0E9384] text-white px-4 py-2 text-sm font-semibold hover:bg-[#0c7a6d] transition'>
            Subscribe
          </button>
        </div>

      </div>
    </div>
  )
}

export default Newsletter
