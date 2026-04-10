import React, { useState } from 'react'

const demoSummary = 'This article discusses the major developments surrounding the topic. According to experts, the situation has been evolving rapidly with significant implications for the broader community. Key stakeholders have responded with cautious optimism, while analysts suggest that long-term consequences could reshape existing dynamics. The story continues to develop as more information becomes available from ground sources.'

function Aisummary() {
  const [open, setOpen] = useState(false)

  return (
    <div className='my-4'>
        
      <button
        onClick={() => setOpen(!open)}
        className='flex items-center gap-2 px-4 py-2 border border-[#0E9384] rounded-full text-sm font-semibold text-[#0E9384] hover:bg-white hover:text-[#0E9384] transition'
      >
        <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot_2026-04-04_214923-removebg-preview.png?updatedAt=1775319614113' className='w-5 h-5'/>
        {open ? 'Hide AI Summary' : 'Summarise with AI'}
      </button>

      {/* AI Response */}
      {open && (
        <div className='mt-3 border border-[#0E9384]/30 rounded-md bg-[#0E9384]/5 p-4 flex flex-col gap-2'>
          <div className='flex items-center gap-2'>
            <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot_2026-04-04_214923-removebg-preview.png?updatedAt=1775319614113' className='w-6 h-6'/>
            <span className='text-sm font-bold text-[#0E9384]'>AI Summary</span>
          </div>
          <p className='text-sm text-gray-600 leading-relaxed'>{demoSummary}</p>
        </div>
      )}
    </div>
  )
}

export default Aisummary
