import React, { useState } from 'react'
import "../../styleSheet/login.css"

// React Icon
import { BsFileEarmarkCheck } from "react-icons/bs";
import { MdOutlineUploadFile } from "react-icons/md";

import Term from '../term/term';
import { Link } from 'react-router-dom';

const UploadDocument = () => {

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
        <div className='mx-auto bg-[#0F1827] sm:pl-[70px] sm:h-[calc(100vh-60px)] w-full max-w-[680px] flex flex-col justify-center overflow-auto py-10 sm:py-20 rounded-xl'>
            <div className='w-full sm:w-4/5 flex flex-col max-h-400px h-fit overflow-auto normalView px-10 sm:px-0 sm:pr-5'>
                <span className='block text-[#fff] text-base sm:text-[20px] font-bold mb-5 sm:mb-10'>Upload Your ID Document</span>
                <form>
                    <div>
                        <span className='text-[#fff] text-xs sm:text-sm md:text-base font-normal block mb-3'>Upload Front</span>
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
                                <span className='ml-1 text-[#fff] text-[10px] sm:text-base font-normal'>
                                    {isUploaded ? 'Re-Upload file' : 'Upload file'}
                                </span>
                            </div>
                        </div>
                        <span className='text-[10px] sm:text-xs font-normal text-[rgba(255,255,255,0.6)] text-right block mt-2'>JPEG, PDF or PNG formats only: within *4MB </span>
                    </div>
                    
                    <div>
                        <span className='text-[#fff] text-xs sm:text-sm md:text-base font-normal block mb-3'>Upload Back</span>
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
                                <span className='ml-1 text-[#fff] text-[10px] sm:text-base font-normal'>
                                    {isUploaded ? 'Re-Upload file' : 'Upload file'}
                                </span>
                            </div>
                        </div>
                        <span className='text-[10px] sm:text-xs font-normal text-[rgba(255,255,255,0.6)] text-right block mt-2'>JPEG, PDF or PNG formats only: within *4MB </span>
                    </div>

                    <Link to="/upload-selfie"><button className='w-full h-12 login__btn mt-10 cursor-pointer text-sm sm:text-base'>Continue</button></Link>
                </form>
                <div className='mt-10'>
                    <Term />
                </div>
            </div>
        </div>
    </div>
  )
}

export default UploadDocument