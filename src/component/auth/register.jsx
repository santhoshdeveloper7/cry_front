import React, { useState } from 'react'
import "../../styleSheet/login.css"

// React Icon
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

import { Link, useNavigate } from 'react-router-dom';

import Term from '../term/term';
// redux
import { useDispatch } from 'react-redux';
// RTK query
import { useCreateEmailMutation } from '../../service/loginApi';
import { decrypt, encrypt } from '../../utilities/crypto';
import { setLoginData, setSignUpValue } from '../../features/LoginSlice';
import ResLoader from '../loader/resLoader';

const Register = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [ loginSubmit ] = useCreateEmailMutation()

    const [value, setValue] = useState("")
    const [valueError, setValueError] = useState("")
    const [loader, setLoader] = useState(false)

    const handleValue = (e) => {
        const { value } = e.target

        const regex = /^[^<>;]*$/

        if(regex.test(value)){
            setValue(value)
            setValueError("")
        }else{
            setValueError("Invalid email address")
        }

    }

    const handleValidate = () => {
        let valid = true
        let newError = ""

        if(!value){
            valid = false
            newError = "Email Address required"
        }else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)){
            valid = false
            newError = "Invalid email Address"
        }
        
        setValueError(newError)
        return valid
    }

    const submitLogin = async (e) => {
        e.preventDefault()

        if(!handleValidate()) return

        const data = {
            cry_email: value
        }
        console.log(data);

        const payload = {
            data: encrypt(JSON.stringify(data))
        }

        setLoader(true)

        try{
            const res = await loginSubmit(payload).unwrap()
            let decryptData = decrypt(res?.data)
            const resultData = JSON.parse(decryptData)
            console.log(resultData);
            if(resultData?.statuscode === 200){
                dispatch(setLoginData(resultData))
                navigate("/email-verification")
                setValue("")
                setValueError("")
            }
            
        }catch(err){
            console.log(err);
            
        }finally{
            setLoader(false)
        }
        
    }
    
  return (
    <div className='bg__img p-5 sm:p-10 flex'>
        <div className='ml-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-80px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-full sm:w-4/5 flex flex-col max-h-400px h-fit overflow-auto normalView px-10 sm:px-0 sm:pr-5'>
                <span className='block text-[#fff] text-[16px] sm:text-[20px] font-bold'>Start your crypto journey in a few steps</span>
                <span className='block text-[#fff] text-[16px] sm:text-[20px] font-bold my-5 sm:my-10'>Create your account</span>
                <form className='w-full' onSubmit={ submitLogin }>
                    <div>
                        <span className='text-[16px] sm:text-[20px] font-normal text-[#fff] mb-2 block'>Email Address</span>
                        <input type="text" placeholder='yourname@email.com' value={ value } onChange={ handleValue } className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                    </div>   
                    { valueError && <span className='error__msg block mt-2's> { valueError } </span> }                 
                    <div className='flex items-center gap-2 mt-5 sm:mt-10'>
                        <input type="checkbox" />
                        <span className='text-xs text-[#fff] font-normal'>I agree to Terms of Service & Privacy Policy</span>
                    </div>
                    { loader ? <button className='w-full h-12 login__btn mt-10 cursor-no-drop grid place-content-center pt-4' disabled> <ResLoader /> </button> :  <button className='w-full h-12 login__btn mt-10 cursor-pointer text-xs sm:text-base' type='submit' onClick={() => dispatch(setSignUpValue(1))}>Create Account</button> }
                </form>
                <Link to="/sign-in"> <button className='text-xs border-2 border-[#366FFF] cursor-pointer bg-[#0F1827] mt-3 sm:text-base font-normal text-[#fff] h-12 w-full rounded-[10px]'>Already have an account? Login</button> </Link>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>        
        </div>
    </div>
  )
}

export default Register