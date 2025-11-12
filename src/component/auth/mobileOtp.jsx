import React, { useState } from 'react'

// React Otp
import OtpInput from 'react-otp-input';
import Term from '../term/term';
import { Link } from 'react-router-dom';

const MobileOtp = () => {

    const [otp, setOtp] = useState("")

  return (
    <div className='bg__img p-5 sm:p-10 flex'>
        <div className='ml-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-80px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-4/5'>
                <span className='block text-[#fff] text-[16px] sm:text-[20px] font-bold'>Verify Your Mobile</span>
                <span className='text-[16px] sm:text-[20px] font-normal text-[#fff] mb-3 block mt-10'>Enter the 6-digit code we sent to your Mobile number.</span>
                <div>
                    <OtpInput 
                        numInputs={6}
                        value={ otp }
                        onChange={ setOtp }
                        renderInput={(props) => <input {...props} />}
                        containerStyle={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: "8px", flexWrap:"wrap"}}
                        inputStyle={{width:"60px", height:"60px", borderRadius:"4px", outline:"none", background: "#fff", fontSize: "20px"}}
                    />
                    <Link to="/business-type"><button className='login__btn w-full h-12 cursor-pointer mt-10 text-xs sm:text-base'>Verify & Continue</button></Link>
                </div>
                <button className='border-2 border-[#366FFF] cursor-pointer bg-[#0F1827] mt-3 text-xs sm:text-base font-normal text-[#fff] h-12 w-full rounded-[10px]'>Resend OTP (in 30s)</button>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>
    </div>
  )
}

export default MobileOtp