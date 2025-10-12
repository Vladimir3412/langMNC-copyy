'use client'
import React from 'react'
import { Link } from 'react-scroll';


export default function ButtonPrimary() {
  return (
    <>
    <Link
                  to="formBlock"   
                  smooth={true}    
                  duration={1000}   
                >
        <button className="bg-[#FF4C07] mt-[1.875rem] md:mt-[2.5rem] rounded-[0.3125rem] px-[1.6875rem] py-[1.0625rem] text-white text-[1.125rem] cursor-pointer"> {/* 8px→0.5rem, 5px→0.3125rem, 27px→1.6875rem, 17px→1.0625rem, 18px→1.125rem */}
              Связаться со мной
          </button>

                </Link>
    </>
  )
}
