"use client"; 
import React from 'react'
import Map from '../Map/Map'
import PhoneForm from '../Last/PhoneForm'
import { Element } from 'react-scroll';

export default function KoolFile() {
  return (
    <>

      <Element name="formBlock">
   <div className="bg-[#F5F5F5] p-[3.125rem]   ">
  <div className="bg-white rounded-[0.625rem] p-[3.125rem] flex items-start gap-[50px]">
    <Map />


          <div className='flex-1'>
      <p className='text-[2.5rem] font-medium leading-[110%] mb-5'>Оставить
        <span className='text-[#FF4C07]'> заявку</span>
      </p>
            <p className='text-[1.125rem] leading-[110%] text-[#706966] mb-[1.875rem]  font-medium w-full md:max-w-[835px] mx-auto'>Заполните короткую форму с именем и номером телефона — я свяжусь с вами, уточню детали и приеду в удобное время.</p>       
               <PhoneForm />

            {/* <h1 className='mt-5 text-[0.875rem] mb-[0.625rem] text-[#100500] leading-[115%] font-medium '>Электронная почта 
              <span className='text-[#BDBDBD]'> (необязательно)</span>
            </h1>

            <input
              type="text"
              placeholder="Напишите вашу почту"
              className="w-full border font-medium border-[#E0E0E0] rounded-[0.625rem] px-4 py-[0.875rem] text-[1rem] outline-none  transition-colors leading-[115%] mb-5"
            /> */}
            <h1 className='text-[0.875rem] mb-[0.625rem] text-[#100500] leading-[115%] font-medium mt-5'>Описание</h1>
            <textarea
              placeholder="Напишите нужную вам услугу"
              className="w-full border font-medium border-[#E0E0E0] rounded-[0.625rem] px-4 py-3 text-[1rem] outline-none transition-colors leading-[115%] resize-none h-[150px] mb-8"
            />

              
            <button className='bg-[#FF4C07] rounded-[0.313rem] px-[2.375rem] py-[1.063rem] text-white text-[1.125rem] '>
              Отправить
            </button>


  </div>
</div>

      </div>
      </Element>
    </>
    
  )
}
