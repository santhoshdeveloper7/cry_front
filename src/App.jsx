import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'

import './App.css'
import "./styleSheet/style.css"
import "./index.css"
import "./styleSheet/loader.css"

import Sidebar from './component/sidebar/sidebar'
import Dashboard from './pages/dashboard/dashboard'
import Send from './pages/send/send'
import Receive from './pages/receive/receive'
import Login from './component/auth/login'
import EmailVerify from './component/auth/emailVerify'
import MobileOtp from './component/auth/mobileOtp'
import Mobile from './component/auth/mobile'
import BusinessType from './component/auth/businessType'
import PersonalDetail from './component/auth/personalDetail'
import UserAddress from './component/auth/userAddress'
import IdentityProof from './component/auth/identityProof'
import UploadDocument from './component/auth/uploadDocument'
import Header from './component/header/header'
import Nav from './component/nav/nav'
import TradingViewCandlestickChart from './pages/chart/candilstick'
import { useState } from 'react'
import Chart from './pages/chart/candilstick'
import Register from './component/auth/register'
import CreatePass from './component/auth/createPass'
import Buy from './pages/buy/buy'
import Profile from './pages/profile/profile'
import SelfiVerify from './component/auth/selfiVerify'
import ProofAddress from './component/auth/proofAddress'
import RiskProfile from './component/auth/riskProfile'
import ReviewDetail from './component/auth/reviewDetail'
import WalletType from './component/auth/walletType'
import IndexKyc from './component/kyc'
import BankDetail from './component/kyc/bankDetail'
import BusinessDoc from './component/kyc/businessDoc'
import ShareHolder from './component/kyc/shareHolder'
import Authorized from './component/kyc/authorized'
import BusinessAddress from './component/kyc/businessAddress'
import WalletList from './component/auth/walletList'

const Layout = () => {

  const [activeHeader, setActiveHeader] = useState("")

  return(
    <div className='bg__img flex item-center justify-center'>
      <div className='p-6 w-full max-w-[1920px] mx-auto'>
        { activeHeader === "buy" &&  ( <Nav activeHeader= { activeHeader } setActiveHeader={setActiveHeader } /> ) }
        { activeHeader === "" && ( <Sidebar activeHeader= { activeHeader } setActiveHeader={setActiveHeader } /> )}
        <div className={ activeHeader === "" ? "ml-[240px] pl-6 w-[calc(100%-240px)]" : "ml-[0px] pl-0 w-full" }>
          { activeHeader === "" &&  ( <Header /> )}
          <Outlet />
        </div>
      </div>
    </div>
  )
}

function App() {

  return (
    <> 
      <div>
        <BrowserRouter>
           <Routes>
            <Route path='/sign-in' element={ <Login />} />
            <Route path='/sign-up' element={ <Register />} />
            <Route path='/email-verification' element={ <EmailVerify />} />
            <Route path='/create-pass' element={ <CreatePass />} />
            <Route path='/mobile' element={ <Mobile />} />
            <Route path='/mobile/otp' element={ <MobileOtp />} />
            <Route path='/business-type' element={ <BusinessType />} />
            <Route path='/customer-detail' element={ <PersonalDetail />} />
            <Route path='/user-address' element={ <UserAddress /> } />
            <Route path='/identity-proof' element={ <IdentityProof /> } />
            <Route path='/upload-documents' element={ <UploadDocument /> } />
            <Route path='/upload-selfie' element={ <SelfiVerify /> } />
            <Route path='/upload-proof-address' element={ <ProofAddress /> } />
            <Route path='/enter-details' element={ <RiskProfile /> } />
            <Route path='/review-details' element={ <ReviewDetail /> } />
            <Route path='/wallet-type' element={ <WalletType /> } />

            <Route path='/kyc' element={ <IndexKyc /> } />
            <Route path='/bank-detail' element={ <BankDetail /> } />
            <Route path='/business-documents' element={ <BusinessDoc /> } />
            <Route path='/share-holder' element={ <ShareHolder /> } />
            <Route path='/authorized-documents' element={ <Authorized /> } />
            <Route path='/business-address' element={ <BusinessAddress /> } />
            <Route path='/wallet-list' element={ <WalletList /> } />

            <Route element={ <Layout /> }>
              <Route path='/' element={ <Dashboard />} />
              <Route path='/send' element={ <Send />} />
              <Route path='/receive' element={ <Receive />} />
              <Route path='/buy' element={ <Buy /> } />
              <Route path='/candil-chart' element={ <TradingViewCandlestickChart /> } />
              <Route path='/chart' element={ <Chart /> } />
              <Route path='/profile' element={ <Profile /> } />
            </Route> 
           </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
