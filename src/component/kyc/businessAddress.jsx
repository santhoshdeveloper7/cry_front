import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Term from '../term/term'

import { MdOutlineKeyboardBackspace } from "react-icons/md";

const BusinessAddress = () => {

    const navigate = useNavigate()

  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] normalView p-10 sm:p-20 sm:h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto rounded-xl'>
            <div className='mb-10 flex items-center gap-1 cursor-pointer' onClick={() => navigate(-1)}>
                <MdOutlineKeyboardBackspace className='text-lg text-[#fff]' />
                <span className='text-md text-white font-medium'>back</span>
            </div>
            <form className='grid grid-cols-2 gap-5'>
                <div className='col-span-2'>
                    <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>Address</span>
                    <input type="text" placeholder='Enter account number' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                </div>
                <div className='col-span-2'>
                    <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>Pin code</span>
                    <input type="text" placeholder='Enter IFSC code' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                </div>
                <div className='col-span-2 sm:col-span-1'>
                    <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>City</span>
                    <input type="text" placeholder='Enter Bank name' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                </div>
                <div className='col-span-2 sm:col-span-1'>
                    <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>State</span>
                    <input type="text" placeholder='Enter Branch name' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                </div>
                <Link to="/kyc" className='col-span-2'><button className='login__btn w-full mt-10 h-12 cursor-pointer text-sm sm:text-base'>Continue</button></Link>
            </form>
            <div className='mt-10'>
                <Term />
            </div>
        </div>
    </div>
  )
}

export default BusinessAddress