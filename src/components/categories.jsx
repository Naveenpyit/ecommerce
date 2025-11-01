import React from 'react'
const data = [
    { id: 1, name: 'mobile', img: 'mobile.jpg' },
    { id: 2, name: 'fashions', img: 'fashions.jpg' },
    { id: 3, name: 'electronics', img: 'electron.jpg' },
    { id: 4, name: 'tv & appliances', img: 'tv.webp' },
    { id: 5, name: 'beauty & toys', img: 'toys.jpg' },
    { id: 6, name: 'watches', img: 'watches.webp' },
    { id: 7, name: 'shoes', img: 'shoes.webp' },
];
const categories = () => {
    return (
        <div className='p-5 bg-white shadow-xl rounded-lg container mx-auto border border-gray-200 mt-3 '>
            <div className='flex gap-x-10 container mx-auto justify-center'>
                {data.map((a, i) => (<div key={i} className='border border-gray-300 hover:scale-105 duration-300 p-3 rounded-md hover:cursor-pointer shadow-lg w-auto'>
                    <img src={a.img} alt="" className='w-32 rounded-lg h-32' />
                    <p className='font-medium capitalize text-center'>{a.name}</p>
                </div>))}
            </div>
        </div>
    )
}

export default categories
