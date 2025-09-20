import React from 'react'
import { ReactNode } from "react";

interface ButtonTagProps {
    children: ReactNode;
}
export default function ButtonTagTransparent({ children }: ButtonTagProps) {
  return (
      <button className='
     bg-white/5 text-white px-[0.5rem] 
     py-[0.25rem] rounded-3xl self-start 
     outline-1 outline-offset-[-1px]
     outline-stone-50/20 inline-flex
      '>
        {children}
    </button>
  )
}
