import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../../shared/components/Navbar'
import Footer from '../../shared/components/Footer'
import BlogyAds from '../../shared/components/BlogyAds'
import { CiShare1 } from "react-icons/ci";
import Mostpopular from '../../home/components/Mostpopular';
import { TiBook } from "react-icons/ti";
import SubscribeNewsletter from '../../shared/components/SubscribeNewsletter';
import  Similararticles from './component/Similararticles';
import  Aisummary from './component/Aisummary';


function ArticlePage() {
  const { slug } = useParams()
  const navigate = useNavigate()

  // Slug se title reconstruct karo
  const title = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

  return (
    <div className="font-['Public_Sans']">
      <Navbar/>
      <div className='flex flex-col lg:flex-row gap-10 max-w-7xl mx-auto px-6 py-10 flex flex-row justify-center' >


            <div className='max-w-5xl  mx-auto px-6 py-10'>


        {/* Title */}
        <h1 className='text-5xl  font-bold text-gray-900 leading-snug mb-4'>{title}</h1>

        {/* Author */}
        <div className='flex items-center justify-between gap-2 mb-6 border-b pb-5 border-neutral-500/30'>
            <div className='flex items-center gap-2'>
                          <img src='https://ik.imagekit.io/qwzhnpeqg/Classroom%20Mitra/Screenshot%202026-03-25%20011746.png' className='w-8 h-8 rounded-full object-cover'/>
          <span className='text-sm text-neutral-500/80 font-medium'>Shivam Kumar</span>

            </div>
            <div className='flex items-center gap-2'>

          <span className='text-gray-300'>·</span>
          <span className='text-sm text-neutral-500/80'>Published Apr 04, 2026</span>
          <CiShare1 className='text-xl text-neutral-500/80 cursor-pointer hover:text-neutral-500 transition'/>
          <TiBook className='text-xl text-neutral-500/80 cursor-pointer hover:text-neutral-500 transition' onClick={() => navigate(`/article/${slug}/read`)}/>
          </div>
        </div>

        {/* Cover Image */}
        <img src='https://images.yourstory.com/cs/4/c5c652a0fb5a11eca125d7821ea2fbc4/WomenBuildingforBharat1600x900-1775455938866.jpg?mode=fit&crop=faces&ar=16%3A9&format=auto&w=1920&q=75' className='  mb-8'/>

        {/* Article Body */}
        <div className='flex flex-col gap-4 text-gray-700 text-base leading-relaxed'>
          <p>This is a detailed article about <strong>{title}</strong>. The story has been developing over the past few days and our reporters have been closely following every update from the ground.</p>
          <p>According to sources familiar with the matter, the situation has been evolving rapidly. Experts from various fields have weighed in on the implications of these developments for the broader region and global community.</p>
          <p>The impact of this news has been felt across multiple sectors. Markets reacted swiftly, with analysts noting that the long-term consequences could reshape the existing dynamics in significant ways.</p>
          <Aisummary/>
          <p>Government officials have yet to release an official statement, but insiders suggest that a response is being prepared. Meanwhile, citizens and stakeholders are closely watching how the situation unfolds in the coming days.</p>
          <p>Our team will continue to provide live updates as more information becomes available. Stay tuned to Blogy for the latest developments on this story.</p>
          <SubscribeNewsletter/>
        </div>

      </div>



<div>


                <div className='w-80 flex-shrink-0 border border-neutral-200 p-3'>
                  <div className='flex flex-row items-center mb-4 gap-2'>
                    <div className='flex flex-col flex-[3] gap-[3px]' style={{width:'60%'}}>
                      <span className='block h-[1px] w-full' style={{background:'linear-gradient(to right, transparent, #d1d5db 40%, #d1d5db 60%, transparent)'}}></span>
                      <span className='block h-[2px] w-full' style={{background:'linear-gradient(to right, transparent, #d1d5db 40%, #d1d5db 60%, transparent)'}}></span>
                    </div>
                    <h1 className='text-2xl font-semibold text-center whitespace-nowrap'>Most<span className='text-[#0E9384]'> Popular</span> News</h1>
                    <div className='flex flex-col flex-[3] gap-[3px]' style={{width:'60%'}}>
                      <span className='block h-[2px] w-full' style={{background:'linear-gradient(to right, transparent, #d1d5db 40%, #d1d5db 60%, transparent)'}}></span>
                      <span className='block h-[1px] w-full' style={{background:'linear-gradient(to right, transparent, #d1d5db 40%, #d1d5db 60%, transparent)'}}></span>
                    </div>
                  </div>
                  <Mostpopular items={[
                    { image: 'https://img-cdn.publive.online/fit-in/1280x960/entrackr/media/media_files/2026/04/02/naukri-2026-04-02-12-33-25.png', category: 'Startup', title: 'Info Edge’s Naukri CBO Pawan Goyal resigns' },
                    { image: 'https://img-cdn.publive.online/fit-in/1280x960/entrackr/media/media_files/2026/04/02/ixigo-2026-04-02-10-24-42.png', category: 'Sports', title: 'ixigo-backed SqaaS launches AI agent platform ShellBot' },
                    { image: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/entrackr/media/media_files/2026/03/30/xyxx-damensch-2026-03-30-10-03-46.png', category: 'AI', title: 'D2C innerwear brands XYXX, DaMENSCH scale up in FY25,' },
                    { image: 'https://img-cdn.publive.online/fit-in/1280x960/entrackr/media/media_files/2026/04/01/xovian-aerospace-2026-04-01-14-51-48.png', category: 'War', title: 'Xovian Aerospace raises $2 Mn led by Ashish Kacholia' },
                    { image: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/entrackr/media/media_files/2024/12/08/9RNffMxILDmdpXVQAWTA.png', category: 'Economy', title: 'Myntra CEO Nandita Sinha to step down: Report' },
                                { image: 'https://img-cdn.publive.online/fit-in/853x480/filters:format(webp)/entrackr/media/media_files/2026/04/03/uppercase-2026-04-03-13-05-10.png', category: 'Economy', title: 'Exclusive: Uppercase raises fresh capital from existing investors' },
        
                  ]}/>
                </div>

                <BlogyAds/>
                </div>

        
      </div>
  
  <Similararticles/>
      <Footer/>
    </div>
  )
}

export default ArticlePage
