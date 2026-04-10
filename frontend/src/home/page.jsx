import Navbar from '../shared/components/Navbar'
import Mostpopular from './components/Mostpopular'
import { useNavigate } from 'react-router-dom'
import { toSlug } from '../shared/utils/slug'
import Top60 from './components/Top60'
import Enterprenuarship from './components/Enterprenuarship'
import Podcast from './components/Podcast'
import International from './components/International'
import AudioPlayer from './components/AudioPlayer'
import NewsGrid from './components/NewsGrid'
import FounderOfTheDay from './components/FounderOfTheDay'
import FundingRound from './components/FundingRound'
import FlashNews from '../shared/components/FlashNews'
import Footer from '../shared/components/Footer'
import { CiPlay1 } from "react-icons/ci";
import { CiPause1 } from "react-icons/ci";
import NationalNews from './components/NationalNews'


function App() {
  const navigate = useNavigate()

  return (
    <div className="font-['Public_Sans']">
      <Navbar/>

      {/* top section: article + most popular */}
      <div className='flex flex-row gap-4 px-10 mt-6 border-b border-neutral-500/20 pb-6'>

        {/* article + image */}
        <div className='flex-1 flex flex-col gap-4'>
          <div className='flex flex-col gap-2 border-b border-neutral-200 pb-4'>
            <span className='text-xs text-gray-400 uppercase tracking-wide'>Analysis</span>
            <h2 className='text-5xl font-bold text-gray-900 leading-snug hover:text-[#0E9384] cursor-pointer'>Gupshup India’s profit falls 52% amid flat scale in FY25</h2>
            <div className='flex items-center gap-2 mt-1'>
              <img src='https://ik.imagekit.io/qwzhnpeqg/Classroom%20Mitra/Screenshot%202026-03-25%20011746.png' alt='author' className='w-7 h-7 rounded-full object-cover' />
              <span className='text-base text-[#0E9384] font-medium'>Shivam Kumar</span>
              <span className='text-base text-gray-400'>·</span>
              <span className='text-base text-gray-400'>Published - April 02, 2026 01:05 pm IST</span>
            </div>
          </div>
          <img src='https://img-cdn.publive.online/fit-in/853x480/filters:format(webp)/entrackr/media/media_files/2026/04/02/gupshup-2026-04-02-14-07-37.png' alt='news' className='w-full object-cover' />
        </div>

        {/* most popular */}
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

      </div>

      {/* Top60 section */}
      <div className='flex flex-col items-center  pb-10 px-5'>
        <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot_2026-04-04_174504-removebg-preview.png' className='h-40 mt-10'/>
        <AudioPlayer content='Iran punctures myth of US air invincibility with jet shootdowns. Stock Market Hits All Time High As Investors React To Budget. AI Revolution: How ChatGPT Is Changing The Way We Work. India Wins Test Series Against Australia In Final Match.'/>
        <div className='border border-neutral-500/30 w-full mt-6 mb-10'>


        </div>
        <Top60 items={[
          { title: 'From Noon To Palmonas— Indian Startups Raised $132 Mn This Week', img: 'https://inc42.com/cdn-cgi/image/quality=90/https://asset.inc42.com/2026/04/Funding-Galore-ftr-490x367.jpg' },
          { title: 'New-Age Tech Stocks Advance In Holiday-Curtailed Week, Ola Electric Top Gainer', img: 'https://inc42.com/cdn-cgi/image/quality=90/https://asset.inc42.com/2026/04/Feature-100-13-490x367.jpg' },
          { title: 'Ola Electric’s Roadster X+ Gets PLI Certification', img: 'https://inc42.com/cdn-cgi/image/quality=90/https://asset.inc42.com/2025/12/ola-electric-ebike-featured-1-490x367.jpg' },
          { title: 'Leap Cofounder’s New Venture Noon Raises $44 Mn To Scale AI-Native Product Desig...', img: 'https://inc42.com/cdn-cgi/image/quality=90/https://asset.inc42.com/2026/04/noon-Feature-Image-490x367.png' },
          { title: 'Yu Foods’ Revenue Doubles To ₹75 Cr In FY26: Cofounder Bharat Bhalla', img: 'https://inc42.com/cdn-cgi/image/quality=90/https://asset.inc42.com/2026/04/Yu-foods-ftr1-490x367.jpg' },
          { title: 'LPG Triggers Gig Workers’ Exodus, NeuroPixel Shuts Down & More', img: 'https://ik.imagekit.io/qwzhnpeqg/news%20blogy/iran-throws-trumps-war-plans-in-a-tizzy-by-downing-two-jets.jpg' },
          { title: 'Stock Market Hits All Time High As Investors React To Budget', img: 'https://inc42.com/cdn-cgi/image/quality=90/https://asset.inc42.com/2026/04/FTR-Daily-Brief-2026-04-03T004206.723-490x367.png' },
          { title: 'AI Revolution: How ChatGPT Is Changing The Way We Work', img: 'https://picsum.photos/seed/3/240/160' },
          { title: 'India Wins Test Series Against Australia In Final Match', img: 'https://picsum.photos/seed/4/240/160' },
          { title: 'RBI Cuts Repo Rate By 25 Basis Points To Boost Economy', img: 'https://picsum.photos/seed/5/240/160' },
        ]}/>
      </div>

      <div className='flex flex-col gap-6 mt-20 px-4 justify-center items-center'>
        <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot%202026-04-04%20232929.png' className='w-100 h-20'/>
                <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot%202026-04-04%20232641.png' className=''/>

        </div>

      {/* Enterprenuarship section */}
      <div className='w-full px-4 mt-10 border-b border-neutral-500/30'>
        <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot_2026-04-04_183412-removebg-preview%20(1).png' className='h-28 mb-4'/>
        <div className='flex flex-row gap-4'>
          <Enterprenuarship items={[
            { img: 'https://ik.imagekit.io/qwzhnpeqg/news%20blogy/image-1774617407319.png_mode=crop&crop=faces&ar=2_3A1&format=auto&w=640&q=75', title: 'New-Age Tech Stocks Advance In Holiday-Curtailed Week, Ola Electric Top Gainer', desc: '' },
            { img: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/entrackr/media/media_files/2025/12/01/garuda-aerospace-2025-12-01-13-57-49.png', title: 'Garuda Aerospace opts for confidential route for Rs 1,000 Cr IPO', desc: 'Indian startups have raised a record amount in the first quarter of 2026.' },
            { img: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/entrackr/media/media_files/2026/04/03/emami-axiom-2026-04-03-10-14-16.png', title: 'Emami to acquire Axiom Ayurveda in Rs 200 Cr deal', desc: 'A new wave of entrepreneurs from tier-2 and tier-3 cities are building solutions.' },
            { img: 'https://inc42.com/cdn-cgi/image/quality=90/https://asset.inc42.com/2021/10/Solethreads-Feature-490x367.png', title: 'Mirza International Acquires D2C Footwear Brand Solethreads', desc: 'Pope Leo chose to carry the cross for the entire Good Friday service.' },
            { img: 'https://inc42.com/cdn-cgi/image/quality=90/https://asset.inc42.com/2026/04/aquapulse-Feature-Image-490x367.png', title: 'Aquapulse Nets ₹25 Cr To Scale Aquaculture Network', desc: 'RBI has cut the repo rate to boost economic growth amid global uncertainty.' },
          ]}/>
        </div>
      </div>


      <Podcast items={[
        { cover: 'https://ik.imagekit.io/qwzhnpeqg/news%20blogy/WhatsAppImage2025-12-04at6-1765952970792.jpeg_mode=min&ar=16_3A9&format=auto&w=1080&q=75', title: 'RBI has cut the repo rate to boost economic growth amid global uncertainty', videoId: 'https://www.youtube.com/embed/9CANRnnWG9k?autoplay=1', category: 'Economy', duration: '3 min', date: 'Apr 04, 2026' },
        { cover: 'https://images.yourstory.com/cs/2/11718bd02d6d11e9aa979329348d4c3e/WhatsAppImage2025-11-27at11-1764222147572.jpeg?mode=min&ar=16%3A9&format=auto&w=256&q=75', title: 'Happiness is an exponential function of life', videoId: 'https://www.youtube.com/embed/9CANRnnWG9k?autoplay=1', category: 'Markets', duration: '5 min', date: 'Apr 04, 2026' },
        { cover: 'https://images.yourstory.com/cs/2/1a70b4f0170611edbdd8b5d28d859895/WhatsAppImage2025-10-31at18-1761915685491.jpeg?mode=min&ar=16%3A9&format=auto&w=256&q=75', title: 'How world economy is chnaging with AI', videoId: 'https://www.youtube.com/embed/9CANRnnWG9k?autoplay=1', category: 'AI', duration: '4 min', date: 'Apr 04, 2026' },
      ]}/>

      <div className='flex flex-col gap-6 mt-20 px-4 justify-center items-center' >
        <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot%202026-04-04%20222006.png' className='w-120 h-40'/>
        <International items={[
          { img: 'https://img-cdn.publive.online/fit-in/853x480/filters:format(webp)/entrackr/media/media_files/2026/04/04/image-4-apr-2026-04-04-10-31-15.png', title: 'Funding and acquisitions in Indian startup this week [Mar 30 - Apr 4]', desc: 'Ceasefire negotiations between Russia and Ukraine have begun in Geneva with international mediators.', category: 'World', date: 'Apr 04, 2026' },
          { img: 'https://picsum.photos/seed/21/400/300', title: 'Stock Market Hits All Time High As Investors React To Budget', desc: 'Indian stock markets surged to record highs as investors reacted positively to the union budget.' },
          { img: 'https://picsum.photos/seed/22/800/600', title: 'Iran punctures myth of US air invincibility with jet shootdowns' },
          { img: 'https://img-cdn.publive.online/fit-in/853x480/filters:format(webp)/entrackr/media/media_files/2026/04/01/image-q1-2026-04-01-12-48-30.png', title: 'Indian startup funding climbs to nearly $4 Bn in Q1 2026, powered by Neysa and early-stage deals', desc: 'Artificial intelligence tools are transforming workplaces across industries at an unprecedented pace.', category: 'AI', date: 'Apr 04, 2026' },
          { img: 'https://picsum.photos/seed/24/400/300', title: 'RBI Cuts Repo Rate By 25 Basis Points To Boost Economy', desc: 'The Reserve Bank of India has cut the repo rate to stimulate economic growth amid global uncertainty.' },
        ]}/>
      </div>

      <div className='flex flex-col gap-6 mt-20 px-4 justify-center items-center'>
        <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot_2026-04-04_204213-removebg-preview.png' className='w-120 h-40'/>
        <NewsGrid items={[
          { title: 'Iran punctures myth of US air invincibility with jet shootdowns', desc: 'Iran has claimed to have shot down two US jets, challenging the notion of US air superiority.', time: '4hr', category: 'War', img: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/indianstartupnews/media/media_files/2026/04/03/garuda-aerospace-ipo-2026-04-03-13-19-04.jpeg' },
          { title: 'Stock Market Hits All Time High As Investors React To Budget', desc: 'Indian stock markets surged to record highs as investors reacted positively to the union budget.', time: '2hr', category: 'Economy', img: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/indianstartupnews/media/media_files/2026/04/02/eternal-approves-74-lakh-stock-options-worth-rs-172-crore-for-employees-2026-04-02-19-21-00.png' },
          { title: 'AI Revolution: How ChatGPT Is Changing The Way We Work', desc: 'Artificial intelligence tools are transforming workplaces across industries at an unprecedented pace.', time: '6hr', category: 'AI', img: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/indianstartupnews/media/media_files/2026/04/02/ezeepay-launches-upi-cash-out-service-to-allow-easy-cash-withdrawals-at-retail-outlets-2026-04-02-16-47-36.png' },
          { title: 'India Wins Test Series Against Australia In Final Match', desc: 'India clinched the test series against Australia in a thrilling final match at the MCG.', time: '1hr', category: 'Sports' },
          { title: 'RBI Cuts Repo Rate By 25 Basis Points To Boost Economy', desc: 'The Reserve Bank of India has cut the repo rate to stimulate economic growth amid global uncertainty.', time: '3hr', category: 'Economy', img: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/indianstartupnews/media/media_files/2026/04/02/nodwin-gaming-brings-back-ex-ceo-sidharth-kedia-2026-04-02-11-51-34.png' },
          { title: 'How Young Entrepreneurs Are Reshaping Rural India With Tech', desc: 'A new wave of entrepreneurs from tier-2 and tier-3 cities are building solutions for agriculture.', time: '5hr', category: 'Startup', img: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/indianstartupnews/media/media_files/2026/04/01/employee-questions-13-hour-daily-work-schedule-2026-04-01-20-42-59.png' },
          { title: 'Pope Leo first pontiff in decades to carry cross for Good Friday', desc: 'Pope Leo chose to carry the cross for the entire Good Friday service, marking a historic moment.', time: '7hr', category: 'World', img: 'https://img-cdn.publive.online/fit-in/580x348/filters:format(webp)/indianstartupnews/media/media_files/2026/04/01/ramesh-dugar-founder-and-md-of-dugar-finance-2026-04-01-14-05-38.png' },
          { title: 'Russia Ukraine War Updates: Ceasefire Talks Begin In Geneva', desc: 'Ceasefire negotiations between Russia and Ukraine have begun in Geneva with international mediators.', time: '8hr', category: 'World' },
        ]}/>
      </div>


{/* Funding round  */}
      <div className='flex flex-col gap-6 mt-20 px-4'>
        <FundingRound items={[
          { sectionImg: 'https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot_2026-04-04_222530-removebg-preview.png', img: 'https://picsum.photos/seed/40/400/200', title: 'OYO Rooms Raises Funding Across Multiple Rounds', desc: 'OYO has raised significant capital from global investors to expand its hospitality network worldwide.', timeline: ['Seed funding from angel investors', 'Series A led by Lightspeed Ventures', 'Series B with SoftBank participation'] },
          { img: 'https://images.yourstory.com/cs/2/d99b1110116911ed9e63f54395117598/USETHIS--NewPPTTemplates-2026-04-01T125043-1775028128349.png?fm=auto&ar=2:1&mode=crop&crop=faces', title: 'Zepto Secures Major Investment From Global Funds', desc: 'Zepto has rapidly grown its quick commerce business with strong backing from top venture capital firms.', timeline: ['Pre-seed round from Y Combinator', 'Series A led by Nexus Venture Partners', 'Series B with global fund participation'] },
          { img: 'https://images.yourstory.com/cs/2/d99b1110116911ed9e63f54395117598/Imagedtwd-1774867225843.jpg?fm=auto&ar=2:1&mode=crop&crop=faces', title: 'Meesho Grows With Backing From SoftBank', desc: 'Meesho has transformed social commerce in India with consistent funding from marquee investors.', timeline: ['Seed round from SAIF Partners', 'Series B led by Naspers', 'Series C with SoftBank Vision Fund'] },
          { img: 'https://images.yourstory.com/cs/286/d99b1110116911ed9e63f54395117598/USETHIS--NewPPTTemplates-2026-03-31T115822-1774938550075.png', title: 'CRED Raises Funds To Expand Credit Ecosystem', desc: 'CRED has built a premium credit card rewards platform backed by top global investors.', timeline: ['Angel round from early backers', 'Series A led by Sequoia Capital', 'Series D at $2.2 billion valuation'] },
        ]}/>
      </div>

<div className='flex flex-col gap-6 mt-20 px-4 justify-center '>
  <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot_2026-04-04_210742-removebg-preview.png' className='w-120 h-40'/>
  <FounderOfTheDay
    name='Shivam Kumar'
    post='CEO, PlusDSA'
    img='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot%202026-03-25%20011746.png'
    sections={[
      { title: 'Who Is This', content: 'Ritesh Agarwal is the founder and CEO of OYO Rooms, one of the world largest hospitality companies. He started OYO at the age of 19.' },
      { title: 'Early Life', content: 'Born in Bissam Cuttack, Odisha. Dropped out of college to pursue entrepreneurship. Thiel Fellow and Forbes 30 Under 30.' },
      { title: 'Vision', content: 'His vision is to make quality stays accessible and affordable for everyone across the globe using technology.' },
      { title: 'What He Does', content: 'He leads OYO Rooms, a global hospitality chain operating in over 80 countries with millions of listed rooms powered by technology.' },
      { title: 'Achievements', content: 'Youngest Thiel Fellow. Built OYO from a single hotel to a $10 billion global brand in under a decade.' },
      { title: 'Profile', content: 'Serial entrepreneur, investor, and philanthropist. Passionate about solving real-world problems through innovation and scale.' },
    ]}
  />
</div>

<div className='flex flex-col gap-6 mt-20 px-4 justify-center items-center'>
  <img src='https://ik.imagekit.io/qwzhnpeqg/news%20blogy/Screenshot_2026-04-04_230513-removebg-preview.png' className='w-100 h-20'/>
  <div className='grid grid-cols-4 gap-6 w-full px-4 mt-6'>
    {[
      { img: 'https://picsum.photos/seed/f1/400/200', time: '10:30 AM', date: 'Apr 04, 2026', updatedAt: '10:45 AM', title: 'Iran punctures myth of US air invincibility with jet shootdowns', desc: 'Iran has claimed to have shot down two US jets, challenging the notion of US air superiority.', tag: 'Breaking News' },
      { img: 'https://picsum.photos/seed/f2/400/200', time: '11:00 AM', date: 'Apr 04, 2026', updatedAt: '11:15 AM', title: 'Stock Market Hits All Time High As Investors React To Budget', desc: 'Indian stock markets surged to record highs as investors reacted positively to the union budget.', tag: 'Markets' },
      { img: 'https://picsum.photos/seed/f3/400/200', time: '12:00 PM', date: 'Apr 04, 2026', updatedAt: '12:20 PM', title: 'AI Revolution: How ChatGPT Is Changing The Way We Work', desc: 'Artificial intelligence tools are transforming workplaces across industries at an unprecedented pace.', tag: 'Technology' },
      { img: 'https://picsum.photos/seed/f4/400/200', time: '01:00 PM', date: 'Apr 04, 2026', updatedAt: '01:10 PM', title: 'India Wins Test Series Against Australia In Final Match', desc: 'India clinched the test series against Australia in a thrilling final match at the MCG.', tag: 'Sports' },
    ].map((item, i) => <FlashNews key={i} {...item}/>)}
  </div>


  <button className='text-white/90 text-semibold tex-md border border-neutral-500/30 bg-black  py-1 px-6' >Load more</button>
  </div>

           <Footer/>

    </div>

  )
}

export default App

