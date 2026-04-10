import React, { useState } from 'react'
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai'
import { BsBookmark, BsBookmarkFill } from 'react-icons/bs'
import { IoIosArrowUp, IoIosArrowDown } from 'react-icons/io'
import { HiArrowRight } from 'react-icons/hi'

const feeds = [
  { img: 'https://img-cdn.publive.online/fit-in/1280x960/filters:format(webp)/indianstartupnews/media/media_files/2026/04/01/credresolve-co-founders-2026-04-01-13-39-04.png', title: 'IIT Roorkee alumni-founded CredResolve raises funding', category: 'War', time: '4 min read', date: 'Apr 04, 2026', desc: 'The startup will be using the raised capital to expand operations to 15 states, scale its multilingual AI and voice capabilities, and build a self-serve platform for lenders. As of now, it claims to manage over $6 billion monthly in assets across 10 Indian states.Founded by IIT Roorkee alumni Balaji Koustubha and Vijay Kumar, CredResolve offers a full-stack collections platform that combines AI voice bots, digital channels, a field agent network, and legal automation. Unlike software-only' },
  { img: 'https://picsum.photos/seed/nf2/400/700', title: 'Stock Market Hits All Time High As Investors React To Budget', category: 'Economy', time: '3 min read', date: 'Apr 04, 2026', desc: 'Indian stock markets surged to record highs as investors reacted positively to the union budget announcements, with Sensex crossing the 85,000 mark for the first time in history.' },
  { img: 'https://picsum.photos/seed/nf3/400/700', title: 'AI Revolution: How ChatGPT Is Changing The Way We Work', category: 'AI', time: '5 min read', date: 'Apr 04, 2026', desc: 'Artificial intelligence tools are transforming workplaces across industries at an unprecedented pace, with millions of professionals now relying on AI for daily tasks and decision making.' },
  { img: 'https://picsum.photos/seed/nf4/400/700', title: 'India Wins Test Series Against Australia In Final Match', category: 'Sports', time: '2 min read', date: 'Apr 04, 2026', desc: 'India clinched the test series against Australia in a thrilling final match at the MCG in Melbourne, with Virat Kohli scoring a match-winning century in the fourth innings.' },
  { img: 'https://picsum.photos/seed/nf5/400/700', title: 'RBI Cuts Repo Rate By 25 Basis Points To Boost Economy', category: 'Economy', time: '3 min read', date: 'Apr 04, 2026', desc: 'The Reserve Bank of India has cut the repo rate by 25 basis points to stimulate economic growth amid global uncertainty and rising inflation concerns across emerging markets.' },
]

function FeedReel() {
  const [current, setCurrent] = useState(0);
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});

  const prev = () => setCurrent(c => Math.max(c - 1, 0));
  const next = () => setCurrent(c => Math.min(c + 1, feeds.length - 1));

  const item = feeds[current];

  return (
    <div className='relative w-full h-full rounded-2xl overflow-hidden select-none bg-white flex flex-col shadow-2xl'>

      {/* Image 60% */}
      <div className='relative w-full' style={{height:'60%'}}>
        <img src={item.img} className='w-full h-full object-cover'/>

        {/* Top bar */}
        <div className='absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-4'>
          <span className='text-xs font-bold bg-[#0E9384] text-white px-3 py-1 rounded-full tracking-wide'>{item.category}</span>
          <div className='flex gap-1'>
            {feeds.map((_, i) => (
              <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-white' : 'w-2 bg-white/40'}`}/>
            ))}
          </div>
        </div>

        {/* Arrow buttons on image */}
        <div className='absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2'>
          <button onClick={prev} disabled={current === 0} className='bg-white/90 disabled:opacity-20 text-gray-700 rounded-full p-1.5 shadow-md hover:bg-white transition'>
            <IoIosArrowUp className='text-base'/>
          </button>
          <button onClick={next} disabled={current === feeds.length - 1} className='bg-white/90 disabled:opacity-20 text-gray-700 rounded-full p-1.5 shadow-md hover:bg-white transition'>
            <IoIosArrowDown className='text-base'/>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className='flex flex-col gap-3 px-5 py-4 flex-1'>

        {/* Meta */}
        <div className='flex items-center gap-2 text-xs text-gray-400'>
          <span>{item.date}</span>
          <span>·</span>
          <span>{item.time}</span>
        </div>

        {/* Title */}
        <h2 className='text-gray-900 text-lg font-bold leading-snug'>{item.title}</h2>

        {/* Divider */}
        <div className='h-px bg-neutral-100'/>

        {/* Description */}
        <p className='text-gray-500 text-sm leading-relaxed line-clamp-3'>{item.desc}</p>

        {/* Actions */}
        <div className='flex items-center justify-between mt-auto pt-2 border-t border-neutral-100'>
          <div className='flex items-center gap-4'>
            <button onClick={() => setLiked(l => ({...l, [current]: !l[current]}))} className='flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-500 transition'>
              {liked[current] ? <AiFillHeart className='text-red-500 text-lg'/> : <AiOutlineHeart className='text-lg'/>}
              <span className='text-xs'>{liked[current] ? 'Liked' : 'Like'}</span>
            </button>
            <button onClick={() => setSaved(s => ({...s, [current]: !s[current]}))} className='flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#0E9384] transition'>
              {saved[current] ? <BsBookmarkFill className='text-[#0E9384] text-lg'/> : <BsBookmark className='text-lg'/>}
              <span className='text-xs'>{saved[current] ? 'Saved' : 'Save'}</span>
            </button>
          </div>
          <button className='flex items-center gap-1 text-xs font-semibold text-[#0E9384] hover:underline'>
            Read More <HiArrowRight/>
          </button>
        </div>

      </div>
    </div>
  )
}

export default FeedReel
