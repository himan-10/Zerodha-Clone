import React from 'react'
import './Loginsec.css';
const AccountType = () => {
    return (
        <div className='mb-5 mt-5 p-5'>
        <div className="container text-center my-5 p-5  ">

            <h2 className='mb-5 p-4 text-center '>Explore different account types</h2>
            {/* first row */}
            <div className="row justify-content-center mt-5 gap-5">
                <div className=' account-box col-12 col-md-4 col-lg-3 mb-5 ' >
                    <div class="icon-wrapper me-3">
                        <span class="icon">👤</span>
                    </div>
                    <h2 className="fw-bold mb-3 mt-3">Individual Account</h2>
                    <p className="mb-4 text-muted ">
                        Invest in equity,mutual,funds and derivatives
                    </p>
                </div>
                <div className=' account-box col-12 col-md-4 col-lg-3 mb-5 ' >
                    <div class="icon-wrapper me-3">
                        <span class="icon">👤</span>
                    </div>
                    <h2 className="fw-bold mb-3 mt-3"> HUF Account</h2>
                    <p className="mb-4 text-muted ">
                        Make tax-effecient investments for Your Family
                    </p>
                </div>
                <div className=' account-box col-12 col-md-4 col-lg-3 mb-5 ' >
                    <div class="icon-wrapper me-3">
                        <span class="icon">👤</span>
                    </div>
                    <h2 className="fw-bold mb-3 mt-3">NRI Account</h2>
                    <p className="mb-4 text-muted ">
                        Invest in equity,mutual funds,debentures,and more
                    </p>
                </div>

            </div>
            {/* second row */}
            <div className='row justify-content-center gap-5'>
                <div className=' account-box col-12 col-md-4 col-lg-3 mb-5 ' >
                    <div class="icon-wrapper me-3">
                        <span class="icon">👤</span>
                    </div>
                    <h2 className="fw-bold mb-3 mt-3">Minor Account</h2>
                    <p className="mb-4 text-muted ">
                        Teach Your litte ones about money & invest for their future with them
                    </p>
                </div>
                <div className=' account-box col-12 col-md-4 col-lg-3 mb-5 ' >
                    <div class="icon-wrapper me-3">
                        <span class="icon">👤</span>
                    </div>
                    <h2 className="fw-bold mb-3 mt-3">Corporate / LLP / Partnership</h2>
                    <p className="mb-4 text-muted ">
                        Manage your business surplus and investments easily
                    </p>
                </div>


            </div>


        </div>
</div>
    )
}

export default AccountType
