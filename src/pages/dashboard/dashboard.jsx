import React, { useEffect, useRef, useState } from 'react'
import "../../styleSheet/dashboard.css"

// React icons
import { FaRupeeSign } from "react-icons/fa";
import { LuCopy } from "react-icons/lu";
import { FaDollarSign } from "react-icons/fa6";

// Framor motion
import { motion, easeInOut } from "framer-motion";

// Tilt library
import Tilt from 'react-parallax-tilt';
import { useDispatch, useSelector } from 'react-redux';

// pusher-js
import Pusher from "pusher-js";
import { assetBalance, setWalletData } from '../../features/DashboardSlice';

// images
import btn from "../../assets/btc.svg"
import WalletChart from './walletChart';

// Skeleton library
import 'react-loading-skeleton/dist/skeleton.css'
import Skeleton from 'react-loading-skeleton'

import { useGetDataMutation } from '../../service/chartApi';
import { decrypt, encrypt } from '../../utilities/crypto';
import { useGetListMutation } from '../../service/dashboardApi';

const Dashboard = () => {

    const dispatch = useDispatch()

    const [getData] = useGetListMutation()

    const { wallet_id, cus_id } = useSelector((state) => state?.loginData?.login)
    const walletValues = useSelector((state) => state?.dashboard?.wallet?.data)

    const [vaultValue, setVaultValue] = useState(null)

    const getAssetBal = async() => {
        const data = {
            "dbName": "cry_admin",
            "tableName": "cry_user_balances",
            "groupBy": "",
            "selectFields": "",
            "filters": {
                "user_id": cus_id,
            },
            "perPage": 10,
            "page": 1,     
            "orderBy": "updated_at",
            "orderDirection": "desc"       
        }
        console.log(data);

        const payload = {
            data: encrypt(JSON.stringify(data))
        }

        try{
            const res = await getData(payload).unwrap()
            let decryptData = decrypt(res?.data)
            console.log(decryptData);
            const resultData = JSON.parse(decryptData)
            console.log(resultData);
            if(resultData?.statuscode === 200){
                dispatch(assetBalance(resultData?.data))
            }
            
        }catch(err){
            console.log(err);
            
        }finally{}
        
    }

    useEffect(() => {
        getAssetBal()
    }, [])

    useEffect(() => {
        const pusher = new Pusher("local", {
            wsHost: "haodanet.com",
            wsPort: 443,         
            forceTLS: true,
            disableStats: true,
            enabledTransports: ["ws","wss"],
            cluster: "mt1",   
        });
    
        const vaultId = wallet_id
        const channel = pusher.subscribe(`vault-value.${vaultId}`)
    
        channel.bind("VaultValueUpdated", (event) => {
            dispatch(setWalletData(event))
            console.log("🔥 Update received:", event)
            setVaultValue(`Vault ${event.vaultId} Total Value: $${event.data.total_value_usd}`)
        })
    
        return () => {
            channel.unbind_all()
            channel.unsubscribe()
            pusher.disconnect()
        }
    }, [])

  return (
    <div>
        {/* <motion.div 
            className='w-full'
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
                scale={1}
                transitionSpeed={250}
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                className='rounded-[20px] overflow-hidden'
            >
                <div className='bg-[#0F1827] rounded-[20px] p-5 cursor-pointer'>
                    <div className=''>
                        <div className='flex items-center'>
                            <span className='text-[#fff] text-[32px] font-semibold block'>$ {  walletValues?.total_value_usd || 0.00 } </span>
                        </div>
                    </div>
                </div>
            </Tilt>
        </motion.div> */}

        <motion.div 
            className='bg-[#0F1827] rounded-[20px] py-5 px-10 flex gap-20'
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
            <div className='w-1/2'>
                <span className='text-[#fff] text-[32px] font-semibold block'> $ {  walletValues?.total_value_usd || 1000 } </span>
                <span className='block mt-2 mb-5 text-[#999] text-sm font-medium'>Market Price</span>
                
{walletValues?.assets?.length > 0 ? (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
    {walletValues.assets.map((item, index) => (
      <div key={index} className="flex items-center gap-3 p-3">
        {item?.asset === "BTC" ? (
          <>
            <img src={btn} alt="btn__img" className="w-10 h-10" />
            <div>
              <span className="text-white font-normal block text-sm">BTC</span>
              <span className="text-[#9CA3AF] block font-medium text-xs">$ { item?.price_usd } </span>
            </div>
          </>
        ) : item?.asset === "ETH" ? (
          <>
            <div className="w-10 h-10 bg-[#5F6598] rounded-full grid place-content-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 14 14" fill="none" > <path d="M3.25011 7.11098L6.99845 1V1.00291L6.99932 1L10.7471 7.11014L10.749 7.11103L7.00069 9.28808V9.28741L6.99932 9.28821L6.99845 9.28735V9.28808L3.25011 7.11098Z" fill="white" /> <path d="M6.99845 12.9974V13L3.25 7.80992L6.99845 9.98585V9.98692L6.99935 9.98585L10.75 7.80992L6.99935 13L6.99845 12.9974Z" fill="white" /> </svg>
            </div>
            <div>
              <span className="text-white font-normal block text-sm">ETH</span>
              <span className="text-[#9CA3AF] block font-medium text-xs">$ { item?.price_usd } </span>
            </div>
          </>
        ) : (
          <>
            <div className="w-10 h-10 bg-[#3A3A3A] rounded-full grid place-content-center">
              <span className="text-white text-xs font-medium">{item?.asset?.[0]}</span>
            </div>
            <div>
              <span className="text-white font-normal block text-sm">{item?.asset}</span>
              <span className="text-[#9CA3AF] block font-medium text-xs">$400</span>
            </div>
          </>
        )}
      </div>
    ))}
  </div>
) : (
  // 👇 Skeleton Loader
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
    {Array(2)
      .fill(0)
      .map((_, index) => (
        <div key={index} className="flex items-center gap-3 p-3 rounded-lg">
          <Skeleton circle width={40} height={40} />
          <div className="flex-1">
            <Skeleton width={60} height={12} style={{ marginBottom: 4 }} />
            <Skeleton width={80} height={10} />
          </div>
        </div>
      ))}
  </div>
)}


            
                    </div>
            <motion.div 
                className='w-1/2'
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
                    delay: 0.4,
                }}
                viewport={{once:true}}
            >
                <WalletChart />
            </motion.div>
        </motion.div>

        <div className='grid grid-cols-3 gap-2 mt-6'>
            {walletValues?.assets.map(( item, index ) => ( <motion.div 
                className='bg-[#0F1827] rounded-[20px] p-4 flex items-center gap-3'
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
                    delay: 0.4
                }}
                viewport={{
                    once: true
                }}
                key={ index }
            >
               
                <div>
                    { item?.asset === "BTC" ? 
                            <img src={ btn } alt="btn__img" className='w-10 h-10' /> : 
                        item?.asset === "ETH" ? 
                            <div className='w-10 h-10 rounded-full bg-[#454A75] grid place-content-center text-[#fff] text-xl'> 
                                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
                                  <path d="M5.50022 13.222L12.9969 1V1.00581L12.9986 1L20.4941 13.2203L20.4981 13.2221L13.0014 17.5762V17.5748L12.9986 17.5764L12.9969 17.5747V17.5762L5.50022 13.222Z" fill="white"/>
                                  <path d="M12.9969 24.9949V25L5.5 14.6198L12.9969 18.9717V18.9738L12.9987 18.9717L20.5 14.6198L12.9987 25L12.9969 24.9949Z" fill="white"/>
                                </svg>                
                            </div> 
                        : item?.asset === "USDT" ? 
                            <div className='w-10 h-10 rounded-full bg-[#68C3C5] grid place-content-center text-[#fff] text-xl'> 
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                  <path fill-rule="evenodd" clip-rule="evenodd" d="M14.1364 12.6481C14.0171 12.657 13.4006 12.6938 12.0254 12.6938C10.9316 12.6938 10.155 12.661 9.8825 12.6481C5.65545 12.4621 2.50033 11.7263 2.50033 10.8453C2.50033 9.96429 5.65545 9.22946 9.8825 9.04053V11.9152C10.1589 11.9351 10.9504 11.9819 12.0442 11.9819C13.3568 11.9819 14.0141 11.9272 14.1324 11.9162V9.04252C18.3505 9.23045 21.4987 9.96628 21.4987 10.8453C21.4987 11.7243 18.3515 12.4602 14.1324 12.6471L14.1364 12.6481ZM14.1364 8.7452V6.17278H20.023V2.25H3.99586V6.17278H9.8815V8.74421C5.09761 8.96396 1.5 9.91159 1.5 11.0472C1.5 12.1827 5.09761 13.1294 9.8815 13.3501V21.5934H14.1354V13.3471C18.9084 13.1274 22.5 12.1807 22.5 11.0462C22.5 9.91159 18.9113 8.96496 14.1354 8.74421L14.1364 8.7452Z" fill="white"/>
                                </svg>                
                            </div> 
                        : item?.asset === "wstETH" ? 
                            <div className='w-10 h-10 rounded-full bg-[#72CCFF] grid place-content-center text-[#fff] text-xl'> 
                                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="40" viewBox="0 0 36 40" fill="none">
                                    <g opacity="0.7" filter="url(#filter0_f_129_379)">
                                        <path opacity="0.6" d="M24.8229 18.9766L25.0176 19.2632C27.2127 22.4959 26.7224 26.7295 23.8389 29.4419C22.1425 31.0375 19.9192 31.8354 17.6958 31.8357C17.6958 31.8357 17.6958 31.8357 24.8229 18.9766Z" fill="white"/>
                                        <path opacity="0.2" d="M17.6948 22.8848L24.8219 18.9766C17.6949 31.8357 17.6948 31.8357 17.6948 31.8357C17.6948 29.0351 17.6948 25.8259 17.6948 22.8848Z" fill="white"/>
                                        <path d="M10.5611 18.9766L10.3664 19.2632C8.1713 22.4959 8.66155 26.7295 11.5451 29.4419C13.2415 31.0375 15.4648 31.8354 17.6882 31.8357C17.6882 31.8357 17.6882 31.8357 10.5611 18.9766Z" fill="white"/>
                                        <path opacity="0.6" d="M17.6862 22.8848L10.5591 18.9766C17.6862 31.8357 17.6862 31.8357 17.6862 31.8357C17.6862 29.0351 17.6862 25.8259 17.6862 22.8848Z" fill="white"/>
                                        <path opacity="0.2" d="M17.6978 14.1543V20.8949L23.837 17.5268L17.6978 14.1543Z" fill="white"/>
                                        <path opacity="0.6" d="M17.6959 14.1543L11.5522 17.5267L17.6959 20.8949V14.1543Z" fill="white"/>
                                        <path d="M17.6959 8.48633L11.5522 17.5297L17.6959 14.1478V8.48633Z" fill="white"/>
                                        <path opacity="0.6" d="M17.6978 14.1464L23.8417 17.5283L17.6978 8.48047V14.1464Z" fill="white"/>
                                    </g>
                                    <path opacity="0.6" d="M25.3836 18.7852L25.5851 19.0797C27.858 22.4015 27.3504 26.7519 24.3647 29.539C22.6082 31.1787 20.3061 31.9987 18.0039 31.9989C18.0039 31.9989 18.0039 31.9989 25.3836 18.7852Z" fill="white"/>
                                    <path opacity="0.2" d="M18.0029 22.8011L25.3826 18.7852C18.0029 31.9989 18.0029 31.9989 18.0029 31.9989C18.0029 29.121 18.0029 25.8234 18.0029 22.8011Z" fill="white"/>
                                    <path d="M10.6164 18.7852L10.4148 19.0797C8.14194 22.4015 8.64954 26.7519 11.6353 29.539C13.3918 31.1787 15.6939 31.9987 17.9961 31.9989C17.9961 31.9989 17.9961 31.9989 10.6164 18.7852Z" fill="white"/>
                                    <path opacity="0.6" d="M17.994 22.8011L10.6143 18.7852C17.994 31.9989 17.994 31.9989 17.994 31.9989C17.994 29.121 17.994 25.8234 17.994 22.8011Z" fill="white"/>
                                    <path opacity="0.2" d="M18.0059 13.8301V20.7565L24.3627 17.2955L18.0059 13.8301Z" fill="white"/>
                                    <path opacity="0.6" d="M18.0039 13.8301L11.6426 17.2955L18.0039 20.7565V13.8301Z" fill="white"/>
                                    <path d="M18.0039 8.00586L11.6426 17.2986L18.0039 13.8235V8.00586Z" fill="white"/>
                                    <path opacity="0.6" d="M18.0059 13.8222L24.3675 17.2974L18.0059 8V13.8222Z" fill="white"/>
                                    <defs>
                                        <filter id="filter0_f_129_379" x="-1.71661e-05" y="-0.519548" width="35.3838" height="41.3555" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                            <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
                                            <feGaussianBlur stdDeviation="4.50001" result="effect1_foregroundBlur_129_379"/>
                                        </filter>
                                    </defs>
                                </svg>                
                            </div> 
                        : item?.asset === "USDC" ?  
                            <div className='w-10 h-10 rounded-full bg-[#3E73C4] grid place-content-center'> 
                                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
                                    <path d="M3.54653 9.48684C1.58819 14.6864 4.28925 20.5611 9.55622 22.4517C9.75879 22.5868 9.96137 22.8568 9.96137 23.0594V24.0049C9.96137 24.1399 9.96137 24.2074 9.89379 24.2749C9.82637 24.545 9.55622 24.68 9.28606 24.545C5.50471 23.3296 2.60107 20.4259 1.38562 16.6446C-0.640139 10.2297 2.87122 3.40958 9.28606 1.38382C9.35364 1.31641 9.48864 1.31641 9.55622 1.31641C9.82637 1.38382 9.96137 1.5864 9.96137 1.85655V2.80185C9.96137 3.13959 9.82637 3.34216 9.55622 3.47716C6.78774 4.49003 4.55941 6.65079 3.54653 9.48684Z" fill="white"/>
                                    <path d="M16.1062 1.65398C16.1736 1.38382 16.4438 1.24883 16.7139 1.38382C20.4277 2.59928 23.3989 5.50291 24.6144 9.35185C26.6401 15.7667 23.1288 22.5868 16.7139 24.6126C16.6464 24.68 16.5114 24.68 16.4438 24.68C16.1736 24.6126 16.0386 24.41 16.0386 24.1399V23.1946C16.0386 22.8568 16.1736 22.6542 16.4438 22.5193C19.2123 21.5064 21.4406 19.3456 22.4535 16.5096C24.4118 11.31 21.7107 5.43533 16.4438 3.54474C16.2412 3.40958 16.0386 3.13959 16.0386 2.86943V1.92413C16.0386 1.78897 16.0386 1.72156 16.1062 1.65398Z" fill="white"/>
                                    <path d="M13.2009 11.8499C16.0369 12.1875 17.4549 12.9978 17.4549 15.3611C17.4549 17.1843 16.1045 18.6023 14.0788 18.9401V20.5607C14.0112 20.8982 13.8086 21.1008 13.5385 21.1008H12.5256C12.188 21.0332 11.9855 20.8307 11.9855 20.5607V18.9401C9.75716 18.6023 8.67672 17.3869 8.40673 15.6988V15.6313C8.40673 15.3611 8.60931 15.1585 8.8793 15.1585H10.0273C10.2299 15.1585 10.4325 15.2937 10.4999 15.5637C10.7025 16.5766 11.3102 17.3194 13.0659 17.3194C14.3488 17.3194 15.2942 16.5767 15.2942 15.4963C15.2942 14.4158 14.6865 14.0106 12.7958 13.6731C9.95974 13.3353 8.60931 12.4576 8.60931 10.2293C8.60931 8.54108 9.89216 7.19063 11.9179 6.92047V5.36744C11.9855 5.02971 12.188 4.82713 12.4582 4.82713H13.4711C13.8086 4.89471 14.0112 5.09729 14.0112 5.36744V6.98805C15.5642 7.12305 16.7796 8.27093 17.0498 9.75654V9.82412C17.0498 10.0941 16.8472 10.2967 16.5771 10.2967H15.4968C15.2942 10.2967 15.0916 10.1617 15.0241 9.95912C14.6865 8.94624 14.0112 8.54108 12.7958 8.54108C11.4453 8.54108 10.77 9.14865 10.77 10.0941C10.77 11.0396 11.1752 11.5797 13.2009 11.8499Z" fill="white"/>
                                </svg>
                            </div> 
                        :  null }
                </div>
                <div>
                    <span className='block text-md text-[#fff] font-semibold'>{ item?.balance } { item?.asset } </span>
                    <span className='block text-sm text-[#9CA3AF]'>$ { item?.value_usd ? item.value_usd.toFixed(2) : "0.00" } </span>
                </div>
            </motion.div> )) }
        </div>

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
                delay: 1,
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
                    duration: 0.6,
                    ease: easeInOut,
                    delay: 1.6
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
            </motion.div>
        </motion.div>

    </div>
  )
}

export default Dashboard