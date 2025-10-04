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
        <div className="relative py-[50px] grid grid-cols-[316px_1fr_236px] gap-x-8 h-[644px]">
            {/* Узор в левом верхнем углу */}
            <Image
                src="/bguzorpoint.png"
                alt="bguzorpoint"
                width={103}
                height={126}
                className="absolute left-[126px] top-[116px] z-10"
            />

            {/* Левая колонка */}
            <div className="relative">
                <Image
                    src="/blueman.png"
                    alt="blueman"
                    width={668}
                    height={604}
                    priority
                    sizes="(max-width: 768px) 200px, 316px"
                    className="absolute top-0 bottom-[-50px] left-0 w-full h-full object-cover object-right-bottom"
                />
            </div>

            {/* Контент по центру */}
            <div className="px-[50px]">
                <p className="font-medium text-[2.5rem] leading-[110%] text-center">
                    Часто задаваемые <span className="text-[#FF4C07]">вопросы</span>
                </p>

                <div className="mt-10 space-y-5 ">
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full space-y-5 "
                        defaultValue="item-1"
                    >
                        <AccordionItem value="item-1" className="overflow-hidden rounded-xl ">
                            <AccordionTrigger className="w-full text-left font-medium text-lg pl-5 pr-5 pt-5  flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Сколько стоит вызвать мастера?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-[1rem] font-medium px-5 pb-4 pt-0">
                                2000 рублей — это стандартный выезд мастера по Москве и области. В эту стоимость входит диагностика, консультация и составление сметы. Если вы решите воспользоваться моими услугами, эта сумма будет вычтена из общей стоимости работ.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-2" className="overflow-hidden rounded-xl">
                            <AccordionTrigger className="w-full text-left font-medium text-lg p-5 flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Как быстро вы приезжаете?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-[1rem] font-medium px-5 pb-4 pt-0">
                                Обычно в день обращения или на следующий день, в удобное для вас время.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-3" className="overflow-hidden rounded-xl">
                            <AccordionTrigger className="w-full text-left font-medium text-lg p-5 flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Нужно ли покупать материалы заранее?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-[1rem] font-medium px-5 pb-4 pt-0">
                                Нет, я всё привожу с собой. Если у вас есть свои материалы, я могу использовать их, но в этом случае не смогу гарантировать качество работы.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-4" className="overflow-hidden rounded-xl">
                            <AccordionTrigger className="w-full text-left font-medium text-lg p-5 flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Даете ли вы гарантию на работу?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-[1rem] font-medium px-5 pb-4 pt-0">
                                Да, на все виды работ я даю гарантию от 6 месяцев до 2 лет в зависимости от типа услуги.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-5" className="overflow-hidden rounded-xl">
                            <AccordionTrigger className="w-full text-left font-medium text-lg p-5 flex justify-between items-center text-[1.125rem] leading-[110%]">
                                Какие задачи вы выполняете?
                            </AccordionTrigger>
                            <AccordionContent className="leading-[115%] text-[#706966] text-[1rem] font-medium px-5 pb-4 pt-0">
                                Я выполняю широкий спектр бытовых задач: от мелкого ремонта и сборки мебели до установки техники и сантехники. Если у вас есть нестандартная задача, просто расскажите о ней, и я скажу, смогу ли помочь.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>

            {/* Правая колонка */}
            <div className="relative">
                <Image
                    src="/redman.png"
                    alt="redman"
                    width={565}
                    height={664}
                    loading="lazy"
                    sizes="(max-width: 768px) 180px, 236px"
                    className="absolute top-0 bottom-[-50px] right-0 w-full h-full object-cover object-left-bottom"
                />
            </div>
        </div>
    )
}