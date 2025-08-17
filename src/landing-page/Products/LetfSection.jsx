import React from 'react';

const LetfSection = ({
  imageurl,
  productname,
  productDes,
  tryDemo,
  learnMore,
  googleplay,
  appstore
}) => {
  return (
    <div className="container">
      <div className="row  align-items-center p-md-5 mt-5">

         {/* Left Image */}
         <div className="col-7">
          <img src={imageurl} alt={productname} className="img-fluid" />
         </div>
     
         {/* Right Content */}
         <div className="col-5 mb-5">
          <h1 className="text-dark">{productname}</h1>
          <p className="text-muted">{productDes}</p>

          {/* CTA Buttons */}
          <div className="row mb-3">
            {tryDemo && (
              <div className="col-6">
                <a href={tryDemo}>
                  Try demo <i className="fa fa-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
            )}
            {learnMore && (
              <div className="col-6">
                <a href={learnMore}>
                  Learn more <i className="fa fa-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
            )}
          </div>

          {/* Mobile App Badges */}
          <div className="d-flex gap-3">
            {googleplay && (
              <a href={googleplay} target="_blank" rel="noopener noreferrer">
                <img src="media/image/googlePlayBadge.svg" alt="Google Play" />

              </a>
            )}
            {appstore && (
              <a href={appstore} target="_blank" rel="noopener noreferrer">
                <img src="media/image/appstoreBadge.svg" alt="App Store" />
              </a>
            )}
            </div>
          </div>
    
      </div>
    </div>
  );
};

export default LetfSection;


