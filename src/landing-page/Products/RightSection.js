import React from 'react';

const RightSection = ({ productname, productDes, learnMore, imageurl }) => {
  return (
    <div className="container mb-5">
      <div className="row align-items-center p-md-5 mt-5">
        <div className="col-5 mb-5">

          <h1 className="text-dark">{productname}</h1>
          <p className="text-muted">{productDes}</p>
          <p>
            <a href={learnMore}>
              Learn more <i className="fa fa-arrow-right" aria-hidden="true"></i>
            </a>
          </p>
        </div>
        <div className="col-7">
          <img src={imageurl} alt={productname} className="img-fluid" />
        </div>
      </div>
    </div>
  );
};

export default RightSection;
