import React from 'react'

const Universe = () => {
    return (
        <div className='container mb-5'>


            {/* <h1 className='dark-text text-center mb-4'>The Zerodha Universe</h1>
            <p className='fs-5 text-muted text-center mb-5'>Extend your trading and investment experience even further with our partner platforms</p> */}

            <div className="row text-center mt-5 p-md-1">
                <h1 className="mt-5 mb-3 ">The Zerodha Universe</h1>
                <p className="text-muted fs-4 mb-1 p-2">
                    Extend your trading and investment experience even further with our partner platforms
                </p>
            </div>
            {/* first row */}
            <div className='row mt-5'>
                <div className=' col-12 col-md-4 mb-4 mt-3'>
                    <img src='media\image\zerodhaFundhouse.png' alt="Profile" style={{ height: '40px', width: 'auto' }} className="mx-auto d-block" />
                    <p className='text-center mt-3 text-muted'>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals </p>
                </div>
                <div className=' col-12 col-md-4 mb-4 mt-3'>
                    <img src="media\image\sensibullLogo.svg" alt="Profile" style={{ height: '40px', width: 'auto' }} className="mx-auto d-block" />
                    <p className=' text-center   mt-3  text-muted'>Options trading platform that lets you create strategies,analyze positions and examine data points like open interest ,Fll/Dll,and more.</p>
                </div>
                <div className='col-12 col-md-4  mb-4 mt-3'>
                    <img src='media\image\tijori.svg' alt="Profile" style={{ height: '40px', width: 'auto' }} className="mx-auto d-block" />
                    <p className=' text-center  mt-3  text-muted'> investment reasearch platform that offers detailed insights on stocks, sectors,supply chains and more.</p>
                </div>

            </div>
            {/* second page */}

            <div className='row'>
                <div className=' col-12 col-md-4 mb-4 mt-5' >
                    <img src="media\image\streakLogo.png" alt="Profile" style={{ height: '40px', width: 'auto' }} className="mx-auto d-block" />
                    <p className=' text-center   mt-3  text-muted'>Systematic trading platform that allows you to create and backtest strategies without coding.</p>
                </div>
                <div className=' col-12 col-md-4 mb-4 mt-5 '>
                    <img src='media\image\smallcaseLogo.png' alt="Profile" style={{ height: '40px', width: 'auto' }} className="mx-auto d-block" />
                    <p className=' text-center  mt-3  text-muted'>Thematic investing platform that helps you invest in diversified baskets of stocks on EFTs.</p>
                </div>
                <div className='col-12 col-md-4 mb-4 mt-5 '>
                    <img src='media/image/dittoLogo.png' alt="Profile" style={{ height: '40px', width: 'auto' }} className="mx-auto d-block" />
                    <p className=' text-center  mb-3 mt-3  text-muted'> Personalized advice on life and health insurance.No spam and no mis-selling.</p>
                </div>

            </div>

            <div className='row text-center mt-5 mb-5 justify-content-center'>
                <button className='p-3 btn btn-primary fs-5 mt-4 ' style={{ width: "20%", margin: "0 auto", fontWeight: "bold" }}> Sign up for free</button>
            </div>
        </div>


    )
}

export default Universe
// mx-auto: adds margin-left: auto and margin-right: auto (centers horizontally)

// d-block: makes the image block-level, which is needed for margins to apply