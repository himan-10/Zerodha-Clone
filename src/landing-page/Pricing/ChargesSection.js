import React from "react";

const ChargesSection = () => {
  return (
    <div className="container mt-5 mb-5 " style={{ border: '1px solid #f1f1f1' }}
    >
      <div className="row mb-5 mt-2">
        {/* Left Column */}
        <div className="col-md-8">
          <h5 className="text-primary mb-3 fs-1 mt-5 mb-5">Brokerage calculator</h5>
          <ul className="text-muted fs-5">
            <li>Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order.</li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>

        {/* Right Column */}
        <div className="col-md-4 d-flex align-items-start justify-content-md-end justify-content-center">
          <h5 className="text-primary fs-1  mt-5 mb-5">List of charges</h5>
        </div>
      </div>
    </div>
  );
};

export default ChargesSection;
