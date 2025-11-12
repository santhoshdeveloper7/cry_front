import React, { useState } from 'react'
import Term from '../term/term';

// React Icon
import { BsFileEarmarkCheck } from "react-icons/bs";
import { MdOutlineUploadFile } from "react-icons/md";
import { MdOutlineKeyboardBackspace } from "react-icons/md";

import { Link, useNavigate } from 'react-router-dom';

const ShareHolder = () => {

    const navigate = useNavigate()

    const [selectedFile, setSelectedFile] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [isUploaded, setIsUploaded] = useState(false);
    
    const formatFile = (selectedFile) => {
        if(selectedFile.length > 8){
            return `${selectedFile.slice(0,8)}...`
        }
        return selectedFile
    }
    
    const handleFileChangeFront = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 4 * 1024 * 1024) {
                setErrorMessage('File size exceeds 4MB');
                setSelectedFile(null);
                setIsUploaded(false);
            } else if (!['image/jpeg', 'image/png', 'application/pdf'].includes(file.type)) {
                setErrorMessage('Invalid file type. Only JPEG, PNG, and PDF are allowed.');
                setSelectedFile(null);
                setIsUploaded(false);
            } else {
                setErrorMessage('');
                setSelectedFile(file);
                setIsUploaded(true);
            }
        }
    };

    const handleUploadClick = () => {
        document.getElementById('fileInput').click();
    };
    
  return (
    <div className='bg__img p-5 sm:p-7 flex'>
        <div className='mx-auto bg-[#0F1827] normalView p-10 md:p-20 h-[calc(100vh-60px)] w-full max-w-[1280px] flex flex-col justify-center rounded-xl'>
            <div className='mb-10 flex items-center gap-1 cursor-pointer' onClick={() => navigate(-1)}>
                <MdOutlineKeyboardBackspace className='text-lg text-[#fff]' />
                <span className='text-md text-white font-medium'>back</span>
            </div>
            <span className='block text-[#fff] text-base sm:text-[20px] font-bold mb-5 sm:mb-10'>Shareholders / UBO (Ultimate Beneficial Owner)</span>
            <form className='max-h-400px h-fit overflow-auto pr-5'>
                <div className='grid lg:grid-cols-2 gap-5'>
                <div>
                    <span className='text-[#fff] text-xs sm:text-sm md:text-base font-normal block mb-3'>Valid Passport Copy</span>
                    <div className='file__nameContent h-12 sm:h-[68px] flex items-center px-4'>
                        <div className='w-1/2'>
                            <input 
                                type='file' 
                                id='fileInput' 
                                style={{ display: 'none' }} 
                                onChange={handleFileChangeFront} 
                            />
                            {selectedFile && (
                                <span className='file__selectedName'>{formatFile(selectedFile.name)}</span>
                            )}
                        </div>
                        <div className='file__nameChange flex items-center ml-auto' onClick={handleUploadClick}>
                            {isUploaded ? <BsFileEarmarkCheck className='text-[#fff] text-xl'/> : <MdOutlineUploadFile className='text-[#fff] text-xl' /> }
                            <span className='ml-1 text-[#fff] text-xs sm:text-sm md:sm:text-base font-normal'>
                                {isUploaded ? 'Re-Upload file' : 'Upload file'}
                            </span>
                        </div>
                    </div>
                    <span className='text-[10px] sm:text-xs font-normal text-[rgba(255,255,255,0.6)] text-right block mt-2'>JPEG, PDF or PNG formats only: within *4MB </span>
                </div>
                <div>
                    <span className='text-[#fff] text-xs sm:text-sm md:text-base font-normal block mb-3'>Pan / Aadharcard</span>
                    <div className='file__nameContent h-12 sm:h-[68px] flex items-center px-4'>
                        <div className='w-1/2'>
                            <input 
                                type='file' 
                                id='fileInput' 
                                style={{ display: 'none' }} 
                                onChange={handleFileChangeFront} 
                            />
                            {selectedFile && (
                                <span className='file__selectedName'>{formatFile(selectedFile.name)}</span>
                            )}
                        </div>
                        <div className='file__nameChange flex items-center ml-auto' onClick={handleUploadClick}>
                            {isUploaded ? <BsFileEarmarkCheck className='text-[#fff] text-xl'/> : <MdOutlineUploadFile className='text-[#fff] text-xl' /> }
                            <span className='ml-1 text-[#fff] text-xs sm:text-sm md:text-base font-normal'>
                                {isUploaded ? 'Re-Upload file' : 'Upload file'}
                            </span>
                        </div>
                    </div>
                    <span className='text-[10px] sm:text-xs font-normal text-[rgba(255,255,255,0.6)] text-right block mt-2'>JPEG, PDF or PNG formats only: within *4MB </span>
                </div>
                <div>
                    <span className='text-[#fff] text-xs sm:text-sm md:text-base font-normal block mb-3'>Proof of Address</span>
                    <div className='file__nameContent h-12 sm:h-[68px] flex items-center px-4'>
                        <div className='w-1/2'>
                            <input 
                                type='file' 
                                id='fileInput' 
                                style={{ display: 'none' }} 
                                onChange={handleFileChangeFront} 
                            />
                            {selectedFile && (
                                <span className='file__selectedName'>{formatFile(selectedFile.name)}</span>
                            )}
                        </div>
                        <div className='file__nameChange flex items-center ml-auto' onClick={handleUploadClick}>
                            {isUploaded ? <BsFileEarmarkCheck className='text-[#fff] text-xl'/> : <MdOutlineUploadFile className='text-[#fff] text-xl' /> }
                            <span className='ml-1 text-[#fff] text-xs sm:text-sm md:text-base font-normal'>
                                {isUploaded ? 'Re-Upload file' : 'Upload file'}
                            </span>
                        </div>
                    </div>
                    <span className='text-[10px] sm:text-xs font-normal text-[rgba(255,255,255,0.6)] text-right block mt-2'>JPEG, PDF or PNG formats only: within *4MB </span>
                </div>
                <div>
                    <span className='text-[#fff] text-xs sm:text-sm md:text-base font-normal block mb-3'>Resume or Profile</span>
                    <div className='file__nameContent h-12 sm:h-[68px] flex items-center px-4'>
                        <div className='w-1/2'>
                            <input 
                                type='file' 
                                id='fileInput' 
                                style={{ display: 'none' }} 
                                onChange={handleFileChangeFront} 
                            />
                            {selectedFile && (
                                <span className='file__selectedName'>{formatFile(selectedFile.name)}</span>
                            )}
                        </div>
                        <div className='file__nameChange flex items-center ml-auto' onClick={handleUploadClick}>
                            {isUploaded ? <BsFileEarmarkCheck className='text-[#fff] text-xl'/> : <MdOutlineUploadFile className='text-[#fff] text-xl' /> }
                            <span className='ml-1 text-[#fff] text-xs sm:text-sm md:text-base font-normal'>
                                {isUploaded ? 'Re-Upload file' : 'Upload file'}
                            </span>
                        </div>
                    </div>
                    <span className='text-[10px] sm:text-xs font-normal text-[rgba(255,255,255,0.6)] text-right block mt-2'>JPEG, PDF or PNG formats only: within *4MB </span>
                </div>
                <div>
                    <span className='text-[#fff] text-xs sm:text-sm md:text-base font-normal block mb-3'>Declaration of Source of Funds</span>
                    <div className='file__nameContent h-12 sm:h-[68px] flex items-center px-4'>
                        <div className='w-1/2'>
                            <input 
                                type='file' 
                                id='fileInput' 
                                style={{ display: 'none' }} 
                                onChange={handleFileChangeFront} 
                            />
                            {selectedFile && (
                                <span className='file__selectedName'>{formatFile(selectedFile.name)}</span>
                            )}
                        </div>
                        <div className='file__nameChange flex items-center ml-auto' onClick={handleUploadClick}>
                            {isUploaded ? <BsFileEarmarkCheck className='text-[#fff] text-xl'/> : <MdOutlineUploadFile className='text-[#fff] text-xl' /> }
                            <span className='ml-1 text-[#fff] text-xs sm:text-sm md:text-base font-normal'>
                                {isUploaded ? 'Re-Upload file' : 'Upload file'}
                            </span>
                        </div>
                    </div>
                    <span className='text-[10px] sm:text-xs font-normal text-[rgba(255,255,255,0.6)] text-right block mt-2'>JPEG, PDF or PNG formats only: within *4MB </span>
                </div>
                </div>
                <div className='grid grid-cols-2 gap-5 pr-10'>
                    <Link to="/wallet-type" className='col-start-1'><button className='col-start-1 w-full h-12 login__btn mt-10 cursor-pointer text-sm sm:text-base'>Submit for Verification</button></Link>
                </div>
            </form>
            <div className='mt-10'>
                <Term />
            </div>
        </div>
    </div>
  )
}

export default ShareHolder