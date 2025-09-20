import React from 'react'
import Image from "next/image";

export default function ButtonGlass() {
  return (
    <>
           <button className="
        relative flex items-center justify-start
        w-[18.75rem] h-[4.375rem] /* 300px → 18.75rem, 70px → 4.375rem */
        text-white
        rounded-[18.75rem] /* 300px → 18.75rem */
        bg-white/5 backdrop-blur-sm border border-white/10
        text-sm font-medium uppercase tracking-wider
        overflow-hidden transition-all duration-300
        hover:bg-white/10 hover:shadow-lg hover:shadow-white/5
        active:scale-95 z-10 group 
        pl-[0.625rem] pr-[1.25rem] /* 10px → 0.625rem, 20px → 1.25rem */
        mt-[10.625rem] /* 170px → 10.625rem */
      ">
              <Image src="/human.png" alt="human" width={98} height={50} className="object-contain" />
              <div className="flex flex-col items-start justify-center text-left ml-[0.625rem] gap-[0.0625rem]"> {/* 10px → 0.625rem, 1px → 0.0625rem */}
                <div className="self-stretch justify-start text-white text-xl font-bold font-['Oswald'] leading-snug">1 000+</div>
                <div className="self-stretch opacity-50 justify-start text-white text-sm font-medium font-['Oswald'] leading-none">Довольных клиентов</div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 -rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
    </>
  )
}
