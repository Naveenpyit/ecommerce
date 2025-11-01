import React from 'react'
import { BiAperture } from "react-icons/bi";
import { IoMdSearch } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";

const headers = () => {
    const navBars = ['home', 'products', 'about', 'contact'];
    return (
        <div className='bg-violet-700 p-5 z-50 sticky top-0 text-white w-full'>
            <div className='p-2 flex justify-evenly items-center container mx-auto font-inter text-2xl'>
                <div className='text-white font-bold '>
                    <p className='capitalize'>quickKart</p>
                </div>
                <div className='flex gap-x-8 text-white'>
                    {navBars.map((a, i) => (<p key={i} className='capitalize hover:cursor-pointer hover:scale-110 font-semibold text-lg'>{a}</p>))}
                </div>
                <div className='flex items-center gap-x-3'>
                    <div className='relative text-white'>
                        <input type="text" name="" id="" className='bg-white/20 p-[10px] font-semibold rounded-3xl w-[250px] h-[40px] text-[15px]  placeholder-white' placeholder='Search Products' />
                        <IoMdSearch className='absolute top-2 right-0 text-white mr-2 text-md' />
                    </div>
                    <FaUser className='cursor-pointer' />
                    <FaHeart className='cursor-pointer' />
                    <FaShoppingCart className='cursor-pointer' />
                </div>
            </div>
        </div>
    )
}

export default headers
