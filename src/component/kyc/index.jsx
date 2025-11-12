import React from 'react'
import Term from '../term/term'
import { Link, useNavigate } from 'react-router-dom'

import { MdOutlineKeyboardBackspace } from "react-icons/md";

const IndexKyc = () => {

    const navigate = useNavigate()

  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto rounded-xl'>
            <div className='max-h-400px h-fit overflow-auto normalView py-10 sm:py-20 px-10 lg:px-20'>
                <div className='mb-5 sm:mb-10 flex items-center gap-1 cursor-pointer' onClick={() => navigate(-1)}>
                    <MdOutlineKeyboardBackspace className='text-lg text-[#fff]' />
                    <span className='text-md text-white font-medium'>back</span>
                </div>
                <span className='block text-[#fff] text-base sm:text-[20px] font-bold mb-5 sm:mb-10'>Complete your KYC</span>
                <div className='grid sm:grid-cols-2 gap-y-3 sm:gap-y-5 gap-x-5'>
                    <Link to="/bank-detail"><div className='h-10 rounded-[6px] border-1 border-white grid place-content-center'>
                        <span className='text-white text-xs sm:text-sm font-medium'>Bank details</span>
                    </div></Link>
                    <Link to="/business-documents"><div className='h-10 rounded-[6px] border-1 border-white grid place-content-center'>
                        <span className='text-white text-xs sm:text-sm font-medium'>Company documents</span>
                    </div></Link>
                    <Link to="/share-holder"> <div className='h-10 rounded-[6px] border-1 border-white grid place-content-center'>
                        <span className='text-white text-xs sm:text-sm font-medium'>Shareholder documents</span>
                    </div></Link>
                    <Link to="/authorized-documents"> <div className='h-10 rounded-[6px] border-1 border-white grid place-content-center'>
                        <span className='text-white text-xs sm:text-sm font-medium'>Authorized documents</span>
                    </div> </Link>
                    <Link to="/business-address"> <div className='h-10 rounded-[6px] border-1 border-white grid place-content-center'>
                        <span className='text-white text-xs sm:text-sm font-medium'>Business address</span>
                    </div></Link>
                </div>
                <div>
                    <Link to="/"><button className='login__btn w-full mt-10 h-12 cursor-pointer text-sm sm:text-base'>Continue</button></Link>
                </div>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>
    </div>
  )
}

export default IndexKyc