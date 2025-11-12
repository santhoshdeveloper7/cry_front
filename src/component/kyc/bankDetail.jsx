import React from 'react'
import { Link } from 'react-router-dom'
import Term from '../term/term'

const BankDetail = () => {
  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] normalView px-10 sm:px-20 sm:h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <Link to="/kyc"><div className='mb-5 sm:mb-14 w-fit'>
                <span className='text-white text-sm'>back</span>
            </div></Link>
            <form className='flex flex-col gap-3 max-h-400px h-fit overflow-auto sm:pr-5'>
                <div>
                    <span className='text-xs sm:text-[20px] font-normal text-[#fff] mb-2 block'>Account number</span>
                    <input type="text" placeholder='Enter account number' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                </div>
                <div>
                    <span className='text-xs sm:text-[20px] font-normal text-[#fff] mb-2 block'>IFSC code</span>
                    <input type="text" placeholder='Enter IFSC code' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                </div>
                <div>
                    <span className='text-xs sm:text-[20px] font-normal text-[#fff] mb-2 block'>Bank name</span>
                    <input type="text" placeholder='Enter Bank name' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                </div>
                <div>
                    <span className='text-xs sm:text-[20px] font-normal text-[#fff] mb-2 block'>Branch name</span>
                    <input type="text" placeholder='Enter Branch name' className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                </div>
                <Link to="/kyc"><button className='login__btn w-full mt-10 h-12 cursor-pointer text-sm sm:text-base'>Continue</button></Link>
            </form>
            <div className='mt-10'>
                <Term />
            </div>
        </div>
    </div>
  )
}

export default BankDetail