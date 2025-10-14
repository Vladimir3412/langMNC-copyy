import React from 'react'
import Image from "next/image";
import ButtonTag from '../Button/ButtonTag';
import { tags } from "@/config/site.config";

export default function CardFour() {
  return (
    <>
      <div className="relative w-full max-w-[440px] h-[315px] p-[1.25rem] bg-[#F5F5F5] overflow-hidden rounded-[0.625rem]">
                  <Image
          src="/uzor-180.png"
                    alt="Узор"
                    fill
                    className="object-contain object-right  "
                  />
                  <div className='absolute inset-0 flex flex-col justify-between p-[1.25rem]'>
                    <p className=' text-[#100500] text-[1.375rem] font-medium '>
                      Услуги электрика, ремонт, замена
                    </p>
                    <div className="flex flex-wrap gap-x-2.5 gap-y-[10px]">
                      {tags.map((tag, index) => (
                        <ButtonTag key={index}>{tag}</ButtonTag>
                      ))}
                    </div>
    
                  </div>
    
                </div>
    </>
  )
}
