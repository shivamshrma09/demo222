//react-icons
import { CiMenuFries, CiSearch } from "react-icons/ci";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { useState , useEffect} from 'react';
import React from 'react';
import { useLocation } from 'react-router-dom';
import { TiWeatherPartlySunny } from "react-icons/ti";
import { RxCross2 } from "react-icons/rx";
import { GoDot } from "react-icons/go";
import Newsletter from './Newsletter';
import NewsCard from './NewsCard';
import FeedReel from './FeedReel';
import Login from './Login';
import Signup from './Signup';

function Navbar() {
  const [openIndex, setOpenIndex] = useState(null)
  const [newsletterOpen, setNewsletterOpen] = useState(false)
  const [feedOpen, setFeedOpen] = useState(false)
  const [authModal, setAuthModal] = useState(null)
  const { pathname } = useLocation()
  const crumbs = pathname.split('/').filter(Boolean)
  const menuRef = React.useRef(null)
  const [menuBottom, setMenuBottom] = useState(0)
  const [index, setIndex] = useState(0);


  const menuItems = [
  { label: 'Stock Market', dropdown: [{ 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    }
  ] },
 
                    { label: 'Flash News', dropdown: [], highlight: false },

     { label: 'Top 60', dropdown: [], highlight: false },
   
  { label: 'India', dropdown: 
    [{ 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    }
  ]},
  { label: 'International', dropdown:[{ 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    }
  ] },
  { label: 'AI', dropdown: [{ 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    }
  ] },
  { label: 'Economic', dropdown: [{ 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    },
    { 
      title:"After 16 years in power, could Viktor Orban finally be unseated?",
      img:'https://images.yourstory.com/cs/5/80396100-2d6d-11e9-aa97-9329348d4c3e/Incubator1565935018542.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75'
    }
  ] },
    { label: 'Founder Of The Day', dropdown: [], highlight: false },
     { label: 'Newsletter', dropdown: [], highlight: false },

]


const newsHeadlines = [
  "Railways data leak and for 5hr many websites gets shutdown",
  "Stock Market Hits All Time High As Investors React To Budget",
  "AI Revolution: How ChatGPT Is Changing The Way We Work",
  "India Wins Test Series Against Australia In Final Match"
];

  const updateMenuBottom = () => {
    if (menuRef.current) {
      setMenuBottom(menuRef.current.getBoundingClientRect().bottom)
    }
  }

  React.useEffect(() => {
    updateMenuBottom()
    window.addEventListener('scroll', updateMenuBottom)
    return () => window.removeEventListener('scroll', updateMenuBottom)
  }, [openIndex])


  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % newsHeadlines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-['Public_Sans'] ">
      {/* navbar upper part */}
      <div className='flex md:flex-row items-center justify-between px-4 py-2'>
        <CiMenuFries />

        <div className='flex  justify-center items-center gap-2 '>
          <img src='/logo.svg' alt='logo' absolute left-10 className='h-40' />
          <span className='text-[#0E9384] font-semibold text-[40px] '>Blogy</span>
        </div>

        <div className='flex flex-col  gap-1' >
        <div className='flex items-center gap-3 justify-end'>
          <button onClick={() => setFeedOpen(true)} className='border-[#0E9384] border-1 bg-white py-1 px-5 font-semibold text-[#0E9384] rounded-sm hover:bg-white hover:text-[#0E9384]'>News Feed</button>
          <button onClick={() => setAuthModal('signup')} className='border-neutral-500/30 border-2 bg-[#0E9384] py-1 px-5 font-semibold text-white rounded-sm hover:bg-white hover:text-[#0E9384]'>Sign In</button>
          <CiSearch className='font-bold text-xl' />
        </div>
        <div className='text-xs text-gray-400 mt-1 flex items-center justify-end gap-1'>Sat, Apr 04, 2026 | New Delhi 28°C <TiWeatherPartlySunny className='text-lg'/></div>
        </div>
      </div>

      {/* select menu */}
      <div ref={menuRef} className="lg:px-50 border py-2 border-neutral-500/30 flex flex-row justify-between">
        {menuItems.map((item, i) => (
          <div key={i} className='relative'>
            <div
              className={`flex items-center gap-1  font-semibold cursor-pointer ${item.highlight ? 'px-2 py-1 text-[#0E9384] animate-pulse-bg' : ''}`}
              onClick={(e) => { e.stopPropagation(); if(item.label === 'Newsletter') { setNewsletterOpen(true); } else { item.dropdown.length && setOpenIndex(openIndex === i ? null : i) } }}
            >
              {item.label}
              {item.dropdown.length > 0 && (openIndex === i ? <IoIosArrowUp /> : <IoIosArrowDown />)}
            </div>

            {/* dropdown */}
            {openIndex === i && (
              <div className='fixed left-0 bg-white border border-neutral-500/10 shadow-2xl z-50 px-8 py-6' style={{width:'100vw', top: menuBottom}}>
                <div className='flex items-center justify-end mb-5 pb-3  '>
                  <RxCross2 className='cursor-pointer text-lg text-gray-400 hover:text-black transition' onClick={(e) => { e.stopPropagation(); setOpenIndex(null); }} />
                </div>

                <div className='grid grid-cols-3 gap-5'>
                  {item.dropdown.map((d, j) => (
                    <div key={j} className='group cursor-pointer overflow-hidden border border-neutral-500/10 hover:border-neutral-500/30 '>
                      <p className='text-xl  px-3 pt-3 pb-2 line-clamp-2 group-hover:underline hover:font-semibold transition-colors leading-snug' >{d.title}</p>
                      <img src={d.img} alt={d.title} className='w-full  object-cover'/>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>


<div className="w-full flex justify-center" >
  <div className='mt-5 px-4 py-1 w-[90%] md:w-[600px] text-sm border border-neutral-500/30 rounded-lg text-gray-500 flex items-center gap-2'>
    
    <div className="flex items-center gap-1 flex-shrink-0">
      <GoDot className="text-xl text-red-500" />
      <h3 className='text-red-500 font-semibold whitespace-nowrap'>Headlines</h3>
    </div>

    <div className="h-4 w-[1px] bg-neutral-300 mx-1 flex-shrink-0"></div>

    <div className="flex-1 overflow-hidden">
      <span className="block truncate animate-fade-in" key={index}>
        {newsHeadlines[index]}...
      </span>
    </div>

  </div>
</div>


      {/* route location */}
      <div className='px-4 py-1 text-sm text-gray-500 flex items-center gap-1'>
        {crumbs.map((crumb, i) => (
          <span key={i} className='flex items-center gap-1'>
            <span className='text-[#0E9384] capitalize'>/{crumb}</span>
            {i < crumbs.length - 1 && <span>/</span>}
          </span>
        ))}
      </div>

      {/* Auth Modal */}
      {authModal && (
        <div className='fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4' onClick={() => setAuthModal(null)}>
          <div className='relative w-full max-w-md' onClick={e => e.stopPropagation()}>
            <button className='absolute -top-8 right-0 text-white text-2xl' onClick={() => setAuthModal(null)}>
              <RxCross2 />
            </button>
            {authModal === 'login'
              ? <Login onSwitch={() => setAuthModal('signup')} onClose={() => setAuthModal(null)} />
              : <Signup onSwitch={() => setAuthModal('login')} onClose={() => setAuthModal(null)} />}
          </div>
        </div>
      )}

      {/* Newsletter Modal */}
      <Newsletter open={newsletterOpen} onClose={() => setNewsletterOpen(false)}/>

      {/* News Feed Drawer - Reel Style */}
      {feedOpen && (
        <div className='fixed inset-0 bg-black/90 z-50 flex items-center justify-center' onClick={() => setFeedOpen(false)}>
          <div className='relative w-[380px] h-[85vh] flex flex-col' onClick={e => e.stopPropagation()}>
            
            {/* Close */}
            <button className='absolute -top-8 right-0 text-white text-2xl z-10' onClick={() => setFeedOpen(false)}>
              <RxCross2/>
            </button>

            <FeedReel/>
          </div>
        </div>
      )}

    </div>
  )
}

export default Navbar
