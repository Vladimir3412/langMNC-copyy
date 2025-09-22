import React from 'react'
import Image from "next/image";

export default function About() {
  return (

    <>
          <div className="p-[3.125rem] flex items-start gap-[1.6875rem] ">
              <div className="relative inline-block">
                  {/* Основная картинка */}
                  <Image
                      src="/aboutme.png"
                      alt="aboutme"
                      width={315}
                      height={280}
                      className="relative z-10"
                      priority
                  />

                  {/* Узор позади */}
                  <Image
                      src="/bguzorpoint.png"
                      alt="bguzorpoint"
                      width={103}
                      height={126}
                      className="absolute -top-[5px] -right-[5.5rem] z-0 "
                  /> 
              </div>
              
              <div className="inline-block self-end relative mr-1.5">
                
                  <div className="bg-[#040615] w-[15.125rem] h-[13.75rem] rounded-[0.625rem] relative flex flex-col items-center">
                      
                      <div className="flex items-center justify-center rounded-full w-[4.375rem] h-[4.375rem] bg-[#181926] backdrop-blur-md border border-white/20 mt-[30px]">
                          <Image
                              src="/starwhite.png"
                              alt="starwhite.png"
                              width={30}
                              height={30}
                          />
                      </div>

                      
                      <div className="mt-[24px] text-center">
                          <p className="text-white text-[2.5rem] font-semibold leading-[110%] mb-[0.375rem]">10+</p>
                          <p className="text-white/70 text-sm leading-[115%] font-medium">Лет опыта</p>
                      </div>
                  </div>
                  <Image
                      src="/orangecircle.png"
                      alt="orangecircle.png"
                      width={64}
                      height={64}
                      className="absolute -top-[5rem] right-0 z-0"
                  /> 
              </div>
              <div className="flex flex-col py-[3.125rem] pr-[50px] max-w-[74.75rem]">
                  <div className="mb-[1.25rem]">
                      <p className="text-[2.5rem] font-medium leading-[110%]">
                          Кто будет выполнять вашу работу
                      </p>
                      <p className="text-[2.5rem] font-medium leading-[110%]">
                          и почему
                          <span className="text-[#FF4C07]"> мне можно доверять</span>
                      </p>
                  </div>
                  <p className="text-[#706966] leading-[110%] text-[1.125rem]">
                      Меня зовут Владимир, я мастер с опытом выполнения бытовых задач различной сложности. Работаю аккуратно, пунктуально и всегда довожу дело до конца. Для меня важно, чтобы клиент чувствовал себя спокойно: цена фиксируется заранее, я приезжаю вовремя и оставляю после себя порядок. Многие мои клиенты обращаются снова и советуют меня знакомым — это лучший показатель качества моей работы.
                  </p>
              </div>
          </div>
          


    </>
  
  )
}
