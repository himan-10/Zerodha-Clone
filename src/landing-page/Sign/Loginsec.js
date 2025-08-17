
// import React, { useState } from 'react'
// import './Loginsec.css';

// const Loginsec = () => {
//   const [click, setClick] = useState(false);
//   const [phone, setPhone] = useState("");

//   const handleSave = () => {
//     setClick(true);
//     if (/^[0-9]{10}$/.test(phone)) {
//       alert("Number saved: +91 " + phone);
//       localStorage.setItem("mobileNumber", phone);

//       setTimeout(() => {
//         setClick(false);
//         alert("OTP sent");
//       }, 1000);

//       // clear input after save
//       setPhone("");
//       localStorage.removeItem("mobileNumber");
//     } else {
//       alert("Please enter a valid 10-digit number");
//       setTimeout(() => setClick(false), 1000);
//     }
//   };

//   return (
//     <div className="container d-flex flex-column justify-content-center align-items-center mt-5 ">
//       {/* Heading */}
//       <div className="text-center mb-5 p-3">
//         <h2 className="fw-bold">Open a free demat and trading account online</h2>
//         <p className="text-muted">
//           Start investing brokerage free and join a community of 1.6+ crore investors and traders
//         </p>
//       </div>

//       {/* Main content */}
//       <div className="row align-items-center justify-content-center text-center w-100">
//         {/* Left side */}
//         <div className=" col-12 col-md-6 col-lg-6  mb-4 mb-md-0">
//           <img
//             src="media/image/account_open.svg"
//             alt="account open"
//             className="img-fluid"
//           />
//         </div>

//         {/* Right side */}
//         <div className="col-12 col-md-6 col-lg-6 text-start">
//           <h1 className="fw-bold">Signup now</h1>
//           <p className="text-muted">Or track your existing application</p>

//           <div className="input-group mb-3 mx-auto" style={{ maxWidth: "90%"}}>
//             <span className="input-group-text">🚩+91</span>
//             <input
//               type="tel"
//               className="form-control form-control-lg"
//               placeholder="Enter your mobile number"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               pattern="[0-9]{10}"
//               autoComplete="tel"
//               required
//             />
//           </div>

//           <button
//             onClick={handleSave}
//             className={`btn ${click ? "btn-dark" : "btn-primary"} w-75 mb-2`}
//             style={{ fontWeight: "bold", borderRadius: "6px" }}
//           >
//             {click ? "Processing..." : "Save & Send OTP"}
//           </button>

//           <p className="fs-6 text-muted mt-2">
//             By proceeding, you agree to the Zerodha{" "}
//             <span className="text-primary">terms </span>&{" "}
//             <span className="text-primary">privacy policy</span>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Loginsec;*/

import React, { useState } from "react";
import "./Loginsec.css";

const Loginsec = () => {
  const [click, setClick] = useState(false);
  const [phone, setPhone] = useState("");

  const handleSave = () => {
    setClick(true);
    if (/^[0-9]{10}$/.test(phone)) {
      alert("Number saved: +91 " + phone);
      localStorage.setItem("mobileNumber", phone);

      setTimeout(() => {
        setClick(false);
        alert("OTP sent");
      }, 1000);

      setPhone(""); // clear input after save
      localStorage.removeItem("mobileNumber");
    } else {
      alert("Please enter a valid 10-digit number");
      setTimeout(() => setClick(false), 1000);
    }
  };

  return (
    <div className="container py-5">
      {/* Heading */}
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12 col-lg-8">
          <h2 className="fw-bold">
            Open a free demat and trading account online
          </h2>
          <p className="text-muted">
            Start investing brokerage free and join a community of 1.6+ crore
            investors and traders
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="row align-items-center justify-content-center g-5">
        {/* Left Side Image */}
        <div className="col-12 col-md-6 text-center">
          <img
            src="media/image/account_open.svg"
            alt="account open"
            className="img-fluid"
            style={{ maxHeight: "350px" }}
          />
        </div>

        {/* Right Side Form */}
        <div className="col-12 col-md-6 text-center text-md-start">
          <h1 className="fw-bold mb-3">Signup now</h1>
          <p className="text-muted mb-4">Or track your existing application</p>

          <div
            className="input-group mb-3 mx-auto mx-md-0"
            style={{ maxWidth: "400px" }}
          >
            <span className="input-group-text">🚩+91</span>
            <input
              type="tel"
              className="form-control form-control-lg"
              placeholder="Enter your mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="[0-9]{10}"
              autoComplete="tel"
              required
            />
          </div>

          <button
            onClick={handleSave}
            className={`btn ${
              click ? "btn-dark" : "btn-primary"
            } w-75 w-md-50 mb-2`}
            style={{ fontWeight: "bold", borderRadius: "6px" }}
          >
            {click ? "Processing..." : "Save & Send OTP"}
          </button>

          <p className="fs-6 text-muted mt-3" style={{ maxWidth: "400px" }}>
            By proceeding, you agree to the Zerodha{" "}
            <span className="text-primary">terms</span> &{" "}
            <span className="text-primary">privacy policy</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Loginsec;
