import React from 'react'
import Image from "next/image";
import { tags1 } from "@/config/site.config";
import ButtonTagTransparent from '../Button/ButtonTagtransparent';


export default function CardThree() {
  return (
    <>
     <div className='relative w-full max-w-[440px] h-[315px] p-[1.25rem]'>
                  <Image
                    src="/Услуга2.png"
                    alt="Услуга2.png"
                    fill
                    className="object-cover rounded-[0.625rem]"
                  />
                  <div className='absolute inset-0 flex flex-col justify-between p-[1.25rem]'>
                    <p className=' text-[#FFFFFF] text-[1.375rem] '>
                      Услуги сантехника, ремонт, замена
                    </p>
    
                  <div className='flex flex-wrap gap-x-2.5 gap-y-[10px]'>
                      {tags1.map((tag, index) => (
                          <ButtonTagTransparent key={index}>{tag}</ButtonTagTransparent>
                      ))}

    
                    </div>
                  </div>
    
                </div>
    
    </>
  )
}
