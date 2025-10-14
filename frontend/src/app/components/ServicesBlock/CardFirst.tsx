import React from 'react'
import Image from "next/image";

export default function CardFirst() {
  return (
    <>
    <div className='relative w-full max-w-[440px] h-[315px]  p-[1.25rem]'>
                  <Image
                    src="/master.png"
                    alt="master.png"
                    fill
                    className="object-cover rounded-[0.625rem]"
                  />
                  <div className='absolute inset-0 flex flex-col justify-between p-[1.25rem]'>
                    <p className=' text-[#FFFFFF] text-[1.375rem] '>
                      Сборка мебели
                    </p>
    
                    <div className='space-x-2.5'>
                      <button className='bg-white/5 text-white px-[0.5rem] py-[0.25rem] rounded-3xl self-start  outline-1 outline-offset-[-1px] outline-stone-50/20 inline-flex'>
                        Сборка мебели
                      </button>
    
                      <button className='bg-white/5 text-white px-[0.5rem] py-[0.25rem] rounded-3xl self-start  outline-1 outline-offset-[-1px] outline-stone-50/20 inline-flex'>
                        Перестановка мебели
                      </button>
    
                    </div>
                  </div>
    
                </div>
    </>
  )
}
