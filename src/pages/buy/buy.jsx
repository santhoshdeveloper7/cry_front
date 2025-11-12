import React from 'react'

// Tilt library
import Tilt from 'react-parallax-tilt';

// React icons
import { LuCopy } from "react-icons/lu";
import { FaRupeeSign } from "react-icons/fa";

// Framor motion
import { motion, easeInOut } from "framer-motion";


const Buy = () => {
  return (
    <div>
        <motion.div 
            className='grid grid-cols-4 gap-5'
            initial={{
                opacity: 0,
                y: "10px"
            }}
            whileInView={{
                opacity: 1,
                y: "0px"
            }}
            transition={{
                duration: 0.6,
                ease: easeInOut,
                delay: 0.2,
            }}
            viewport={{once:true}}
        >
            <Tilt
                glareEnable={true}
                glareMaxOpacity={0.45}
                glareColor="#366FFF"
                glarePosition="all"
                scale={1.05}
                transitionSpeed={250}
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                className='rounded-[20px] overflow-hidden'
            >
                <div className='bg-[#0F1827] rounded-[20px] grid place-content-center py-5 cursor-pointer'>
                    <div className='flex items-center flex-col'>
                        <div className='flex items-center'>
                            <FaRupeeSign className='text-[24px] text-[#fff]' /> 
                            <span className='text-[#fff] text-[32px] font-semibold block'>0:00 </span>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='text-[#9CA3AF] text-sm font-normal'>0x1388d...47cf</span>
                            <LuCopy className='text-[#9CA3AF]' />
                        </div>
                    </div>
                </div>
            </Tilt>
            <Tilt
                glareEnable={true}
                glareMaxOpacity={0.45}
                glareColor="#366FFF"
                glarePosition="all"
                scale={1.05}
                transitionSpeed={250}
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                className='rounded-[20px] overflow-hidden'
            >
                <div className='bg-[#0F1827] rounded-[20px] grid place-content-center py-5 cursor-pointer'>
                    <div className='flex items-center flex-col'>
                        <div className='flex items-center'>
                            <FaRupeeSign className='text-[24px] text-[#fff]' /> 
                            <span className='text-[#fff] text-[32px] font-semibold block'>0:00 </span>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='text-[#9CA3AF] text-sm font-normal'>0x1388d...47cf</span>
                            <LuCopy className='text-[#9CA3AF]' />
                        </div>
                    </div>
                </div>
            </Tilt>            
            <Tilt
                glareEnable={true}
                glareMaxOpacity={0.45}
                glareColor="#366FFF"
                glarePosition="all"
                scale={1.05}
                transitionSpeed={250}
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                className='rounded-[20px] overflow-hidden'
            >
                <div className='bg-[#0F1827] rounded-[20px] grid place-content-center py-5 cursor-pointer'>
                    <div className='flex items-center flex-col'>
                        <div className='flex items-center'>
                            <FaRupeeSign className='text-[24px] text-[#fff]' /> 
                            <span className='text-[#fff] text-[32px] font-semibold block'>0:00 </span>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='text-[#9CA3AF] text-sm font-normal'>0x1388d...47cf</span>
                            <LuCopy className='text-[#9CA3AF]' />
                        </div>
                    </div>
                </div>
            </Tilt>            
            <Tilt
                glareEnable={true}
                glareMaxOpacity={0.45}
                glareColor="#366FFF"
                glarePosition="all"
                scale={1.05}
                transitionSpeed={250}
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                className='rounded-[20px] overflow-hidden'
            >
                <div className='bg-[#0F1827] rounded-[20px] grid place-content-center py-5 cursor-pointer'>
                    <div className='flex items-center flex-col'>
                        <div className='flex items-center'>
                            <FaRupeeSign className='text-[24px] text-[#fff]' /> 
                            <span className='text-[#fff] text-[32px] font-semibold block'>0:00 </span>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='text-[#9CA3AF] text-sm font-normal'>0x1388d...47cf</span>
                            <LuCopy className='text-[#9CA3AF]' />
                        </div>
                    </div>
                </div>
            </Tilt>        
        </motion.div>

        <div className='bg-[#0F1827] rounded-[20px] my-6 px-11 py-10'>
            <span className='text-[#fff] text-lg font-bold'>Sell</span>
            <div className='grid place-content-center mt-5'>
                <form className='max-w-[800px] grid grid-cols-3 gap-x-10 gap-y-5'>
                    <div>
                        <span className='text-sm text-[#fff] block mb-3'>Coin</span>
                        <input type="text" className='w-full h-10 bg-[#fff] rounded-sm border-none outline-none px-4' />
                    </div>
                    <div>
                        <span className='text-sm text-[#fff] block mb-3'>Custom Value</span>
                        <input type="text" className='w-full h-10 bg-[#fff] rounded-sm border-none outline-none px-4' />
                    </div>
                    <div>
                        <span className='text-sm text-[#fff] block mb-3'>Amount</span>
                        <input type="text" className='w-full h-10 bg-[#fff] rounded-sm border-none outline-none px-4' />
                    </div>
                    <button className='cursor-pointer col-start-2 bg-[#366FFF] h-10 rounded-xl text-md text-[#fff] border-none outline-none mt-5'>Send</button>
                </form>
            </div>
        </div>

        <div className='my-6 bg-[#0F1827] rounded-[20px] py-11 px-10'>
            <div className='flex items-center'>
                <span className='text-[#fff] text-lg font-bold'>Recent Transactions</span>
                <div className='flex items-center gap-3 ml-auto'>
                    <span className='text-[#fff] text-normal text-md'>Filter</span>
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M12 0.857422H0V1.88597H12V0.857422Z" fill="white"/>
                            <path d="M12 5.48633H0V6.51488H12V5.48633Z" fill="white"/>
                            <path d="M12 10.1133H0V11.1418H12V10.1133Z" fill="white"/>
                            <ellipse cx="3.6361" cy="1.28569" rx="1.36364" ry="1.28569" fill="white"/>
                            <ellipse cx="8.63659" cy="6.00053" rx="1.36364" ry="1.28569" fill="white"/>
                            <ellipse cx="3.6361" cy="10.7134" rx="1.36364" ry="1.28569" fill="white"/>
                        </svg>
                    </span>
                    <div className='flex items-center gap-3'>
                        <button className='w-[94px] h-9 dash__tableBtn text-[#fff] text-md font-normal'>Send</button>
                        <button className='w-[94px] h-9 dash__tableBtn text-[#fff] text-md font-normal'>Received</button>
                        <button className='w-[94px] h-9 dash__tableBtn text-[#fff] text-md font-normal'>Swap</button>
                    </div>
                </div>
            </div>

            <div className='table__container mt-4'>
                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Date</th>
                            <th>Token</th>
                            <th>Order ID</th>
                            <th>Reference ID</th>
                            <th>Amount</th>
                            <th>UPI ID</th>
                            <th><span className='block'>Amount</span> Sent/Received</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>00/00/0000</td>
                            <td className='grid place-content-center'>
                                <div className='w-5 h-5 bg-[#5F6598] rounded-full grid place-content-center'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                                        <path d="M3.25011 7.11098L6.99845 1V1.00291L6.99932 1L10.7471 7.11014L10.749 7.11103L7.00069 9.28808V9.28741L6.99932 9.28821L6.99845 9.28735V9.28808L3.25011 7.11098Z" fill="white"/>
                                        <path d="M6.99845 12.9974V13L3.25 7.80992L6.99845 9.98585V9.98692L6.99935 9.98585L10.75 7.80992L6.99935 13L6.99845 12.9974Z" fill="white"/>
                                    </svg>
                                </div>
                            </td>
                            <td>12345</td>
                            <td>635478</td>
                            <td>₹200.00</td>
                            <td>ara@okbank</td>
                            <td className='grid place-content-center'>
                                <div>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <g clip-path="url(#clip0_66_3320)">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M10.5861 13.4148L11.7646 20.7216L16.95 7.05088L3.2793 12.2363L10.5861 13.4148Z" fill="url(#paint0_linear_66_3320)"/>
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M7.52205 16.0072C7.39194 16.1373 7.18075 16.1373 7.05064 16.0072C6.92054 15.8771 6.92054 15.6659 7.05064 15.5358L8.46486 14.1216C8.59496 13.9915 8.80615 13.9915 8.93626 14.1216C9.06637 14.2517 9.06637 14.4629 8.93626 14.593L7.52205 16.0072Z" fill="url(#paint1_linear_66_3320)"/>
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M7.75789 17.6576C7.62778 17.7877 7.41659 17.7877 7.28648 17.6576C7.15638 17.5275 7.15638 17.3163 7.28648 17.1862L9.4078 15.0649C9.53791 14.9347 9.7491 14.9347 9.87921 15.0649C10.0093 15.195 10.0093 15.4061 9.87921 15.5363L7.75789 17.6576Z" fill="url(#paint2_linear_66_3320)"/>
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M16.662 7.81061L10.6516 13.821L10.5861 13.4151L10.1802 13.3496L16.1906 7.3392L16.95 7.05117L16.662 7.81061Z" fill="url(#paint3_linear_66_3320)"/>
                                        </g>
                                        <defs>
                                            <linearGradient id="paint0_linear_66_3320" x1="7.52194" y1="16.479" x2="16.95" y2="7.05088" gradientUnits="userSpaceOnUse">
                                              <stop stop-color="#4481EB"/>
                                              <stop offset="1" stop-color="#04BDFD"/>
                                            </linearGradient>
                                            <linearGradient id="paint1_linear_66_3320" x1="7.05064" y1="16.0072" x2="8.93626" y2="14.1216" gradientUnits="userSpaceOnUse">
                                              <stop stop-color="#4481EB"/>
                                              <stop offset="1" stop-color="#04BDFD"/>
                                            </linearGradient>
                                            <linearGradient id="paint2_linear_66_3320" x1="7.28648" y1="17.6576" x2="9.87921" y2="15.0649" gradientUnits="userSpaceOnUse">
                                              <stop stop-color="#A0C4FC"/>
                                              <stop offset="1" stop-color="#C2E9FA"/>
                                            </linearGradient>
                                            <linearGradient id="paint3_linear_66_3320" x1="10.4159" y1="13.5853" x2="16.95" y2="7.05117" gradientUnits="userSpaceOnUse">
                                              <stop stop-color="#A0C4FC"/>
                                              <stop offset="1" stop-color="#C2E9FA"/>
                                            </linearGradient>
                                            <clipPath id="clip0_66_3320">
                                              <rect width="16" height="16" fill="white" transform="translate(0.686523 12) rotate(-45)"/>
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </td>
                            <td>Success</td>
                        </tr>
                        <tr>
                            <td>1</td>
                            <td>00/00/0000</td>
                            <td className='grid place-content-center'>
                                <div className='w-5 h-5 bg-[#5F6598] rounded-full grid place-content-center'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                                        <path d="M3.25011 7.11098L6.99845 1V1.00291L6.99932 1L10.7471 7.11014L10.749 7.11103L7.00069 9.28808V9.28741L6.99932 9.28821L6.99845 9.28735V9.28808L3.25011 7.11098Z" fill="white"/>
                                        <path d="M6.99845 12.9974V13L3.25 7.80992L6.99845 9.98585V9.98692L6.99935 9.98585L10.75 7.80992L6.99935 13L6.99845 12.9974Z" fill="white"/>
                                    </svg>
                                </div>
                            </td>
                            <td>12345</td>
                            <td>635478</td>
                            <td>₹200.00</td>
                            <td>ara@okbank</td>
                            <td className='grid place-content-center'>
                                <div>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <g clip-path="url(#clip0_66_3344)">
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M13.4144 10.5841L20.7211 11.7626L7.05039 16.9481L12.2358 3.27734L13.4144 10.5841Z" fill="url(#paint0_linear_66_3344)"/>
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M16.0072 7.51961C16.1373 7.3895 16.1373 7.17831 16.0072 7.0482C15.8771 6.91809 15.6659 6.91809 15.5358 7.0482L14.1216 8.46242C13.9915 8.59252 13.9915 8.80371 14.1216 8.93382C14.2517 9.06393 14.4629 9.06393 14.593 8.93382L16.0072 7.51961Z" fill="url(#paint1_linear_66_3344)"/>
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M17.6571 7.75593C17.7872 7.62583 17.7872 7.41464 17.6571 7.28453C17.527 7.15442 17.3158 7.15442 17.1857 7.28453L15.0644 9.40585C14.9343 9.53596 14.9343 9.74715 15.0644 9.87726C15.1945 10.0074 15.4057 10.0074 15.5358 9.87726L17.6571 7.75593Z" fill="url(#paint2_linear_66_3344)"/>
                                            <path fill-rule="evenodd" clip-rule="evenodd" d="M7.80963 16.6595L13.82 10.6491L13.4142 10.5836L13.3486 10.1777L7.33823 16.1881L7.0502 16.9476L7.80963 16.6595Z" fill="url(#paint3_linear_66_3344)"/>
                                        </g>
                                        <defs>
                                            <linearGradient id="paint0_linear_66_3344" x1="16.4785" y1="7.51998" x2="7.05039" y2="16.9481" gradientUnits="userSpaceOnUse">
                                              <stop stop-color="#4481EB"/>
                                              <stop offset="1" stop-color="#04BDFD"/>
                                            </linearGradient>
                                            <linearGradient id="paint1_linear_66_3344" x1="16.0072" y1="7.0482" x2="14.1216" y2="8.93382" gradientUnits="userSpaceOnUse">
                                              <stop stop-color="#4481EB"/>
                                              <stop offset="1" stop-color="#04BDFD"/>
                                            </linearGradient>
                                            <linearGradient id="paint2_linear_66_3344" x1="17.6571" y1="7.28453" x2="15.0644" y2="9.87726" gradientUnits="userSpaceOnUse">
                                              <stop stop-color="#A0C4FC"/>
                                              <stop offset="1" stop-color="#C2E9FA"/>
                                            </linearGradient>
                                            <linearGradient id="paint3_linear_66_3344" x1="13.5843" y1="10.4134" x2="7.0502" y2="16.9476" gradientUnits="userSpaceOnUse">
                                              <stop stop-color="#A0C4FC"/>
                                              <stop offset="1" stop-color="#C2E9FA"/>
                                            </linearGradient>
                                            <clipPath id="clip0_66_3344">
                                              <rect width="16" height="16" fill="white" transform="matrix(-0.707107 0.707107 0.707107 0.707107 12 0.685547)"/>
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </td>
                            <td>Success</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

    </div>
  )
}

export default Buy