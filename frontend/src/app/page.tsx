import Image from "next/image";
import Header from "./components/Header";
import { siteConfig } from "@/config/site.config";


export default function Home() {
  return (
    <>
      <div className="relative w-full h-screen bg-cover bg-center bg-[url('/Main.png')] bg-no-repeat  px-[50px] ">
      <Header/>
    <div className="text-white mt-[246px] flex items-center gap-[8px]">
    <Image src="/palkaEbanay.png" alt="палкаебучая" width={42} height={2} />
    <p className="text-[18px] text-[#FF4C07]">{siteConfig.textorange}</p>
    </div>
    <h1 className="font-semibold text-[70px] text-white">
<div className=" font-semibold leading-[92%] ">{siteConfig.largeText}</div>
<div className="font-semibold leading-[92%] ">{siteConfig.largeText1}</div>
   </h1>

   <div className="mt-7">

   <div className="text-[20px] text-[#CDCDD0]">{siteConfig.maintitle}</div>
   <div className="text-[20px] text-[#CDCDD0]">
     {siteConfig.maintitle2}</div>
   </div>

          <div className="space-x-[21px]">
        <button className="bg-[#FF4C07] mt-8 rounded-[5px] px-[27px] py-[17px] text-white text-[18px]">
              Связаться со мной
            </button>

            <button className="border border-[#414149] mt-8 rounded-[5px] px-[56px] py-[17px] text-white text-[18px]">
            Все услуги    </button>
          </div>
      

      </div>
    
      </>
  );
}
