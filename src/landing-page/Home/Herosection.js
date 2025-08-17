import React from 'react'

const Herosection = () => {
  return (
    // bootstrap me p ka matlab hota hai ki padding
    <div className='container p-5 mb-5 mt-5' > 
    <div className='row text-center'>
      <img src='media/image/homeHero.png'alt='hero section' className='mb-5'/>
    {/* means the margin is m mb means margin bottom */}
        <h1 class="herosectionheading">Invest in everything</h1>
      <p className='fs-3'>
        Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
      </p>
     
      <button   className='p-3 btn btn-primary fs-5 mt-4 ' style={{width:"20%",margin:"0 auto",fontWeight:"bold"}}> Sign up for free</button>
     
    </div>
      
    </div>
  )
}

export default Herosection