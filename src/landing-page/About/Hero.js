import React from 'react'

const Hero = () => {
  return (

    <div className="container mb-5">
  <div className="row text-center" style={{ paddingTop: '150px', paddingBottom:'50px' }}>
    <div className="col-12">
      <h1 className="fs-3 fw-bold  mb-4 text-center">
        We pioneered the discount broking model in India.
        <br />
        Now, we are breaking ground with our technology.
      </h1>
    </div>
  </div>


 <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      ></div>

  <div className="row" style={{ marginBottom: '5%' }}>
    <div className="col-12"></div>
        <div className='row text-muted fs-5'>
          <div className='col-6'>
            <p className='mb-3'>
              We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.
            </p>
            <p className='mb-3'>
              Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.
            </p>
            <p className='mb-3'>
              Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.
            </p>
          </div>
          <div className='col-6'>
            <p className='mb-3'>
              In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.
            </p>
            <p className='mb-3'>
              <span><a href=''>Rainmatter</a></span>, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.
            </p>
            <p className='mb-3'>
              And yet, we are always up to something new every day. Catch up on the latest updates on our <span><a href=''>blog</a></span> or see what the media is <span><a href=''>saying about us</a></span> or learn more about our business and product  <span><a href=''>philosophies</a></span>.

            </p>
          </div>
        </div>
      </div>



    </div>
  )
}

export default Hero
