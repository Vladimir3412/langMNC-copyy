"use client";

import React from 'react'
import Image from "next/image";
import { Link } from 'react-scroll';


export default function Header() {
  return (
    <>
      <header className="w-full fixed top-0 left-0 z-50">
        <div className='flex justify-between items-center px-[1rem] md:px-[3.125rem] text-white py-10'>
          <div className="flex items-center space-x-[6px] font-semibold text-[30px]">
            <Image src="/logo.png" alt="Logo" width={50} height={50} />
            <span style={{ textShadow: "0px 0px 0.8px rgba(0,0,0,0.99)" }} className='font-bold hidden md:block'>Мастер на час</span>
          </div>
          {/* кнопочки хэдера */}
          <nav className="flex items-center space-x-5">
            <button className="md:flex items-center gap-[10px] px-4 py-3 rounded-md bg-black/10 backdrop-blur-md border border-white/30 hidden ">
              <Image src="/geoLogo.png" alt="Гео" width={20} height={20} />
              <span className=''>Казань</span>
            </button>
          

            <Link
              to="formBlock"   
              smooth={true}    
              duration={1000}   
              offset={-50}
            >
              <button className="px-6 py-3 rounded-md bg-[#FF4C07] font-semibold cursor-pointer">Оставить заявку</button>
            </Link>
          </nav>
        </div>

      </header>
    </>
  )
}
