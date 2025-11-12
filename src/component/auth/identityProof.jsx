import React from 'react'
import Term from '../term/term'
import { Link } from 'react-router-dom'

const IdentityProof = () => {
  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-full sm:w-4/5 flex flex-col max-h-400px h-fit overflow-auto normalView px-10 sm:px-0 sm:pr-5'>
                <span className='block text-[#fff] text-base sm:text-[20px] font-bold mb-5 sm:mb-10'>Tell Us About Yourself</span>
                <span className='text-base sm:text-[20px] font-normal text-[#fff] block mb-3'>Select your preferred ID type to upload</span>
                <div className='flex flex-col gap-3'>
                    <div className='w-full h-12 rounded-md bg-[#F3F3F3] grid place-content-center cursor-pointer'>
                        <span className='text-base text-[#2A2A2A] font-normal'>Passport</span>
                    </div>
                    <div className='w-full h-12 rounded-md bg-[#F3F3F3] grid place-content-center cursor-pointer'>
                        <span className='text-base text-[#2A2A2A] font-normal'>Driver’s License</span>
                    </div>
                    <div className='w-full h-12 rounded-md bg-[#F3F3F3] grid place-content-center cursor-pointer'>
                        <span className='text-base text-[#2A2A2A] font-normal'>National ID</span>
                    </div>
                </div>
                <Link to="/upload-documents"> <button className='login__btn w-full h-12 cursor-pointer mt-10 text-sm sm:text-base'>Next</button></Link>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>
    </div>
  )
}

export default IdentityProof