import React from 'react'
import CardFirst from './CardFirst';
import CardTwo from './CardTwo';
import CardThree from './CardThree';
import CardFour from './CardFour';
import { siteConfig } from '@/config/site.config';

export default function ServicesBlock() {
  return (

     <>
      <div className='p-[3.125rem]'>
      <section className="flex flex-col justify-center items-center text-center ">
        <h2 className="text-[2.5rem] leading-[110%] font-semibold text-[#100500]">
          Ознакомьтесь с широким спектром
        </h2>
        <h2 className="text-[2.5rem] leading-[110%] font-semibold text-[#FF4C07]">
          профессиональных услуг
        </h2>    
      </section>

        <div className='py-[2.5rem] '>

          <div className='flex gap-[1.25rem]'>
            <CardFirst/>   
            <CardTwo/>
            <CardThree/>
            <CardFour/>
          </div>
        </div>

        <section className='flex flex-col justify-center items-center text-center'>
          <h1 className='items-center justify-center text-center leading-[110%] text-[#100500] text-[1.125rem] font-medium'>{siteConfig.servicesBlock.titleLine}</h1>
          <h2 className="text-[1.125rem] leading-[110%] font-medium text-[#100500] mb-5">
            {siteConfig.servicesBlock.titleLine1}
          </h2>
          <button className='px-[27px] py-[17px] rounded-[5px] text-white text-[1.125rem] bg-[#FF4C07]'>Связаться</button>

        </section>

      </div>

     </>
             
  )
}
