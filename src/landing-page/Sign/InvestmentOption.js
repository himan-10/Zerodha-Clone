import React from 'react'
import './Loginsec.css';

export const InvestmentOption = () => {
    return (
        <div className="container text-center my-5 py-5">
            
            {/* Heading */}
            <h2 className="fw-bold mb-5">
                Investment options with Zerodha demat account
            </h2>

            {/* Options Grid */}
            <div className="row justify-content-center g-5">
                
                {/* Stocks */}
                <div className="col-12 col-md-6 col-lg-3">
                    <img
                        src="media/image/stocks-acop.svg"
                        alt="Stocks"
                        className="img-fluid mb-3"
                        style={{ maxWidth: "100px" }}
                    />
                    <h5 className="fw-bold">Stocks</h5>
                    <p className="text-muted small">
                        Invest in all exchange-listed securities
                    </p>
                </div>

                {/* Mutual funds */}
                <div className="col-12 col-md-6 col-lg-3">
                    <img
                        src="media/image/mf-acop.svg"
                        alt="Mutual funds"
                        className="img-fluid mb-3"
                        style={{ maxWidth: "100px" }}
                    />
                    <h5 className="fw-bold">Mutual funds</h5>
                    <p className="text-muted small">
                        Invest in commission-free direct mutual funds
                    </p>
                </div>

                {/* IPO */}
                <div className="col-12 col-md-6 col-lg-3">
                    <img
                        src="media/image/ipo-acop.svg"
                        alt="IPO"
                        className="img-fluid mb-3"
                        style={{ maxWidth: "100px" }}
                    />
                    <h5 className="fw-bold">IPO</h5>
                    <p className="text-muted small">
                        Apply to the latest IPOs instantly via UPI
                    </p>
                </div>

                {/* Futures & Options */}
                <div className="col-12 col-md-6 col-lg-3">
                    <img
                        src="media/image/fo-acop.svg"
                        alt="Futures & options"
                        className="img-fluid mb-3"
                        style={{ maxWidth: "100px" }}
                    />
                    <h5 className="fw-bold">Futures & options</h5>
                    <p className="text-muted small">
                        Hedge and mitigate market risk through simplified F&O trading
                    </p>
                </div>
            </div>

            {/* Button */}
            <div className="mt-5">
                <button className="btn btn-primary px-4 py-2 fw-bold" style={{ borderRadius: "6px" }}>
                    Explore Investments
                </button>
            </div>
        </div>
    )
}

