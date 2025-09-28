"use client"
import React, { useState } from "react";
import ReviewOne from './reviewOne';
import ReviewTwo from './reviewTwo';
import ReviewThree from './reviewThree';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import type { Swiper as SwiperType } from "swiper";


export default function Reviews() {
    const [swiper, setSwiper] = useState<SwiperType | null>(null);  
    return (
   <>
          <div className='pl-[3.125rem] pt-[3.125rem] pb-[3.125rem]'>
              <section className='flex flex-col justify-center items-center text-center '>
                  <p className='items-center justify-center text-center text-[2.5rem] mb-5 font-medium'>
                    Что говорят 
                      <span className="text-[#FF4C07] font-medium leading-[110%]"> мои клиенты</span>
                  </p>
                  <p className='font-medium text-[1.125rem] leading-[110%]'>Ознакомьтесь с отзывами довольных клиентов, чтобы </p>
                  <p className='font-medium text-[1.125rem] leading-[110%]'>получить представление о качестве моих услуг</p>
              </section>

                <div className='py-10 flex space-x-5 mb-10'>
                  <Swiper
                      onSwiper={setSwiper}
                      modules={[Navigation, Autoplay]}
                      spaceBetween={20} 
                    //   slidesPerView={3.5} 
                      speed={2000}
                      autoplay={{ delay: 2500, disableOnInteraction: false }}
                      loop={true}
                        breakpoints={{
                            1280: { slidesPerView: 3.5, spaceBetween: 20 },
                            1024: { slidesPerView: 3, spaceBetween: 20 },
                            768: { slidesPerView: 2, spaceBetween: 15 },
                            480: { slidesPerView: 1, spaceBetween: 10 },
                        }}
                     
                  >
                      <SwiperSlide> <ReviewOne /> </SwiperSlide> 
                        <SwiperSlide> <ReviewTwo /> </SwiperSlide> 
                        <SwiperSlide> <ReviewThree /> </SwiperSlide> 
                        <SwiperSlide> <ReviewThree /> </SwiperSlide> 
                        <SwiperSlide> <ReviewOne /> </SwiperSlide> 
                        <SwiperSlide> <ReviewTwo /> </SwiperSlide> 
                        <SwiperSlide> <ReviewThree /> </SwiperSlide> 
                        <SwiperSlide> <ReviewThree /> </SwiperSlide> 
                        <SwiperSlide> <ReviewOne /> </SwiperSlide> 
                  </Swiper>
                  
                </div>
                <div className='flex justify-center items-center space-x-5 '>
              <button 
                      className='flex justify-center items-center h-[60px] w-[60px] rounded-full border border-[#E0E0E0]  cursor-pointer'
                      onClick={() => swiper?.slidePrev()}>
            <Image src="/Arrow.png" alt="ArrowLeft" width={20} height={0} />
              </button>

              <button className='flex justify-center items-center h-[60px] w-[60px] rounded-full border border-[#E0E0E0] cursor-pointer'
                      onClick={() => swiper?.slideNext()}>
            <Image src="/arrowright.png" alt="ArrowLeft" width={20} height={0} />
              </button>
                </div>
            
         </div>
   </>
  )
}
