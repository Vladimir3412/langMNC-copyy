import React from 'react'
import Image from "next/image";

export default function Header() {
  return (
    <>
     <header className=" w-full flex justify-between items-center py-10 text-white">
        <div className="flex items-center space-x-[6px] font-semibold text-[30px]">
          <Image src="/logo.png" alt="Logo" width={50} height={50}  />
      <span>MasterOk</span>
    </div>
      {/* кнопочки хэдера */}
    <nav className="flex items-center space-x-5">
      <button className="flex items-center gap-[10px] px-4 py-3 rounded-md bg-white/20 backdrop-blur-md border border-white/30">
        <Image src="/geoLogo.png" alt="Гео" width={20} height={20} />
        <span>Казань</span>
      </button>
      <button className="px-6 py-3 rounded-md bg-[#FF4C07] font-semibold">Оставить заявку</button>
    </nav>
      </header>
    </>
  )
}
