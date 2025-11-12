import React from 'react'
import { Link } from 'react-router-dom'
import Term from '../term/term'

const RiskProfile = () => {
  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-full sm:w-4/5 flex flex-col max-h-400px h-fit overflow-auto normalView px-10 sm:px-0 sm:pr-5'>
                <span className='block text-[#fff] text-base sm:text-[20px] font-bold mb-5 sm:mb-10'>Help Us Understand You</span>
                <span className='block text-base sm:text-2xl text-[#fff] font-medium'>Do you have prior trading experience?</span>
                <div className='mt-3 flex items-center gap-5'>
                    <button className='w-[100px] h-12 rounded-[10px] login__btn cursor-pointer text-sm sm:text-base text-white font-medium'>Yes</button>
                    <button className='w-[100px] h-12 rounded-[10px] login__btn cursor-pointer text-sm sm:text-base text-white font-medium'>No</button>
                </div>
                <form className='mt-5'>
                    <div>
                        <span className='text-base sm:text-2xl text-white font-medium block'>What’s your primary source of funds?</span>
                        <input type="text" placeholder='Drop down' className='mt-3 rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                    </div>
                    <div className='mt-5'>
                        <span className='text-base sm:text-2xl text-white font-medium block'>Expected monthly trading volume?</span>
                        <input type="text" placeholder='Multiple Choice' className='mt-3 rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                    </div>
                    <Link to="/review-details"><button className='w-full h-12 login__btn mt-10 cursor-pointer text-sm sm:text-base'>Next</button></Link>
                </form>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>
    </div>
  )
}

export default RiskProfile