import React from 'react'

const Profile = () => {
  return (
    <div>
        <div className='bg-[#0F1827] rounded-[20px]'>
            <div className='py-6 px-20 flex items-center gap-10'>
                <img src="" alt="" className='profile__circle rounded-full' />
                <span className='text-white text-2xl font-semibold'>Mobina Mirbagheri</span>
            </div>
        </div>

        <div className='flex gap-4 mt-4'>
              <div className='w-1/4 rounded-[20px] bg-[#0F1827] p-10 px-10 flex flex-col gap-y-6'>
                <div className='login__btn grid place-content-center h-11'>
                  <span className='text-[#fff] text-sm font-semibold'>Personal Info</span>
                </div>
                <div className='grid place-content-center h-11'>
                  <span className='text-[#fff] text-sm font-semibold'>Address</span>
                </div>
                <div className='grid place-content-center h-11'>
                  <span className='text-[#fff] text-sm font-semibold'>ID/KYC</span>
                </div>
                <div className='grid place-content-center h-11'>
                  <span className='text-[#fff] text-sm font-semibold'>Security</span>
                </div>
              </div>
              
              <div className='w-3/4 rounded-[20px] bg-[#0F1827] p-8'>
                <div className='flex items-center justify-between gap-10 mb-10'>
                  <span className='text-[#fff] text-2xl font-bold'>Profile</span>
                  <span className='text-[#fff] text-base font-bold'>last update August 1</span>
                </div>
                <span className='text-white text-base font-bold'>Personal</span>

                <form className='mt-6'>
                  <div className='grid grid-cols-2 gap-x-3 gap-y-6'>
                    <div>
                      <span className='text-white font-medium text-sm block mb-1'>First Name</span>
                      <input type="text" placeholder='' className='buy__div placeholder:text-white w-full px-4 h-11 text-white text-base font-normal' />
                    </div>
                    <div>
                      <span className='text-white font-medium text-sm block mb-1'>Surname</span>
                      <input type="text" placeholder='' className='buy__div w-full px-4 h-11 placeholder:text-white text-white text-base font-normal' />
                    </div>
                    <div>
                      <span className='text-white font-medium text-sm block mb-1'>Date of birth</span>
                      <input type="text" className='buy__div w-full px-4 h-11 text-white text-base font-normal' />
                    </div>
                  </div>
                  <span className='text-white text-base font-bold block mt-10 mb-6'>Contact</span>
                  <div className='grid grid-cols-2 gap-x-3 gap-y-6'>
                    <div>
                      <span className='text-white font-medium text-sm block'>Email</span>
                      <input type="text" className='buy__div w-full px-4 h-11 text-white text-base font-normal' />
                    </div>
                    <div>
                      <span className='text-white font-medium text-sm block'>Phone Number</span>
                      <input type="text" className='buy__div w-full px-4 h-11 text-white text-base font-normal' />
                    </div>
                    <div>
                      <span className='text-white font-medium text-sm block'>Country</span>
                      <input type="text" className='buy__div w-full px-4 h-11 text-white text-base font-normal' />
                    </div>
                    <div>
                      <span className='text-white font-medium text-sm block'>City</span>
                      <input type="text" className='buy__div w-full px-4 h-11 text-white text-base font-normal' />
                    </div>
                  </div>
                  <button className='login__btn h-12 cursor-pointer mt-10 w-[70%]'>Edit</button>
                </form>
              </div>
        </div>
    </div>
  )
}

export default Profile