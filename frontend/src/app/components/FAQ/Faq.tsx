import React from 'react'
import Image from "next/image";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export default function Faq() {
    return (
        <div className="relative py-[50px] md:grid md:grid-cols-[316px_1fr_236px] md:gap-x-8 grid-cols-1 h-full">
            {/* Левое фото — прижато к левому краю, fixed позиция */}
            <Image
                src="/blueman.png"
                alt="blueman"
                width={668}
                height={604}
                priority
                sizes="(max-width: 768px) 200px, 316px"
                className="absolute hidden md:block left-0 top-[50px] bottom-0 w-[316px] object-contain object-bottom"
            />

            {/* Пустая левая колонка для грида */}
            <div className="hidden md:block" />

            {/* Контент по центру — основной на всех экранах */}
            <div className="px-4 md:px-[50px] order-2 md:order-none h-full flex flex-col justify-center relative z-10">
                <p className="font-medium text-3xl md:text-[2.5rem] leading-[110%] text-center mb-6 md:mb-0 flex-shrink-0">
                    Часто задаваемые <span className="text-[#FF4C07]">вопросы</span>
                </p>

                <div className="flex-1 space-y-5 md:mt-10 mt-6 overflow-hidden">
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full space-y-5 h-full"
                        defaultValue="item-1"
                    >
                        <AccordionItem value="item-1" className="overflow-hidden rounded-xl ">
                            <AccordionTrigger className="w-full text-left font-medium text-base md:text-lg p-5 flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Сколько стоит вызвать мастера?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-sm md:text-[1rem] font-medium px-5 pb-4 pt-0 max-h-full overflow-hidden">
                                2000 рублей — это стандартный выезд мастера по Москве и области. В эту стоимость входит диагностика, консультация и составление сметы. Если вы решите воспользоваться моими услугами, эта сумма будет вычтена из общей стоимости работ.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-2" className="overflow-hidden rounded-xl">
                            <AccordionTrigger className="w-full text-left font-medium text-base md:text-lg p-5 flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Как быстро вы приезжаете?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-sm md:text-[1rem] font-medium px-5 pb-4 pt-0 max-h-full overflow-hidden">
                                Обычно в день обращения или на следующий день, в удобное для вас время.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-3" className="overflow-hidden rounded-xl">
                            <AccordionTrigger className="w-full text-left font-medium text-base md:text-lg p-5 flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Нужно ли покупать материалы заранее?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-sm md:text-[1rem] font-medium px-5 pb-4 pt-0 max-h-full overflow-hidden">
                                Нет, я всё привожу с собой. Если у вас есть свои материалы, я могу использовать их, но в этом случае не смогу гарантировать качество работы.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-4" className="overflow-hidden rounded-xl">
                            <AccordionTrigger className="w-full text-left font-medium text-base md:text-lg p-5 flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Даете ли вы гарантию на работу?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-sm md:text-[1rem] font-medium px-5 pb-4 pt-0 max-h-full overflow-hidden">
                                Да, на все виды работ я даю гарантию от 6 месяцев до 2 лет в зависимости от типа услуги.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-5" className="overflow-hidden rounded-xl">
                            <AccordionTrigger className="w-full text-left font-medium text-base md:text-lg p-5 flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Какие задачи вы выполняете?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-sm md:text-[1rem] font-medium px-5 pb-4 pt-0 max-h-full overflow-hidden">
                                Я выполняю широкий спектр бытовых задач: от мелкого ремонта и сборки мебели до установки техники и сантехники. Если у вас есть нестандартная задача, просто расскажите о ней, и я скажу, смогу ли помочь.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>

            {/* Пустая правая колонка для грида */}
            <div className="hidden md:block" />

            {/* Правое фото — прижато к правому краю, fixed позиция */}
            <Image
                src="/redman.png"
                alt="redman"
                width={565}
                height={664}
                loading="lazy"
                sizes="(max-width: 768px) 180px, 236px"
                className="absolute hidden md:block right-0 top-[50px] bottom-0 w-[236px] object-contain object-bottom"
            />
        </div>
    )
}