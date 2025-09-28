import React from 'react'
import Image from "next/image";


export default function ReviewOne() {
  return (
   <>
          <div className='w-full max-w-[31.25rem] bg-[#F5F5F5] rounded-[0.625rem] p-5 sm:p-4 '>
                         <div className='flex items-center justify-between w-full mb-5 sm:mb-4'>
                             <div className='flex items-center space-x-[0.313rem]'>
                                 <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                 <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                 <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                 <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                 <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                 <p className='text-[1.125rem] leading-none font-medium ml-[6px]'>5.0</p>
                             </div>
                             <p className='text-[1.125rem] leading-none font-medium text-[#BDBDBD]'>12.02.2025</p>
                         </div>
                         
              <div className='flex items-center space-x-[0.313rem] mb-[0.75rem] sm:mb-[0.75rem]'>
                         <p className='text-[1.125rem] leading-[110%] font-medium text-[#BDBDBD]'>Задача:</p>
                             <p className='text-[1.125rem] font-medium text-[#100500] leading-[110%]'>Сборка шкафа</p>
                         </div>
                         <section className='max-w-[28.75rem] text-[1.125rem] leading-[140%] font-medium mb-5'>
                             Отличный мастер! Приехал вовремя, собрал шкаф быстро и аккуратно. Всё объяснил, помог даже с мелочами. Очень доволен, буду обращаться ещё.
                         </section>
   
                         <div className='flex items-center space-x-[0.875rem]'>
                         <Image src="/avatarka1.png" alt="avatarka" width={50} height={50} />
                         <div className='flex flex-col  '>
   
                                 <p className='text-[1.125rem] font-medium text-[#100500] leading-[110%] mb-[0.3rem]'>Emilly Carter</p>
                                 <p className='text-[0.875rem] font-medium text-[#BDBDBD] leading-[115%]'>Домовладелец</p>
   
                         </div>
                             
                         </div>
                            
                     </div>
   </>
  )
}
