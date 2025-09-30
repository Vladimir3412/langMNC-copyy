import React from 'react'
import Image from "next/image";

export default function Comfortable() {
  return (
    <>
          <div className="p-[50px] flex">
              {/* левая колонка с картинками */}
              <div className="flex flex-col">
                  <Image
                      src="/orangecircle.png"
                      alt="orangecircle.png"
                      width={64}
                      height={64}
                      className="absolute left-[14.813rem] mt-[1.188rem]"
                  />
                  <Image
                      src="/bguzorpoint.png"
                      alt="bguzorpoint"
                      width={103}
                      height={119}
                      className="mb-[5.063rem]"
                  />
                  <Image
                      src="/Comfortable1.png"
                      alt="Comfortable1"
                      width={315}
                      height={400}
                  />
              </div>

              {/* правая колонка с текстом */}
              <div className="ml-[1.25rem] flex flex-col space-y-5">
                  <Image
                      src="/Comfortable2.png"
                      alt="Comfortable2"
                      width={315}
                      height={320}
                  />
{/* тут хуйня исправить вместо костыля сделать нормально, чтоб растягивался блок */}
                  <div className="bg-[#040615] w-[19.588rem] h-[16.6rem] rounded-[0.625rem] relative flex flex-col items-center">
                                       
                                       <div className="flex items-center justify-center rounded-full w-[4.375rem] h-[4.375rem] bg-[#181926] backdrop-blur-md border border-white/20 mt-[30px]">
                                           <Image
                                               src="/smileFace.png"
                                                 alt="smileFace"
                                               width={30}
                                               height={30}
                                           />
                                       </div>
                 
                                       
                      <div className="mt-[0.5rem] text-center mb-8">
                                           <div className='flex items-center space-x-[0.313rem] '>
                                                                         <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                                                         <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                                                         <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                                                         <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                                                         <Image src="/Star.png" alt="Star.png" width={24} height={24} />
                                            </div>
                    </div>
                      <p className='text-[2.5rem] leading-[110%] font-semibold text-white mb-[0.375rem]'>1000+</p>
                      <p className='text-white/70 text-sm leading-[115%] font-medium'>Довольных клиентов</p>

                 </div> 
                 
              </div>

              <div className='ml-10 flex flex-col py-[1.313rem] '>
                <section className='mb-5'>
                  <p className='font-medium text-[2.5rem] leading-[110%]'>Почему со мной работать 
                  </p>
                  <p className='font-medium text-[2.5rem] leading-[110%] text-[#FF4C07]'>
                    удобно и спокойно
                      <span className='font-medium text-[2.5rem] leading-[110%] text-black'> на каждом этапе</span>
                  </p>
                </section>
                  <p className='font-medium text-[1.125rem] leading-[110%] max-w-[70.625rem] text-[#706966] mb-16'>Я делаю процесс максимально простым для вас.
                     Заранее оговариваю все детали и стоимость, приезжаю в удобное время и выполняю работу аккуратно.
                      Никаких сюрпризов, задержек или лишних забот — вы просто оставляете заявку и получаете готовый результат.</p>

                      <section className='space-y-5'>
{/* 1-я карточка мяу */}
                      <div className='p-4 bg-white h-[6.375rem]  max-w-[1130px] rounded-[0.625rem] relative flex'>

                          <div className='h-[4.375rem] w-[4.375rem] bg-[#FF4C07] rounded-[0.625rem] relative flex items-center justify-center'>
                              <Image
                                  src="/phone.png"
                                  alt="phone.png"
                                  width={36}
                                  height={36}
                                  className='absolute'
                              />
                            </div>

                          <div className='ml-[1.063rem] flex flex-col space-y-2.5 '>
                              <p className='font-medium leading-[110%] text-[1.375rem] text-[#100500]'>Всегда на связи</p>
                              <p className='leading-[115%] text-[#706966] text-[1rem] font-medium'>Я не пропадаю и не заставляю ждать ответа. Быстро уточняю детали, согласовываю время и держу вас в курсе на каждом шаге</p>
                            </div>

                        </div>
{/* 2-я карточка  */}
                      <div className='p-4 bg-white h-[6.375rem]  max-w-[1130px] rounded-[0.625rem] relative flex'>

                          <div className='h-[4.375rem] w-[4.375rem] bg-[#FF4C07] rounded-[0.625rem] relative flex items-center justify-center'>
                              <Image
                                  src="/like.png"
                                  alt="like"
                                  width={36}
                                  height={36}
                                  className='absolute'
                              />
                          </div>

                          <div className='ml-[1.063rem] flex flex-col space-y-2.5 '>
                              <p className='font-medium leading-[110%] text-[1.375rem] text-[#100500]'>Без лишних хлопот</p>
                              <p className='leading-[115%] text-[#706966] text-[1rem] font-medium'>Беру все бытовые задачи на себя. Вам не нужно думать о расходниках, инструментах или процессе — я всё сделаю и оставлю порядок после работы</p>
                          </div>

                      </div>
{/* 3-я карточка */}
                      <div className='p-4 bg-white h-[6.375rem]  max-w-[1130px] rounded-[0.625rem] relative flex'>

                          <div className='h-[4.375rem] w-[4.375rem] bg-[#FF4C07] rounded-[0.625rem] relative flex items-center justify-center'>
                              <Image
                                  src="/money.png"
                                  alt="money"
                                  width={36}
                                  height={36}
                                  className='absolute'
                              />
                          </div>

                          <div className='ml-[1.063rem] flex flex-col space-y-2.5 '>
                              <p className='font-medium leading-[110%] text-[1.375rem] text-[#100500]'>Без лишних хлопот</p>
                              <p className='leading-[115%] text-[#706966] text-[1rem] font-medium'>Беру все бытовые задачи на себя. Вам не нужно думать о расходниках, инструментах или процессе — я всё сделаю и оставлю порядок после работы</p>
                          </div>

                      </div>


                      </section>

              </div>
          </div>

    
    </>
  )
}
