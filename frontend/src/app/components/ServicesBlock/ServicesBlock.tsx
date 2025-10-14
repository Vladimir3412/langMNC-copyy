import React from 'react'
import CardFirst from './CardFirst';
import CardTwo from './CardTwo';
import CardThree from './CardThree';
import CardFour from './CardFour';
import { siteConfig } from '@/config/site.config';

export default function ServicesBlock() {
  return (

     <>
      <div className='px-4 py-5 md:p-[3.125rem]'>
      <section className="flex flex-col justify-center items-center text-center ">
        <h2 className="text-[1.875em] md:text-[2.5rem] leading-[110%] font-semibold text-[#100500]">
          Ознакомьтесь с широким спектром
        </h2>
        <h2 className="text-[1.875em] md:text-[2.5rem] leading-[110%] font-semibold text-[#FF4C07]">
          профессиональных услуг
        </h2>    
      </section>

        <div className='py-5 xl:py-[2.5rem] '>

          <div className='
      grid 
      grid-cols-1 
      sm:grid-cols-2 
      lg:grid-cols-4 
      gap-5
      justify-items-center
          '>
            <CardFirst/>   
            <CardTwo/>
            <CardThree/>
            <CardFour/>
          </div>
        </div>

        <section className='flex flex-col justify-center items-center text-center'>
          <h1 className='items-center justify-center text-center leading-[110%] text-[#100500] text-[1.125rem] font-medium'>{siteConfig.servicesBlock.titleLine}</h1>
          <h2 className="text-[1rem] leading-[115%] md:text-[1.125rem] md:leading-[110%] font-medium text-[#100500] mb-5">
            {siteConfig.servicesBlock.titleLine1}
          </h2>
          <button className='px-[27px] py-[17px] rounded-[5px] text-white text-[1.125rem] bg-[#FF4C07]'>Связаться</button>
        </section>

      </div>

     </>
             
  )
}
