import React from 'react'

// React icons
import { LuSearch } from "react-icons/lu";
import { IoIosArrowDown } from "react-icons/io";

// Framor motion
import { motion, easeInOut } from "framer-motion";

const Header = () => {
  return (
    <div className='flex items-center mb-7'>
        <motion.div 
            className='bg-[#fff] h-11 rounded-[18px] w-[300px] flex items-center px-4'
            initial={{
                opacity: 0,
                y: "-16px"
            }}
            whileInView={{
                opacity: 1,
                y: "0px"
            }}
            transition={{
                duration: 0.6,
                ease: easeInOut,
                delay: 0.4
            }}
            viewport={{once:true}}
        >
            <LuSearch className='text-[#6B7280] text-2xl' />
            <input type="text" className='w-full h-full border-none outline-none pl-2 text-lg font-semibold text-gray-600' />
        </motion.div>
        <motion.div 
            className='bg-[rgba(255,255,255,0.06)] h-11 w-[162px] rounded-3xl flex items-center px-3 gap-2 ml-auto'
            initial={{
                opacity: 0,
                y: "-16px"
            }}
            whileInView={{
                opacity: 1,
                y: "0px"
            }}
            transition={{
                duration: 0.6,
                ease: easeInOut,
                delay: 0.7
            }}
            viewport={{once:true}}
        >
            <div className='w-[36px] h-[36px] rounded-full bg-[rgba(99,32,233,0.24)] grid place-content-center text-[#fff]'>A</div>
            <span className='text-[#fff] text-sm block'>Abinesh</span>
            <div className='text-xl ml-auto text-gray-400'> <IoIosArrowDown /> </div>
        </motion.div>
    </div>
  )
}

export default Header