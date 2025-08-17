import React from 'react'

const Pricing = () => {
  return (
    <div className='container mb-5'>
      <div className='row'>
        <div className='col-6'>
        <h1  className='mb-3'>Unbeatable pricing</h1>
        <p className='text-muted fs-4'>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges</p>
        <a href='' className='fs-5'>See pricing  <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
        </div>
        <div className='col-2 pt-3'>
          <img src='media\image\pricing0.svg'/>
          <p className='text-muted fs-6'>Free account
opening</p>
        </div>
         <div className='col-2 p-3'>
          <img src='media\image\pricingEquity.svg'/>
          <p className='text-muted' fs-6>Free equity delivery
and direct mutual funds</p>
        </div>
         <div className='col-2 p-3'>
           <img src='media\image\other-trades.svg'  />
          <p className='text-muted fs-6'> Intraday and
F&O</p>
        </div>
      </div>

    </div>
  )
}

export default Pricing