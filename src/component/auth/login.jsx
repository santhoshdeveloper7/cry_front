import React, { useEffect, useState } from 'react'
import "../../styleSheet/login.css"

// React Icon
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

import { Link, useNavigate } from 'react-router-dom';

import Term from '../term/term';
// redux
import { useDispatch } from 'react-redux';
// RTK query
import { useSubmitLoginMutation } from '../../service/loginApi';
import { decrypt, encrypt } from '../../utilities/crypto';
import { resetSignUpValue, setLoginData } from '../../features/LoginSlice';
import ResLoader from '../loader/resLoader';


const Login = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [ loginSubmit ] = useSubmitLoginMutation()

    const [formData, setFormData] = useState({
        value: "",
        pass: ""
    })
    const [formDataError, setFormDataError] = useState({
        value: "",
        pass: ""
    })

    const [eyeShow, setEyeShow] = useState(false)
    const [loader, setLoader] = useState(false)

    const handleShow = () => {
        setEyeShow((pre) => !pre)
    }

    const handleValue = (e) => {
        const { name, value } = e.target

        const character = [ "value", "pass" ]
        const regex = /^[^<>;]*$/

        if(character.includes(name)){
            if(regex.test(value)){
                setFormData({ ...formData, [name]: value })
                setFormDataError({ ...formDataError, [name]: "" })
            }
        }else{
            setFormData({ ...formData, [name]: value })
            setFormDataError({ ...formDataError, [name]: "" })
        }

    }

    const handleValidate = () => {
        let valid = true
        const newError = {}

        if(!formData.value){
            valid = false
            newError.value = "Email Address required"
        }else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.value)){
            valid = false
            newError.value = "Invalid email Address"
        }

        if(!formData.pass){
            valid = false
            newError.pass = "Password is required"
        }else if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).+$/.test(formData.pass)){
            valid = false
            newError.pass = "Incorrect password"
        }else if (formData.pass.length < 8){
            valid = false
            newError.pass = "Password must be 8 characters"
        }
        
        setFormDataError(newError)
        return valid
    }

    const submitLogin = async (e) => {
        e.preventDefault()

        if(!handleValidate()) return

        const data = {
            cry_email: formData.value,
            cry_password: formData.pass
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
                setFormData({
                    value: "",
                    pass: ""
                })
                setFormDataError({
                    value: "",
                    pass: ""
                })
            }
            
        }catch(err){
            console.log(err);
            if(err?.data?.statuscode === 401){
                setFormDataError({
                    ...formDataError, 
                    pass: err?.data?.message
                })
            }
            console.log(err.data.message);         
        }finally{
            setLoader(false)
        }
        
    }

    useEffect(() => {
        dispatch(resetSignUpValue())
    }, [])

  return (
    <div className='bg__log p-10 flex'>
        <div className='ml-auto bg-[#0F1827] pl-[70px] h-[calc(100vh-80px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto pb-10 rounded-xl'>
            <div className='w-4/5 h-full flex flex-col justify-center pt-10 overflow-auto'>
                <span className='block text-[#fff] text-[20px] font-bold'>Start your crypto journey in a few steps</span>
                <span className='block text-[#fff] text-[20px] font-bold my-10'>Login your account</span>
                <form className='w-full' onSubmit={ submitLogin }>
                    <div>
                        <span className='text-[20px] font-normal text-[#fff] mb-2 block'>Email Address</span>
                        <input type="text" placeholder='yourname@email.com' name='value' value={ formData.value } onChange={ handleValue } className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none' />
                    </div>   
                    { formDataError.value && <span className='error__msg block mt-2'> { formDataError.value } </span> }   
                    <div className='mt-5'>
                        <span className='text-[20px] font-normal text-[#fff] mb-2 block'>Password</span>
                        <div className='rounded-md w-full h-12 bg-[#F3F3F3] px-4 flex items-center justify-between'>
                            <input type={ eyeShow ? "text" : "password" } placeholder='********' name='pass' value={ formData.pass } onChange={ handleValue } className='placeholder:text-[rgba(42,42,42,0.4)] placeholder:text-base border-none outline-none w-full h-full' />
                            <span className='text-xl cursor-pointer' onClick={ handleShow }> { eyeShow ? <FaRegEye /> : <FaRegEyeSlash /> } </span>
                        </div>
                    </div>
                    { formDataError.pass && <span className='error__msg block mt-2'> { formDataError.pass } </span> }   
                    { loader ? <button className='w-full h-12 login__btn mt-10 cursor-no-drop grid place-content-center pt-4' disabled> <ResLoader /> </button> : <button className='w-full h-12 login__btn mt-10 cursor-pointer border-none outline-none' type='submit'>Submit</button> }
                </form>
                <Link to="/sign-up"> <button className='border-2 border-[#366FFF] cursor-pointer bg-[#0F1827] mt-3 text-base font-normal text-[#fff] h-12 w-full rounded-[10px]'>Create account? Register</button> </Link>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>        
        </div>
    </div>
  )
}

export default Login