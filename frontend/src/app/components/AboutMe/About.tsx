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
                  />

                  {/* Узор позади */}
                  <Image
                      src="/bguzorpoint.png"
                      alt="bguzorpoint"
                      width={103}
                      height={126}
                      className="absolute -top-[5px] -right-[5.5rem] z-0"
                  /> 
              </div>
              <div className="inline-block self-end">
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
              </div>

          </div>
          


    </>
  
  )
}
