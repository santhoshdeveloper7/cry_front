import React from 'react'

import Term from '../term/term';
import { Link } from 'react-router-dom';

const UserAddress = () => {
  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-full sm:w-4/5 max-h-400px h-fit normalView px-10 sm:px-0 sm:pr-5 overflow-auto'>
                <span className='block text-[#fff] text-base sm:text-[20px] font-bold mb-5 sm:mb-10'>Where Do You Live?</span>
                <form className='grid grid-cols-2 gap-y-4 gap-x-5 sm:gap-x-10'>
                    <div className='col-span-2'>
                        <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>Country</span>
                        <input type="text" placeholder='Country Name' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                    </div>
                    <div className='col-span-2 sm:col-span-1'>
                        <span className='text-base sm:text-[20px]text-[20px] font-normal text-[#fff] mb-2 block'>City</span>
                        <input type="text" placeholder='City Name' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                    </div>
                    <div className='col-span-2 sm:col-span-1'>
                        <span className='text-base sm:text-[20px]text-[20px] font-normal text-[#fff] mb-2 block'>Zip Code</span>
                        <input type="text" placeholder='Zip code' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                    </div>
                    <div className='col-span-2'>
                        <span className='text-base sm:text-[20px]text-[20px] font-normal text-[#fff] mb-2 block'>Address</span>
                        <textarea type="text" placeholder='Address' className='rounded-md w-full h-30 bg-[#F3F3F3] p-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none'></textarea>
                    </div>
                    <div className='col-span-2'>
                        <Link to="/identity-proof"><button className='login__btn w-full mt-10 h-12 cursor-pointer text-sm sm:text-base'>Continue</button></Link>
                        <button className='mt-3 border-2 border-[#366FFF] cursor-pointer bg-[#0F1827] text-sm sm:text-base font-normal text-[#fff] h-12 w-full rounded-[10px]'>Back</button>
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

export default UserAddress