import { useNavigate } from 'react-router-dom';
import { toSlug } from '../../shared/utils/slug';

function MostPopular({ items = [] }) {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col'>
      {items.map((item, i) => (
        <div key={i} onClick={() => navigate(`/article/${toSlug(item.title)}`)} className='flex items-center gap-3 cursor-pointer group px-3 py-3 hover:bg-gray-50 transition-colors rounded-xl'>

          {/* image */}
          <div className='relative'>
            <span className='block  rounded-sm text-[10px] bg-red-500/70 text-white px-1 py-[1px] w-fit mb-1'>{item.category}</span>
            <img src={item.image} alt={item.title} className='w-[120px] h-[80px] object-cover' />
            <div className='absolute inset-0 bg-[#0E9384]/0 group-hover:bg-[#0E9384]/10 transition-colors'/>
          </div>

          <div className='flex flex-col gap-1'>
            <p className='text-[13px] font-semibold text-gray-800 group-hover:text-[#0E9384] transition-colors leading-[18px] w-28'>
              {item.title}
            </p>
          </div>

        </div>
      ))}
    </div>
  )
}

export default MostPopular
