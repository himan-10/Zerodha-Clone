import React from 'react'

const Founder = () => {
  return (
    <div>
       <div className='container' style={{marginBottom:'10%'}}>
      <div className='row text-center text-muted mb-5 mt-5' >
        <h1 className=''>People</h1>
      </div>
    </div>
    <div className='container fs-5 text-muted' style={{marginBottom:'10%'}}>
        <div className='row'>
            <div className='col-6 '>
             <img src='media\image\nithinKamath.jpg' className="rounded-circle d-block mx-auto" width="320px" height="320px" alt="Profile" />
              <h4 className=' text-center text-muted mt-3'>Nithin Kamath</h4>
              <p className='text-muted text-center'> Founder, CEO</p>
            </div>
            <div className='col-6'>
                <p className='mb-3'>
                    Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.
                </p>
        <p className='mb-3'>
            He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
        </p>
        <p className='mb-3'>
            Playing basketball is his zen.
        </p>
        <p className='mb-5'>
            Connect on <a href='#' style={{ textDecoration: "none" }}>Homepage</a> /<a href='' style={{ textDecoration: "none" }}>TradingQnA </a> / <a href='' style={{ textDecoration: "none" }}> Twitter</a>
        </p>
            </div>

        </div>
    </div>
    </div>
  )
}

export default Founder
