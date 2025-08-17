import React from 'react'

const Footer = () => {
  return (
    <div className=' footer container justify-content-center "'>
      <div className='row text-muted mt-5'  >
        <div className='col-md-3 p-2'>
          <img src='media\image\logo.svg' style={{ width: '40%'}} className='mb-3' />
          <div className='col fs-6 '>
            <p className='mb-4'> © 4010 - 4045, Zerodha
              Broking Ltd.<br></br>
              All rights reserved.</p>
            <div className='  col-6 fs-3 d-flex gap-3 mb-4' >
              <a href=""><i class="fa fa-twitter  icon-hover-black  " aria-hidden="true"></i> </a>
              <a href=""><i class="fa fa-facebook-official  icon-hover-black" aria-hidden="true"></i></a>
              <a href=''><i class="fa fa-instagram  icon-hover-black" aria-hidden="true"></i></a>
              <a href=''><i class="fa fa-linkedin-square  icon-hover-black" aria-hidden="true"></i></a>
            </div>
            <hr></hr>
            <div className='col-md-6 fs-3 d-flex gap-3 mt-3'>
              {/* d-flex gap-3 ye icon ke bich me gap dene ke liye use hua hai our fs apne font size jiski value 1-6 hai */}
              <a href=''><i class="fa fa-youtube-square  icon-hover-black" aria-hidden="true"></i></a>
              <a href=''><i class="fa fa-whatsapp  icon-hover-black" aria-hidden="true"></i></a>
              <a href=''><i class="fa fa-telegram  icon-hover-black" aria-hidden="true"></i></a>

            </div>
          </div>
        </div>



        <div className=" col-md-2 ">
          <h2 className='mb-4'>Account</h2>
          <ul  className="ps-3" style={{ listStyle: "none", paddingLeft: 40 }}>
            <li className="mb-4" ><a href=''className="link-dark hover-link icon-hover-black text-decoration-none" >Open demat account</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Minor demat account</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">NRI demat account</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Commodity</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Dematerialisation</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Fund transfer</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">MTF</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Referral program</a></li>
          </ul>
        </div>

        <div className=" col-md-2" >
          <h2 className='mb-4' >Support</h2>
          <ul  className="ps-3" style={{ listStyle: "none", paddingLeft: 40 }}>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Contact us</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Support portal</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">How to file a complaint?</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Status of your complaints</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Bulletin</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Circular</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Z-Connect blog</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Downloads</a></li>
          </ul>
        </div>

        <div className=" col-md-2 " >
          <h2 className='mb-4' >Company</h2>
          <ul className="ps-3" style={{ listStyle: "none", paddingLeft:" 40 " }}>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">About</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Philosophy</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Press & media</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Careers</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Zerodha Cares (CSR)</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Zerodha.tech</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Open source</a></li>
          </ul>
        </div>


        <div className=' col-md-3' >
          <h2 className='mb-4'>Quick links</h2>
          {/* ps means padding start */}
          <ul className="ps-3" style={{ listStyle: "none", paddingLeft: 40, color: '666' }}>
            <li className="mb-4"><a href="" className="link-dark hover-link icon-hover-black text-decoration-none">Upcoming IPOs</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Brokerage charges</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Market holidays</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Economic calendar</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Calculators</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Markets</a></li>
            <li className="mb-4"><a href=""className="link-dark hover-link icon-hover-black text-decoration-none">Sectors</a></li>
          </ul>
        </div>

        <div className="mt-5 text-small">
          <p>
            Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-4019 Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46045; NSE-50001 – SEBI Registration no.: INZ000038438 Registered Address: Zerodha Broking Ltd., 153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <span><a href=''>omplaints@zerodha.com</a></span>complaints@zerodha.com, for DP related to <span><a href=''>dp@zerodha.com</a></span> dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF
          </p>


          <p>Procedure to file a complaint on SEBI SCORES<span><a href=''>SEBI SCORES</a></span>: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>

          <p><span> <a href=' '>Smart Online Dispute Resolution</a></span> | <span> <a href=''> Grievances Redressal Mechanism</a></span> </p>


          <p>
            Investments in securities market are subject to market risks; read all the related documents carefully before investing.
          </p>

          <p>
            Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 4040. 4) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please <span><a href=''> create a ticket here</a></span>.
          </p>
        </div>
      </div>
    </div>

    //     <div className="container text-muted mt-5 pt-4 border-top">
    //   <div className="row mb-4">
    //     {/* Logo */}
    //     <div className="col-md-4">
    //       <img src="media/image/logo.svg" style={{ width: '130%' }} alt="Zerodha Logo" />


    //     {/* Social Icons */}
    //         <div className="col-md- d-flex flex-column justify-content-between">
    //       <p className="mb-4 medium">© 4010 - 4045, Zerodha Broking Ltd. All rights reserved.</p>
    //       <div className="d-flex gap-4 mb-4">

    //         <a href=""><i className="fa fa-facebook-official"></i></a>
    //         <a href=""><i className="fa fa-instagram"></i></a>
    //         <a href=""><i className="fa fa-linkedin-square"></i></a>
    //         <a href=""><i className="fa fa-twitter"></i></a>
    //         <br></br>
    //       <p>
    //         <a href=""><i className="fa fa-youtube-play"></i></a>
    //         <a href=""><i className="fa fa-whatsapp"></i></a>
    //         <a href=""><i className="fa fa-telegram"></i></a>   
    //       </p>
    //     </div>
    //     </div>
    //     </div>

    //     {/* Account Section */}
    //     <div className="col-md-4 ">
    //       <strong className="d-block mb-4">Account</strong>
    //       <ul className="list-unstyled">
    //         <li><a href="">Open demat account</a></li>
    //         <li><a href="">Minor demat account</a></li>
    //         <li><a href="">NRI demat account</a></li>
    //         <li><a href="">Commodity</a></li>
    //         <li><a href="">Dematerialisation</a></li>
    //         <li><a href="">Fund transfer</a></li>
    //         <li><a href="">MTF</a></li>
    //         <li><a href="">Referral program</a></li>
    //       </ul>
    //     </div>

    //     {/* Support Section */}
    //     <div className="col-md-4">
    //       <strong className="d-block mb-4">Support</strong>
    //       <ul className="list-unstyled">
    //         <li><a href="">Contact us</a></li>
    //         <li><a href="">Support portal</a></li>
    //         <li><a href="">How to file a complaint?</a></li>
    //         <li><a href="">Status of your complaints</a></li>
    //         <li><a href="">Bulletin</a></li>
    //         <li><a href="">Circular</a></li>
    //         <li><a href="">Z-Connect blog</a></li>
    //         <li><a href="">Downloads</a></li>
    //       </ul>
    //     </div>

    //     {/* Company Section */}
    //     <div className="col-md-4">
    //       <strong className="d-block mb-4">Company</strong>
    //       <ul className="list-unstyled">
    //         <li><a href="">About</a></li>
    //         <li><a href="">Philosophy</a></li>
    //         <li><a href="">Press & media</a></li>
    //         <li><a href="">Careers</a></li>
    //         <li><a href="">Zerodha Cares (CSR)</a></li>
    //         <li><a href="">Zerodha.tech</a></li>
    //         <li><a href="">Open source</a></li>
    //       </ul>
    //     </div>

    //     {/* Quick Links Section */}
    //     <div className="col-md-4">
    //       <strong className="d-block mb-4">Quick links</strong>
    //       <ul className="list-unstyled">
    //         <li><a href="">Upcoming IPOs</a></li>
    //         <li><a href="">Brokerage charges</a></li>
    //         <li><a href="">Market holidays</a></li>
    //         <li><a href="">Economic calendar</a></li>
    //         <li><a href="">Calculators</a></li>
    //         <li><a href="">Markets</a></li>
    //         <li><a href="">Sectors</a></li>
    //       </ul>
    //     </div>
    //   </div>

    //   {/* Legal and Info Section */}
    //   <div className="row mt-4">
    //     <div className="col">
    //       <p className="small">
    //         Zerodha Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration no.: INZ000031633...
    //         For any complaints pertaining to securities broking please write to 
    //         <a href="mailto:complaints@zerodha.com"> complaints@zerodha.com</a> and for DP related queries to 
    //         <a href="mailto:dp@zerodha.com"> dp@zerodha.com</a>.
    //       </p>

    //       <p className="small">
    //         Procedure to file a complaint on <a href="">SEBI SCORES</a>...
    //       </p>

    //       <p className="small">
    //         <a href="">Smart Online Dispute Resolution</a> | <a href="">Grievances Redressal Mechanism</a>
    //       </p>

    //       <p className="small">
    //         Investments in securities market are subject to market risks...
    //       </p>

    //       <p className="small">
    //         “Prevent unauthorised transactions in your account...” Please <a href="">create a ticket here</a>.
    //       </p>
    //     </div>
    //   </div>
    // </div>



  )
}

export default Footer
