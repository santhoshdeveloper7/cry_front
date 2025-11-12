import React from 'react'

// Framor motion
import { motion, easeInOut } from "framer-motion";

// Tilt library
import Tilt from 'react-parallax-tilt';

// React icons
import { FaRupeeSign } from "react-icons/fa";
import { LuCopy } from "react-icons/lu";

const Receive = () => {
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

        <motion.div 
            className='my-6 bg-[#0F1827] rounded-[20px] py-11 px-10'
            initial={{
                opacity: 0,
                y: "16px"
            }}
            whileInView={{
                opacity: 1,
                y: "0px"
            }}
            transition={{
                duration: 0.6,
                ease: easeInOut,
                delay: 0.6,
            }}
            viewport={{
                once: true
            }}
        >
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
                    {/* <div className='flex items-center gap-3'>
                        <motion.button 
                            className='w-[94px] h-9 dash__tableBtn text-[#fff] text-md font-normal'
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
                                delay: 1.2
                            }}
                            viewport={{
                                once: true
                            }}
                        >Send</motion.button>
                        <motion.button 
                            className='w-[94px] h-9 dash__tableBtn text-[#fff] text-md font-normal'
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
                                delay: 1.4
                            }}
                            viewport={{
                                once: true
                            }}
                        >Received</motion.button>
                        <motion.button 
                            className='w-[94px] h-9 dash__tableBtn text-[#fff] text-md font-normal'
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
                                delay: 1.6
                            }}
                            viewport={{
                                once: true
                            }}
                        >Swap</motion.button>
                    </div> */}
                </div>
            </div>

            <motion.div  
                className='table__container mt-4'
                initial={{
                    opacity: 0,
                    y: "10px"
                }}
                whileInView={{
                    opacity: 1,
                    y: "0px"
                }}
                transition={{
                    duration: 0.8,
                    ease: easeInOut,
                    delay: 0.8
                }}
                viewport={{
                    once: true
                }}
            >
                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Date</th>
                            <th>coin</th>
                            <th>Amount</th>
                            <th>Token ID</th>
                            <th>Sender ID</th>
                            <th>ID</th>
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
                            <td>Success</td>
                        </tr>
                    </tbody>
                </table>
            </motion.div>
        </motion.div>    
    </div>
  )
}

export default Receive