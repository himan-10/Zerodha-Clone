import React from 'react'

const Brokerage = () => {
  return (
    <div className='container justify-content-center '>
      <div className='row mb-p-5 '>
        <div className='col-4 text-center'>

          <img src='media\image\pricing0.svg' />
          <h2 className='pd-5 mb-4'>Free equity delivery</h2>
          <p className='fs-5 text-muted'>All equity delivery investments(NSE,BSE),are absolutely free -- rupess 0 brokerage.
          </p>
        </div>
        <div className='col-4 text-center'>

          <img src='media\image\pricingEquity.svg' />
          <h2 className='pd-5 mb-4'>Intraday  and F&O trades</h2>
          <p className='fs-5 text-muted'> Flat rupess 20 or 0.03% (whichever is lower)per executed order on Intraday trades across equity,Currency,and commodity trades.Flat rupess 20 on all option trades.</p>
        </div>
        <div className='col-4 text-center'>
          <img src='media\image\other-trades.svg' />
          <h2 className='pd-5 mb-4'>Free direct MF</h2>
          <p className='fs-5 text-muted'> All direct mutual fund investment are absolutely free-- ruppes 0 commission & DP charges.

          </p>
        </div>


      </div>


    </div>
  )
}

export default Brokerage
