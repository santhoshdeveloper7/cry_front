import React from 'react'
import Term from '../term/term'
import { Link } from 'react-router-dom'

const BusinessType = () => {
  return (
    <div className='bg__img p-7 flex'>
        <div className='mx-auto bg-[#0F1827] pl-[70px] h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto pb-10 rounded-xl'>
            <div className='w-4/5'>
                <span className='block text-[#fff] text-[20px] font-bold'>What’s your business type?</span>
                <form className='my-10'>
                    <div className='flex items-center gap-10 border-b border-b-[#152E57] py-4'>
                        <input type="checkbox" />
                        <span className='text-[#fff] text-base font-normal'>Individual</span>
                    </div>
                    <div className='flex items-center gap-10 border-b border-b-[#152E57] py-4'>
                        <input type="checkbox" />
                        <span className='text-[#fff] text-base font-normal'>Business</span>
                    </div>
                    <Link to="/customer-detail"><button className='login__btn w-full h-12 cursor-pointer mt-10'>Continue</button></Link>
                </form>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>
    </div>
  )
}

export default BusinessType