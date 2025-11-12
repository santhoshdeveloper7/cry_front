import React from 'react'

// Antd library
import { DatePicker } from "antd"

// Select library
import Select from 'react-select';

import Term from '../term/term';

// React Router
import { Link } from 'react-router-dom';

const PersonalDetail = () => {
  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-full sm:w-4/5 max-h-400px h-fit normalView px-10 sm:pr-5 sm:px-0'>
                <span className='block text-[#fff] text-base sm:text-[20px] font-bold mb-5 sm:mb-10'>Tell Us About Yourself</span>
                <form className='grid sm:grid-cols-2 gap-y-4 gap-x-10'>
                    <div className='col-span-2'>
                        <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>Full Name</span>
                        <input type="text" placeholder='yourname@email.com' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                    </div>
                    <div className='col-span-2 sm:col-span-1'>
                        <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>Date of Birth</span>
                        <DatePicker className='w-full h-12' />
                    </div>
                    <div className='col-span-2 sm:col-span-1'>
                        <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>Gender</span>
                        <Select />
                    </div>
                    <div className='col-span-2'>
                        <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>Nationality</span>
                        <Select />
                    </div>
                    <div className='col-span-2'>
                        <Link to="/user-address"><button className='login__btn w-full mt-10 h-12 cursor-pointer text-sm sm:text-base'>Next</button></Link>
                    </div>
                </form>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>
    </div>
  )
}

export default PersonalDetail