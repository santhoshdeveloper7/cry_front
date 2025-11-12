import React from 'react'
import Term from '../term/term'
import { Link } from 'react-router-dom'

const ReviewDetail = () => {
  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-full sm:w-4/5 flex flex-col max-h-400px h-fit overflow-auto normalView px-10 sm:px-0 sm:pr-5'>
                <span className='block text-[#fff] text-[20px] font-bold mb-10'>Help Us Understand You</span>
                <div className='overflow-auto pr-5'>
                    <div className='border-b border-[rgba(255,255,255,0.4)] pb-4'>
                        <span className='block text-[rgba(255,255,255,0.6)] text-sm sm:text-base font-medium mb-3'>What’s your mobile number?</span>
                        <span className='text-white font-medium text-sm sm:text-base block'>+917878787878</span>
                    </div>
                    <div className='border-b border-[rgba(255,255,255,0.4)] py-4'>
                        <span className='block text-[rgba(255,255,255,0.6)] text-sm sm:text-base font-medium mb-3'>What’s your name?</span>
                        <span className='text-white font-medium text-sm sm:text-base block'>Daffodil</span>
                    </div>
                    <div className='border-b border-[rgba(255,255,255,0.4)] py-4'>
                        <span className='block text-[rgba(255,255,255,0.6)] text-sm sm:text-base font-medium mb-3'>Where do you plan to use Haodapay for collecting payments?</span>
                        <span className='text-white font-medium text-sm sm:text-base block'>on my website</span>
                    </div>
                    <div className='border-b border-[rgba(255,255,255,0.4)] py-4'>
                        <span className='block text-[rgba(255,255,255,0.6)] text-sm sm:text-base font-medium mb-3'>What’s your business type?</span>
                        <span className='text-white font-medium text-sm sm:text-base block'>Private Limited</span>
                    </div>
                    <div className='border-b border-[rgba(255,255,255,0.4)] py-4'>
                        <span className='block text-[rgba(255,255,255,0.6)] text-sm sm:text-base font-medium mb-3'>What’s your personal PAN number?</span>
                        <span className='text-white font-medium text-sm sm:text-base block'>GHCPE6781M</span>
                    </div>
                    <div className='py-4'>
                        <span className='block text-[rgba(255,255,255,0.6)] text-sm sm:text-base font-medium mb-3'>What’s the name on your PAN?</span>
                        <span className='text-white font-medium text-sm sm:text-base block'>Daffodil</span>
                    </div>
                </div>
                <div>
                    <Link to="/wallet-type"><button className='w-full h-12 login__btn mt-10 cursor-pointer text-sm sm:text-base'>Submit for Verification</button></Link>
                    <button type='submit' className='border-2 border-[#366FFF] cursor-pointer bg-[#0F1827] mt-4 text-sm sm:text-base font-normal text-[#fff] h-12 w-full rounded-[10px]'>Edit Information</button>
                </div>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>
    </div>
  )
}

export default ReviewDetail