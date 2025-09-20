import React from 'react'
import { ReactNode } from "react";

interface ButtonTagProps {
    children: ReactNode;
}
export default function ButtonTag({ children }: ButtonTagProps) {
  return (
      <button className='
      bg-white/5 text-black px-[0.5rem]
       py-[0.25rem] rounded-3xl self-start outline-2 
       outline-offset-[-1px]
     outline-neutral-200 inline-flex'>
        {children}
    </button>
  )
}
