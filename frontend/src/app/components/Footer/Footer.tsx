'use client'
import React from 'react'
import Image from "next/image";
import { Link } from 'react-scroll';


export default function Footer() {
  return (
    <>
          <div className='px-[3.125rem] py-[3.125rem] h-[276px] flex flex-col items-center justify-center text-center'>
            <h1 className='text-white'>
                 <div className="flex items-center space-x-[6px] font-semibold text-[30px] mb-8">
                            <Image src="/logo.png" alt="Logo" width={50} height={50} />
                            <span style={{ textShadow: "0px 0px 0.8px rgba(0,0,0,0.99)" }} className='font-bold'>Мастер на час</span>
                          </div>
            </h1>
              <nav className="flex justify-center max-w-[703.5px] gap-4 w-full mx-auto leading-[110%] ">

                  <Link
                      to="mainBlock" // ID целевого блока
                      smooth={true}
                      duration={1000}
                   
                      className="text-white hover:underline text-[1rem] flex cursor-pointer"
                  >
                      Главная
                  </Link>
                  <a href="#" className="text-white hover:underline text-[1rem] flex">Обо мне</a>
                  <a href="#" className="text-white hover:underline text-[1rem] flex">Как я работаю</a>
                  <a href="#" className="text-white hover:underline text-[1rem] flex">Отзывы</a>
                  <a href="#" className="text-white hover:underline text-[1rem] flex">Со мной удобно</a>
                  <a href="#" className="text-white hover:underline text-[1rem] flex">FAQ</a>

              </nav>
              <div className='flex items-center justify-center gap-4 mt-8'>
                  <div className="w-12 h-12 rounded-full bg-[#181926] border border-white/20 flex items-center justify-center gap-4">
                      <Image
                          src="/tgIcon.png"
                          alt="Telegram Icon"
                          width={24}
                          height={24}
                      />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#181926] border border-white/20 flex items-center justify-center gap-4">
                      <Image
                          src="/emailIcon.png"
                          alt="emailIcon"
                          width={24}
                          height={24}
                      />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#181926] border border-white/20 flex items-center justify-center gap-4">
                      <Image
                          src="/whatsappIcon.png"
                          alt="whatsappIcon"
                          width={24}
                          height={24}
                      />
                  </div>
                  

            </div>


    </div>
    
    </>
  )
}
