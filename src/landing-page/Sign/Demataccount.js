import React from 'react'
import './Loginsec.css'
const Demataccount = () => {
    return (
    <div className='back-col'>
         <div className='container  my-5 mt-5 mb-5 p-5'>
            <h2 className='mb-5 p-5 text-center'>Steps to open a demat account with Zerodha</h2>
            <div className='row justify-content-center align-items-center'>

                {/* Image Column */}
                <div className='col-12 col-md-6 col-lg-6 '>
                    <img
                        src='media/image/steps-acop.svg'
                        className='img-fluid step-img'
                        alt="steps"
                    />
                </div>

                {/* Steps Column */}
                <div className='col-12 col-md-6 col-lg-4 text-start'>
                    <ol className='step-list'>
                        <li className='text-muted fs-6'>Enter the requested details</li>
                        <hr></hr>
                        <li className='text-muted fs-6'>Complete e-sign & verification</li>
                        <hr></hr>
                        <li className='text-muted fs-6'>Start investing!</li>
                    </ol>
                </div>

            </div>
        </div>
        </div>
    )
}

export default Demataccount
