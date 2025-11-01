import React, { act, useState } from 'react'
import { IoIosStar } from "react-icons/io";
import { FaHeart } from "react-icons/fa";

const data = [
    { id: 1, name: 'projector', subname: 'Ultrasonic lens', amt: '299.00', del: '349.47', rate: '4', img: 'projector.jpg' },
    { id: 2, name: 'speaker', subname: 'High Volume', amt: '49.00', del: '75.47', rate: '3', img: 'speaker.jpg' },
    { id: 3, name: 'acer monitor', subname: 'Led display', amt: '699.00', del: '759.47', rate: '5', img: 'acer.png' },
    { id: 4, name: 'dell Laptop', subname: 'I7 13th Gen', amt: '599.00', del: '642.30', rate: '4', img: 'delllap.webp' },
    { id: 5, name: 'cannon', subname: 'Ultra boost camera', amt: '199.00', del: '250.00', rate: '3', img: 'camera.jpg' },
    { id: 6, name: 'Smart Watch', subname: 'great looking', amt: '149.29', del: '180.32', rate: '2', img: 'smart.webp' },
]
const topdeals = () => {
    const stars = Array(5).fill(0);

    return (
        <div className='mt-5'>
            <h1 className='capitalize text-3xl font-bold text-center'>Top deals</h1>
            <div className='flex gap-x-5 justify-between w-auto p-10 mt-2 '>
                {data.map((a, i) => (<div key={i} className={`p-5 hover:scale-105 duration-300 hover:bg-gray-50 hover:cursor-pointer flex flex-col gap-y-2 rounded-md border border-gray-200 shadow-xl`}>
                    <img src={a.img} alt="" className='w-80 h-48 ' />
                    <p className='text-violet-700 text-lg font-semibold capitalize'>{a.name}</p>
                    <p className='hover:text-violet-700 hover:cursor-pointer text-lg font-semibold capitalize'>{a.subname}</p>
                    <div className='flex gap-x-1 items-center'>
                        {stars.map((_, index) => (<IoIosStar key={index} className={`text-2xl ${a.rate > index ? 'text-orange-400' : 'text-gray-300'}`} />))}
                    </div>
                    <p className='text-xl font-medium'>${a.amt}  <del> ${a.del}</del></p>
                    <div className={` flex gap-x-3 items-center`}>
                        <button className='bg-black p-2 rounded-md capitalize text-white font-semibold'>about</button>
                        <p className='p-2 rounded-full bg-black'><FaHeart className='text-xl hover:text-red-700  text-white' /></p>
                    </div>
                    <div className='p-1'>
                        <button className='p-2 rounded-md bg-violet-700 text-white w-full capitalize'>add to cart</button>
                    </div>
                </div>))}
            </div>
        </div>
    )
}

export default topdeals
