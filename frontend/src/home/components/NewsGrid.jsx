import { useNavigate } from 'react-router-dom';
import { toSlug } from '../../shared/utils/slug';

function NewsGrid({ items = [] }) {
  const navigate = useNavigate();
  return (
    <div className='grid grid-cols-4 gap-6 w-full px-4'>
      {items.map((item, i) => (
        i % 4 !== 3 ? (
          // First 3 columns: image on top, title, desc below
          <div key={i} className='flex flex-col gap-2 cursor-pointer border-b border-neutral-200 pb-4' onClick={() => navigate(`/article/${toSlug(item.title)}`)}>
            {item.img && <img src={item.img} className='w-full h-40 rounded-lg object-cover'/>}
            <h2 className='text-semibol  font-extrabold leading-snug hover:underline line-clamp-2'>{item.title}</h2>
            <p className='text-sm text-gray-500 line-clamp-2'>{item.desc}</p>
            <span className='text-xs text-gray-400'>{item.time} | {item.category}</span>
          </div>
        ) : (
          // Last column: text only
          <div key={i} className='flex flex-col gap-2 cursor-pointer border-b border-neutral-200 pb-4' onClick={() => navigate(`/article/${toSlug(item.title)}`)}>
            <h2 className='text-base font-bold leading-snug hover:underline line-clamp-2'>{item.title}</h2>
            <p className='text-sm text-gray-500 line-clamp-2'>{item.desc}</p>
            <span className='text-xs text-gray-400'>{item.time} | {item.category}</span>
          </div>
        )
      ))}
    </div>
  )
}

export default NewsGrid
