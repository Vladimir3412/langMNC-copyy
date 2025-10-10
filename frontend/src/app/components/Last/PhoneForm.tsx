"use client";
import React from "react";
import { IMaskInput } from "react-imask";

export default function PhoneForm() {
  return (
    <div className="flex gap-[20px]">
      <div className="flex-1">
        <p className="text-[0.875rem] mb-[0.625rem] text-[#100500] leading-[115%] font-medium">
          Ваше имя
        </p>
        <input
          type="text"
          placeholder="Напишите свое имя"
          className="w-full border font-medium border-[#E0E0E0] rounded-[0.625rem] px-4 py-[0.875rem] text-[1rem] outline-none  transition-colors leading-[115%]"
        />
      </div>

      <div className="flex-1">
        <p className="text-[0.875rem] mb-[0.625rem] text-[#100500] leading-[115%] font-medium">
          Номер телефона
        </p>
        <IMaskInput
          mask={"+7 (000) 000-00-00"}
          placeholder="+7 (___) ___-__-__"
          className="w-full border font-medium border-[#E0E0E0] rounded-[0.625rem] px-4 py-[0.875rem] text-[1rem] outline-none  transition-colors leading-[115%]"
        />
      </div>
    </div>
  );
}
