import React, { useState } from 'react'

// React Icon
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { useCreatePassMutation } from '../../service/loginApi';
import { decrypt, encrypt } from '../../utilities/crypto';
import ResLoader from '../loader/resLoader';
import { setLoginData } from '../../features/LoginSlice';
import Term from '../term/term';

const CreatePass = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { email } = useSelector((state) => state?.loginData?.login)

    const [ addPassword ] = useCreatePassMutation()
    
    const [eyeShow, setEyeShow] = useState(false)
    const [eyeShow1, setEyeShow1] = useState(false)
    const [loader, setLoader] = useState(false)

    const handleShow = () => {
        setEyeShow((pre) => !pre)
    }
    const handleShowCon = () => {
        setEyeShow1((pre) => !pre)
    }

    const [passValidation, setPassValidation] = useState({
        length: false,
        number: false,
        specialCharacter: false,
        capitalLetter: false
    })

    const [password, setPassword] = useState({
        pass: "",
        conPass: ""
    })

    const [passwordError, setPasswordError] = useState({
        pass: "",
        conPass: ""
    })

    const handlePass = (e) => {
        const { name, value } = e.target
        const regex = /^[^<>]*$/
        
        if (!regex.test(value)) return
        
        setPassword({ ...password, [name]: value })
        setPasswordError({ ...passwordError, [name]: "" })
        
        if (name === "pass") {
            const length = value.length >= 8
            const number = /[0-9]/.test(value)
            const specialCharacter = /[!@#$%^&*(),.?":{}|]/.test(value)
            const capitalLetter = /[A-Z]/.test(value)
            setPassValidation({ length, number, specialCharacter, capitalLetter })
        }
    }


    const validatePassword = () => {
        const length = password.pass.length >= 8
        const number = /[0-9]/.test(password.pass)
        const specialCharacter = /[!@#$%^&*(),.?":{}|]/.test(password.pass)
        const capitalLetter = /[A-Z]/.test(password.pass)
    
        setPassValidation({ length, number, specialCharacter, capitalLetter })
    
        let valid = true
        const newError = {}
    
        if (!length) valid = false
        if (!number) valid = false
        if (!specialCharacter) valid = false
        if (!capitalLetter) valid = false
        if (password.conPass && password.pass !== password.conPass) valid = false
    
        if (!length) newError.pass = "Must include at least 8 characters"
        else if (!number) newError.pass = "Must include at least 1 number"
        else if (!specialCharacter) newError.pass = "Must include at least 1 special character"
        else if (!capitalLetter) newError.pass = "Must include at least 1 capital letter"
        else if (password.conPass && password.pass !== password.conPass)
          newError.conPass = "Passwords do not match"
    
        setPasswordError(newError)
        return valid
    }

    const submitPass = async (e) => {
        e.preventDefault()

        if (!validatePassword()) return

        const data = {
            cry_email: email,
            cry_password: password.pass
        }
        console.log(data);

        const payload = {
            data: encrypt(JSON.stringify(data))
        }

        setLoader(true)

        try{
            const res = await addPassword(payload).unwrap()
            let decryptData = decrypt(res?.data)
            const resultData = JSON.parse(decryptData)
            console.log(resultData);
            if(resultData?.statuscode === 200){
                dispatch(setLoginData(resultData))
                navigate("/")
                setPassword({
                    pass: "",
                    conPass: ""
                })
                setPasswordError({
                    pass: "",
                    conPass: ""
                })
                setPassValidation({
                    length: false,
                    number: false,
                    specialCharacter: false,
                    capitalLetter: false
                })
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
            <div className='w-full sm:w-4/5 max-h-400px h-fit overflow-x-auto normalView px-10 sm:pr-5'>
                <span className='block text-[#fff] text-xs sm:text-[20px] font-bold mb-5 sm:mb-10'>Create Password</span>
                <form className='flex flex-col gap-3' onSubmit={ submitPass }>
                    <div>
                        <span className='text-xs sm:text-[20px] font-normal text-[#fff] mb-2 block'>Password</span>
                        <div className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 flex items-center justify-between'>
                            <input type={ eyeShow ? "text" : "password" } placeholder='********' name='pass' value={ password.pass } onChange={ handlePass } className='placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none w-full h-full' />
                            <span className='text-xl cursor-pointer' onClick={ handleShow }> { eyeShow ? <FaRegEye /> : <FaRegEyeSlash /> } </span>
                        </div>
                    </div>
                    <div>
                        <span className='text-xs sm:text-[20px] font-normal text-[#fff] mb-2 block'>Confirm Password</span>
                        <div className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 flex items-center justify-between'>
                            <input type={ eyeShow ? "text" : "password" } placeholder='********' name='conPass' value={ password.conPass } onChange={ handlePass } className='placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none w-full h-full' />
                            <span className='text-xl cursor-pointer' onClick={ handleShowCon }> { eyeShow1 ? <FaRegEye /> : <FaRegEyeSlash /> } </span>
                        </div>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <div className={`flex items-center text-[10px] sm:text-sm font-medium ${passValidation.length ? "text-[#3DFF2B]" : "text-[#999]"}`}>
                            <IoMdCheckmarkCircleOutline className='inline-block SiTicktick'/>  
                            <span className='inline-block SiTicktick ml-2'>Must include 8 characters</span>
                        </div>
                        <div className={`flex items-center text-[10px] sm:text-sm font-medium ${passValidation.number ? "text-[#3DFF2B]" : "text-[#999]"}`}>
                            <IoMdCheckmarkCircleOutline className='inline-block SiTicktick'/>  
                            <span className='inline-block ml-2 SiTicktick'>Must include a number</span>
                        </div>
                        <div className={`flex items-center text-[10px] sm:text-sm font-medium ${passValidation.specialCharacter ? "text-[#3DFF2B]" : "text-[#999]"}`}>
                            <IoMdCheckmarkCircleOutline className='inline-block SiTicktick'/>          
                            <span className='inline-block ml-2 SiTicktick'>Must include a special character</span>
                        </div>
                        <div className={`flex items-center text-[10px] sm:text-sm font-medium ${passValidation.capitalLetter ? "text-[#3DFF2B]" : "text-[#999]"}`}>
                            <IoMdCheckmarkCircleOutline className='inline-block SiTicktick'/>          
                            <span className='inline-block ml-2 SiTicktick'>Must include 1 capital letter</span>
                        </div>
                    </div>
                    {passwordError.pass && <span className="error__msg block mt-2">{passwordError.pass}</span>}
                    {passwordError.conPass && <p className="error__msg block mt-2">{passwordError.conPass}</p>}
                    { loader ? <button className='w-full h-12 login__btn mt-10 cursor-no-drop grid place-content-center pt-4' disabled> <ResLoader /> </button> :<button className='w-full h-12 login__btn mt-10 cursor-pointer text-xs sm:text-base' type='submit'>Submit</button> }
                </form>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>                    
    </div>
  )
}

export default CreatePass