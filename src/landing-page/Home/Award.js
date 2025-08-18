import React from 'react'

const Award = () => {
  return (
    <div className='container p-1'>
      <div className='row'>
        {/* you change according to your choice just like laptop ansd mobile */}
        <div className='col-6 p-5 '>
          <img src='media\image\largestBroker.svg' className='img-fluid' />
          {/* svg use because you any resolution use but image are not cruppt */}
        </div>
        <div className='col-6 p-5 mt-5'>
          <h1>Largest stock broker in India</h1>
          <p className='mb-5 fs-4'>2+ million Zerodha clients contribute to over 15% of all retail order
            volumes in India daily by trading and investing in:</p>

          <div className="row">
            <div className="col-6">
              <ul>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>
            <div class="col-md-6">
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Govt. securities</li>
              </ul>
            </div>
          </div>
          <img src='media\image\pressLogos.png' style={{width:'90%'}}/>
        </div>
      </div>
    </div>
  )
}

export default Award