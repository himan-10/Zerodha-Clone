import React from 'react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container-" >
        <div className="row p-2 m-3">
          {/* Left Side */}
          <div className="col-md-7">
            <div className='col-md-1'></div>

            <h2 className="text-white mb-5">Support Portal</h2>
            <h5 className="text-white mt-4">Search for an answer or browse help topics to create a ticket</h5>

            <div className="input-group mb-4">
              <input
                type="text"
                className="form-control"
                placeholder="Eg: how do I activate F&O, why is my order getting rejected ..."
              />
              <span className="input-group-text">
                <i className="fa fa-search"></i>
              </span>
            </div>

            <div className='row' >
              <div className='col-3'>
                <a href="" style={{ textDecoration: "underline", lineHeight: "2.5", color:'white' }}>Track accounts</a>
              </div>
              <div className='col-3'>
                <a href="" style={{ textDecoration: "underline", lineHeight: "2.5", color:'white' }}>Track Segments</a>
              </div>
              <div className='col-3'>
                <a href="" style={{ textDecoration: "underline", lineHeight: "2.5", color:'white' }}>intraday margin</a>
              </div>
              <div className='col-3'>
                <a href="" style={{ textDecoration: "underline", lineHeight: "2.5", color:'white' }}>Kite user manual</a>
              </div>
              <div className='col-3'>
                <a href="" style={{ textDecoration: "underline", lineHeight: "2.5", color:'white' }}>opening</a>
              </div>
              <div className='col-3'>
                <a href="" style={{ textDecoration: "underline", lineHeight: "2.5", color:'white' }}>activate</a>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-md-4">
            <div className="d-flex justify-content-center">
              <a href="#" className="text-white text-decoration-none mb-3" >Track tickets</a>
            </div>
            <div className="featured mt-4">
              <h6 className="text-white">Featured</h6>
              <ol className="text-white ps-3">
                <li>
                  <a href="#" className="text-white text-decoration-underline">
                    Exclusion of F&O contracts on 8 securities from August 29, 2025
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white text-decoration-underline">
                    Revision in expiry day of Index and Stock derivatives contracts
                  </a>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;



