import React, { useState } from 'react'

// React Otp
import OtpInput from 'react-otp-input';
import Term from '../term/term';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { decrypt, encrypt } from '../../utilities/crypto';
import { useEmailOtpMutation, useEmailVerifyOtpMutation } from '../../service/loginApi';
import { setLoginData } from '../../features/LoginSlice';
import ResLoader from '../loader/resLoader';

const EmailVerify = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { email, uniqueid } = useSelector((state) => state?.loginData?.login)
    const valueNum = useSelector((state) => state?.loginData?.signUpValue)

    const [ otpVerify ] = useEmailOtpMutation()
    const [emailOtpVerify] = useEmailVerifyOtpMutation()

    const [otp, setOtp] = useState("")
    const [otpError, setOtpError] = useState("")
    const [loader, setLoader] = useState(false)

    const submitOtp = async (e) => {
        e.preventDefault()

        setOtpError("")

        if(!otp){
            setOtpError("Otp is required")
        }else if(otp.length < 6){
            setOtpError("Otp enter 6 numbers")
            return
        }

        const data = {
            cry_email: email,
            email_otp: otp,
            uniqueid: uniqueid
        }
        console.log(data);

        const payload = {
            data: encrypt(JSON.stringify(data))
        }

        setLoader(true)

        try{
            let res
            if(valueNum === 1){
                res = await emailOtpVerify(payload).unwrap()
            }else{
                res = await otpVerify(payload).unwrap()
            }
            let decryptData = decrypt(res?.data)
            const resultData = JSON.parse(decryptData)
            console.log(resultData);
            if(resultData?.statuscode === 200){
                dispatch(setLoginData(resultData))
                if(valueNum === 1){
                    navigate("/create-pass")
                }else{
                    navigate("/")
                }
                setOtp("")
                setOtpError("")
            }
        }catch(err){
            console.log(err);
            if(err?.data?.statuscode === 400){
                setOtpError(err?.data?.message)
            }
        }finally{
            setLoader(false)
        }
        
    }

  return (
    <div className='bg__img p-5 sm:p-10 flex'>
        <div className='ml-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-80px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-full sm:w-4/5 max-h-400px h-fit normalView px-10 sm:px-0 sm:pr-5'>
                <span className='block text-[#fff] text-[16px] sm:text-[20px] font-bold'>Verify Your Email</span>
                <span className='text-[16px] sm:text-[20px] font-normal text-[#fff] mb-3 block mt-5 sm:mt-10'>Enter the 6-digit code we sent to your email.</span>
                <form onSubmit={ submitOtp } autoComplete='off'>
                    <OtpInput 
                        numInputs={6}
                        value={ otp }
                        onChange={ setOtp }
                        inputType='password'
                        renderInput={(props) => <input {...props} />}
                        containerStyle={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: "8px", flexWrap:"wrap" }}
                        inputStyle={{width:"60px", height:"60px", borderRadius:"4px", outline:"none", background: "#fff", fontSize: "20px"}}
                    />
                    { otpError && <span className='error__msg mt-2 block'> { otpError } </span> }
                    { loader ? <button className='w-full h-12 login__btn mt-10 cursor-no-drop grid place-content-center pt-4' disabled> <ResLoader /> </button> : <button className='login__btn w-full h-12 cursor-pointer mt-10 text-xs sm:text-base'>Verify & Continue</button> }
                </form>
                <button type='submit' className='border-2 border-[#366FFF] cursor-pointer bg-[#0F1827] mt-3 text-xs sm:text-base font-normal text-[#fff] h-12 w-full rounded-[10px]'>Resend OTP (in 30s)</button>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>
    </div>
  )
}

export default EmailVerify