import React from 'react'
import Image from "next/image";
import { siteConfig } from '@/config/site.config';
import Cards from './cards';

export default function Points() {
  return (
    <>
    <div className='p-[3.125rem] relative flex'>

              <div className='flex-1 mr-5'>
                  <Image
                      src="/bguzorpoint.png"
                      alt="bguzorpoint"
                      width={103}
                      height={119}
                      className="mb-9"
                  />
                  <div className='flex flex-col mb-5'>
                      <p className="text-[2.5rem] font-medium leading-[110%]">
                          Подробный порядок
                          <span className="text-[#FF4C07]"> выполнения</span>
                      </p>
                      <p className="text-[2.5rem] font-medium leading-[110%] text-[#FF4C07]">
                          услуги
                      </p>
                  </div>
                  <div className='mb-[6.313rem] '>

                      <p className='text-[1.125rem] leading-[110%] font-medium text-[#706966] max-w-[55.625rem] '>{siteConfig.points.titleLine}</p>

                  </div>
                  <Image
                      src="/orangecircle.png"
                      alt="orangecircle.png"
                      width={64}
                      height={64}
                      className="absolute  left-[45.625rem]"
                  />

              </div>

              <div className="flex flex-col space-y-5 p-5">
                  <Cards/>
         
              </div>
      
    </div>
    
    

    
    </>
  )
}
