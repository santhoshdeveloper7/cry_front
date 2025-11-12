import React from 'react'
import Term from '../term/term'
import { Link } from 'react-router-dom'

const Mobile = () => {
  return (
    <div className='bg__img p-5 sm:p-10 flex'>
        <div className='ml-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-80px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-10 rounded-xl'>
            <form className='w-full sm:w-4/5 max-h-400px h-fit overflow-auto normalView px-10 sm:pr-5'>
                <div>
                    <span className='text-base sm:text-[20px] font-normal text-[#fff] mb-2 block'>Mobile Number</span>
                    <input type="text" placeholder='0000000000' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                </div>
                <Link to="/mobile/otp"><button className='w-full h-12 login__btn mt-10 cursor-pointer text-xs sm:text-base'>Create Account</button></Link>
            </form>
            <div className='mt-10'>
                <Term />
            </div>
        </div>
    </div>
  )
}

export default Mobile