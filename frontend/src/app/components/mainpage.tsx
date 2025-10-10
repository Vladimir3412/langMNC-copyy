'use client'
import React from 'react'
import ButtonGlass from './Button/ButtonGlass'
import ButtonSecondary from './Button/ButtonSecondary'
import ButtonPrimary from './Button/ButtonPrimary'
import { siteConfig } from '@/config/site.config'
import Image from "next/image";
import Header from './Header/Header'
import { Element } from 'react-scroll';


export default function Mainpage() {
  return (
    <>

          <Element name="mainBlock">

          <div className="relative w-full h-screen bg-cover bg-no-repeat bg-top  bg-[url('/Main.png')]  px-[3.125rem] pb-[3.125rem] flex flex-col ">
              <Header />

              <div className="text-white mt-[15.375rem] flex items-center gap-[0.5rem]">
                  <Image src="/palkaEbanay.png" alt="orangestick" width={42} height={2} />
                  <p className="text-[1.125rem] text-[#FF4C07]">
                      {siteConfig.main.subtitle}
                  </p>
              </div>

              <h1 className="font-semibold text-[4.375rem] text-white">
                  <div className="font-semibold leading-[92%]">{siteConfig.main.titleLine}</div>
                  <div className="font-semibold leading-[92%]">{siteConfig.main.titleLine1}</div>
              </h1>

              <div className="mt-7">
                  <div className="text-[1.25rem] text-[#CDCDD0]">
                      {siteConfig.main.description}
                  </div>
                  <div className="text-[1.25rem] text-[#CDCDD0]">
                      {siteConfig.main.description1}
                  </div>
              </div>

              <div className="space-x-[1.3125rem]">
                  <ButtonPrimary />
                  <ButtonSecondary />
              </div>

              <div className="mt-8 lg:mt-0 lg:absolute lg:bottom-[3.125rem] lg:left-[3.125rem]">
                  <ButtonGlass />
              </div>

          </div>
    </Element>
    </>
  )
}
