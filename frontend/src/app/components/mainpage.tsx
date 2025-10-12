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

              <div className="relative w-full h-screen bg-cover bg-no-repeat bg-top bg-[url('/mainMobile.png')] md:bg-[url('/mainMd.png')] xl:bg-[url('/Main.png')] px-[1rem] md:px-[3.125rem] pb-[3.125rem] flex flex-col ">
              <Header />

              <div className="text-white mt-[15.375rem] flex items-center gap-[0.5rem] ">
                  <Image src="/palkaEbanay.png" alt="orangestick" width={42} height={2} />
                      <p className="  text-[1rem] md:text-[1.25rem]  xl:text-[1.5rem] text-[#FF4C07] leading-[92%] ">
                      {siteConfig.main.subtitle}
                  </p>
              </div>

              <h1 className="font-semibold text-[2.5rem] md:text-[4.375rem] text-white mt-5   ">
                  <div className="font-semibold leading-[92%]">{siteConfig.main.titleLine}</div>
                    <div className="font-semibold leading-[92%] md:hidden">под контролем</div>
                      <div className="font-semibold leading-[92%] md:hidden">мастера</div>
                  <div className="font-semibold leading-[92%] hidden md:block">{siteConfig.main.titleLine1}</div>
              </h1>

                  <div className="mt-[1.875rem] md:mt-[2.5rem]">
                      <div className="text-[1rem] md:text-[1.25rem] text-[#CDCDD0] hidden md:block leading-[140%]">
                      {siteConfig.main.description}
                  </div>

                      <div className="text-[1rem] md:text-[1.25rem] text-[#CDCDD0] md:hidden leading-[140%]">
                          Быстро решу ваши домашние задачи: от замены лампочки до сборки мебели. Надёжно, аккуратно и по справедливой цене.
                      </div>
                      <div className="text-[1rem] md:text-[1.25rem] text-[#CDCDD0] hidden md:block leading-[140%]">
                      {siteConfig.main.description1}
                  </div>
              </div>

              <div className="space-x-[1.3125rem]">
                  <ButtonPrimary />
                  <ButtonSecondary />
              </div>

                  <div className="mt-32 xl:mt-0 xl:absolute xl:bottom-[3.125rem] left-[3.125rem]">
                  <ButtonGlass />
              </div>

          </div>
    </Element>
    </>
  )
}
