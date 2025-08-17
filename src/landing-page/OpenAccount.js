import React from 'react'

const OpenAccount = () => {
  return (
    <div>
       <div className='container p-5 mb-5 mt-5' > 
    <div className='row text-center'>
      <img src='media/image/homeHero.png'alt='hero section' className='mb-5'/>
    {/* means the margin is m mb means margin bottom */}
        <h1 className=' mt-3 mb-4' >Open a Zerodha account</h1>
      <p className='fs-3'>
       Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.


      </p>
     
      <button   className='p-3 btn btn-primary fs-5 mt-4 ' style={{width:"20%",margin:"0 auto",fontWeight:"bold"}}> Sign up for free</button>
     
    </div>
      
    </div>
    </div>
  )
}

export default OpenAccount
