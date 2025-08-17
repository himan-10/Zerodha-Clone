import React from 'react';

const HeroSection = () => {
  return (
    <div className="container mb-5">
      <div className="row text-center mt-5 p-md-5">
        <h1 className="mt-5 mb-3 text-muted">Zerodha Products</h1>
        <p className="text-muted fs-4 mb-5 p-2">
          Sleek, modern, and intuitive trading platforms.
        </p>
        <p className="text-muted fs-5">
          Check out our <a href="#">investment offerings</a>{' '}
          <i className="fa fa-arrow-right" aria-hidden="true"></i>
        </p>
      </div>
    </div>
  );
};

export default HeroSection;
