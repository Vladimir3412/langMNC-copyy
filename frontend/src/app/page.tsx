import Image from "next/image";
import Header from "./components/Header/Header";
import { siteConfig } from "@/config/site.config";
import ButtonPrimary from "./components/Button/ButtonPrimary";
import ButtonSecondary from "./components/Button/ButtonSecondary";
import ButtonGlass from "./components/Button/ButtonGlass";
import ServicesBlock from "./components/ServicesBlock/ServicesBlock";
import About from "./components/AboutMe/About";


export default function Home() {
  return (
    <>
      <div className="relative w-full h-screen bg-cover bg-no-repeat bg-top  bg-[url('/Main.png')]  px-[3.125rem] pb-[3.125rem] flex flex-col "> 
        <Header />
        
        <div className="text-white mt-[15.375rem] flex items-center gap-[0.5rem]"> 
          <Image src="/palkaEbanay.png" alt="orangestick" width={42} height={2} />
          <p className="text-[1.125rem] text-[#FF4C07]"> 
            {siteConfig.subtitle}
          </p>
        </div>
   
        <h1 className="font-semibold text-[4.375rem] text-white"> 
          <div className="font-semibold leading-[92%]">{siteConfig.titleLine}</div>
          <div className="font-semibold leading-[92%]">{siteConfig.titleLine1}</div>
        </h1>

        <div className="mt-7"> 
          <div className="text-[1.25rem] text-[#CDCDD0]"> 
            {siteConfig.description}
          </div>
          <div className="text-[1.25rem] text-[#CDCDD0]">
            {siteConfig.description1}
          </div>
        </div>

        <div className="space-x-[1.3125rem]"> 
          <ButtonPrimary/>
          <ButtonSecondary/>
        </div>

        <div className="mt-8 lg:mt-0 lg:absolute lg:bottom-[3.125rem] lg:left-[3.125rem]">
          <ButtonGlass />
        </div>

      </div>

      <div className="bg-white/5">
        <ServicesBlock />
        <About/>
      </div>
     
    
      </>
  );
}
