import React from 'react'

export default function Cards() {
  return (
    <>
          <div className="p-5 bg-white h-[9.375rem] w-[55.625rem] rounded-[0.625rem]">
              <div className='w-[2.375rem] h-[2.375rem] bg-[#FF4C07] rounded-[0.938rem] relative mb-5'>
                  <div className='absolute text-white flex items-center justify-center text-[1.704rem] text-center inset-0 leading-[110%]'>1</div>
              </div>
              <p className='text-[#100500] font-medium text-[1.375rem] mb-2.5 leading-[110%] '>Выберите свою услугу</p>
              <p className='text-[1rem] leading-[115%] font-medium text-[#706966]'>Посмотрите все доступные услуги и найдите ту, что лучше всего соответствует вашим задачам</p>


          </div>

          <div className="p-5 bg-white h-[9.375rem] w-[55.625rem] rounded-[0.625rem]">
              <div className='w-[2.375rem] h-[2.375rem] bg-[#FF4C07] rounded-[0.938rem] relative mb-5'>
                  <div className='absolute text-white flex items-center justify-center text-[1.704rem] text-center inset-0 leading-[110%]'>2</div>
              </div>
              <p className='text-[#100500] font-medium text-[1.375rem] mb-2.5 leading-[110%] '>Оставьте заявку</p>
              <p className='text-[1rem] leading-[115%] font-medium text-[#706966]'>Оставьте свои контакты, и я свяжусь с вами для уточнения деталей и времени приезда</p>


          </div>

          <div className="p-5 bg-white h-[9.375rem] w-[55.625rem] rounded-[0.625rem]">
              <div className='w-[2.375rem] h-[2.375rem] bg-[#FF4C07] rounded-[0.938rem] relative mb-5'>
                  <div className='absolute text-white flex items-center justify-center text-[1.704rem] text-center inset-0 leading-[110%]'>3</div>
              </div>
              <p className='text-[#100500] font-medium text-[1.375rem] mb-2.5 leading-[110%] '>Выполнение работы</p>
              <p className='text-[1rem] leading-[115%] font-medium text-[#706966]'>Я приезжаю в удобное время, выполняю задачу аккуратно и качественно. Оплата только за результат</p>


          </div>
    </>
  )
}
