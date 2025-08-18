import React from 'react'

const Education = () => {
  return (
    // <title>Education</title>
    <div className='container mt-5 mb-5'>
      <div className='row'>
        <div className='col-6  '>
          <img src='media\image\education.svg' className='img-fluid' />

        </div>

        <div className='col-6 mt-1 '>
          <h1  className='mb-5 '>Free and open market education</h1>
          <p className='text-muted mb-1 fs-4'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.
          </p>
          <a href='' className='fs-5'>Varsity  <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
          <p className='text-muted mt-2 fs-4'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
          <a href=''  className='fs-5'>TradingQ&A  <i class="fa fa-arrow-right" aria-hidden="true"></i></a>

        </div>
      </div>

    </div>
  )
}

export default Education