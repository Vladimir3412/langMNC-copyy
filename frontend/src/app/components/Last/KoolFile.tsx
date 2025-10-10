import React from 'react'
import Map from '../Map/Map'

export default function KoolFile() {
  return (
    <>
   <div className="bg-[#F5F5F5] p-[3.125rem]   ">
  <div className="bg-white rounded-[0.625rem] p-[3.125rem] flex items-start gap-[50px]">
    <Map />


  <div className=''>
      <p className='text-[2.5rem] font-medium leading-[110%] mb-5 '>Оставить
        <span className='text-[#FF4C07]'> заявку</span>
      </p>
      <p className='text-[1.125rem] leading-[110%] text-[#706966] mb-[1.875rem]'>Заполните короткую форму с именем и номером телефона — я свяжусь с вами, уточню детали и приеду в удобное время.</p>
      <p>Ваше имя</p>
  </div>

  </div>
</div>
    </>
    
  )
}
