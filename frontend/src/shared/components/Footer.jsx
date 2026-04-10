import React from 'react'
import { CiLinkedin } from 'react-icons/ci'
import { AiOutlineYoutube } from 'react-icons/ai'

function Footer() {
  return (
    <footer className="font-['Public_Sans'] border-t border-neutral-200 mt-20 px-10 py-3 bg-white flex items-center justify-between">
      
      {/* Logo + Name */}
      <div className='flex items-center gap-2'>
        <img src='/logo.svg' className='h-8'/>
        <span className='text-[#0E9384] font-bold text-lg'>Blogy</span>
      </div>

      {/* Links */}
      <div className='flex items-center gap-6 text-sm text-gray-500'>
        <span className='hover:text-[#0E9384] cursor-pointer'>Contact</span>
        <span className='text-neutral-300'>|</span>
        <span className='hover:text-[#0E9384] cursor-pointer'>Privacy Policy</span>
        <span className='text-neutral-300'>|</span>
        <span className='hover:text-[#0E9384] cursor-pointer'>About</span>
        <span className='text-neutral-300'>|</span>
        <span className='hover:text-[#0E9384] cursor-pointer'>Blogy.in</span>
      </div>

      {/* Copyright */}
      <span className='text-xs text-gray-400'>© 2026 Blogy.in</span>

      {/* Social */}
      <div className='flex items-center gap-3 text-gray-400'>
        <span className='text-xs'>Follow us on:</span>
        <a href='https://www.youtube.com/channel/UCxVfXSsMmm8yQIUMKF8EZDQ' target='_blank' rel='noreferrer' className='hover:text-red-500 transition'>
          <AiOutlineYoutube className='text-xl'/>
        </a>
        <a href='https://www.linkedin.com/company/blogyy/' target='_blank' rel='noreferrer' className='hover:text-blue-600 transition'>
          <CiLinkedin className='text-xl'/>
        </a>
      </div>

    </footer>
  )
}

export default Footer
