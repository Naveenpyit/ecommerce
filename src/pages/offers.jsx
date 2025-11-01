import React, { useEffect, useState } from 'react'
import { FaChevronRight } from "react-icons/fa";
import { FaCircle } from "react-icons/fa";
import { FaChevronLeft } from "react-icons/fa";

const images = ['electronics.jpeg', 'clothes.jpg', 'airpods.jpg', 'mobiles.jpg', 'speakers.jpeg', 'sports.jpg'];
const quotes = ['Your satisfaction, our priority.', 'Making shopping easy, every day.', 'Bringing quality closer to you.',
    'Trusted by thousands, loved by all.', 'Great deals. Greater smiles.', 'Shop it. Love it. Repeat']
const offers = () => {
    const [index, setIndex] = useState(0);
    const [dots, setDots] = useState(0);
    const dot = Array(6).fill(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    const prevImage = () => { setIndex((prev) => prev === 0 ? images.length - 1 : prev - 1) }
    const nextImage = () => { setIndex((prev) => prev === images.length - 1 ? 0 : prev + 1) }
    return (
        <div className='w-full flex flex-col h-auto relative bg-gray-50 mt-4'>
            <div className='p-5 flex gap-x-8 justify-between container mx-auto w-full'>
                <div className='flex justify-start items-center'><FaChevronLeft onClick={prevImage} className='text-6xl text-gray-400 cursor-pointer' /></div>
                <img src={images[index]} alt="" className='rounded-sm mix-blend-multiply w-[900px] h-[400px]' />
                <div className='flex justify-start items-center'><FaChevronRight onClick={nextImage} className='text-6xl text-gray-400 cursor-pointer' /></div>
            </div>
            <div className='flex gap-x-3 justify-center mb-2'>
                {dot.map((_, i) => (<FaCircle key={i} className={`text-sm ${index == i ? 'text-violet-700' : 'text-gray-400'} `} />))}
            </div>
            <div className='flex justify-center mb-3'>
                <p className='text-violet-700 font-semibold text-lg'>{quotes[index]}</p>
            </div>
        </div>
    )
}

export default offers
