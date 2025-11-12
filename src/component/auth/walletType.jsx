import React from 'react'
import Term from '../term/term'
import { Link } from 'react-router-dom'

const WalletType = () => {
  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-full sm:w-4/5 flex flex-col max-h-400px h-fit overflow-auto normalView px-10 sm:px-0 sm:pr-5'>
                <span className='block text-[#fff] text-base sm:text-[20px] font-bold mb-5 sm:mb-10'>Select wallet</span>
                <form>
                    <div className='flex items-center gap-5 sm:gap-10 border-b border-b-[#152E57] py-4'>
                        <input type="checkbox" />
                        <span className='text-[#fff] text-xs sm:text-base font-normal'>My Wallet</span>
                    </div>
                    <div className='flex items-center gap-5 sm:gap-10 border-b border-b-[#152E57] py-4'>
                        <input type="checkbox" />
                        <span className='text-[#fff] text-xs sm:text-base font-normal'>Other wallet</span>
                    </div>
                    <div className='mt-4'>
                        <span className='text-xs sm:text-base text-white font-medium block'>Add Wallet</span>
                        <input type="text" placeholder='Wallet' className='mt-3 rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                    </div>
                    <div>
                        <span className='text-[#366FFF] text-xs sm:text-base font-medium text-center mt-3 block'>Add more</span>
                    </div>
                    <div className='mt-10'>
                        <Link to="/kyc"><button className='w-full h-12 login__btn mt-10 cursor-pointer text-sm sm:text-base'>Continue</button></Link>
                        <button type='submit' className='border-2 border-[#366FFF] cursor-pointer bg-[#0F1827] mt-4 text-sm sm:text-base font-normal text-[#fff] h-12 w-full rounded-[10px]'>Skip to dashboard</button>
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

export default WalletType