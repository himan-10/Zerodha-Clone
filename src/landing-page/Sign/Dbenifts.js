import React from 'react'

export const Dbenifts = () => {
    return (
        <div className='mt-5 mb-5 '>
            <div className="container text-center my-5  ">
                {/* first row */}
                <div className="row justify-content-center mt-5 p-3 ">

                    {/* Image Column */}
                    <div className='col-12 col-md-6 col-lg-6  py-5  mt-5 justify-content-center  '>
                        <img
                            src='media/image/acop-benefits.svg'
                            className='img-fluid step-img align-item-center'
                            alt="steps"
                        />
                    </div>

                    {/* column of list */}
                    <div className='col-12 col-md-6 col-lg-3'>
                        <section>
                            <h4 className="fw-bold mb-3 mt-3 text-muted">Unbeatable pricing</h4>
                            <p className="mb-4 text-muted fs-6 p-2  ">
                                Zero charges for equity & mutual fund investments. Flat ₹20 fees for intraday and F&O trades.
                            </p>

                            <h4 className="fw-bold mb-3 mt-3 text-muted"> Best investing experience</h4>
                            <p className="mb-4 text-muted fs-6 p-2">
                                Simple and intuitive trading platform with an easy-to-understand user interface.
                            </p>

                            <h4 className="fw-bold mb-3 mt-3 text-muted">No spam or gimmicks</h4>
                            <p className="mb-4 text-muted fs-6 p-2 ">
                                Committed to transparency — no gimmicks, spam, "gamification", or intrusive push notifications.
                            </p>

                            <h4 className="fw-bold mb-3 mt-3 text-muted">The Zerodha universe</h4>
                            <p className="mb-4 text-muted fs-6 p-2">
                                More than just an app — gain free access to the entire ecosystem of our partner products.
                            </p>
                        </section>

                    </div>
                </div>
            </div>
        </div>









    )
}
