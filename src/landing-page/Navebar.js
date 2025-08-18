
// import React from "react";
// import { Link } from "react-router-dom";
// import Darkmode from "./darkmode/Darkmode";

// function Navbar() {
//   return (

//     <nav
//       class="navbar navbar-expand-lg border-bottom"
//       style={{ backgroundColor: "#FFF" }}
//     >
    
//       <div class="container p-2">
//         <Link class="navbar-brand" href="#" to="/Home">
//           <img
//             src="media\image\logo.svg"
//             style={{ width: "25%" }}
//             alt="Logo"
//           />
//         </Link>
//         <button
//           class="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarSupportedContent"
//           aria-controls="navbarSupportedContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span class="navbar-toggler-icon"></span>
//         </button>
//         <div class="collapse navbar-collapse" id="navbarSupportedContent">
//           <form class="d-flex" role="search">
//             <ul class="navbar-nav mb-lg-0">
//               <li class="nav-item">
//                 <Link
//                   class="nav-link active"
//                   aria-current="page"
//                   href=""
//                   style={{ marginLeft: "10rem" }}
//                   to="/Sign"
//                 >
//                   Signup
//                 </Link>
//               </li>
//               <li class="nav-item">
//                 <Link class="nav-link active" href="" to="/about">
//                   About
//                 </Link>
//               </li>
//               <li class="nav-item">
//                 <Link class="nav-link active" href="" to="/product">
//                   Product
//                 </Link>
//               </li>
//               <li class="nav-item">
//                 <Link class="nav-link active" href="" to="/pricing">
//                   Pricing
//                 </Link>
//               </li>
//               <li class="nav-item">
//                 <Link class="nav-link active" href="" to="/support">
//                   Support
//                 </Link>
//               </li>
//               {/* <li class="nav-item">
//                 <Link class="nav-link-active" href="" to="/darkmode">
//                 Darkmode
                
//                 </Link>

//               </li> */}
//             </ul>
//               <Darkmode/>
//           </form>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import React from "react";
import { Link } from "react-router-dom";
import Darkmode from "./darkmode/Darkmode";
import Login from "../../auth/Login";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg border-bottom">
      <div className="container p-2">
        <Link className="navbar-brand" to="/Home">
          <img
            src="media/image/logo.svg"
            style={{ width: "25%" }}
            alt="Logo"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mb-lg-0 ms-auto">
            <li className="nav-item">
              <Link className="nav-link active" to="/Sign">
                Signup
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/product">
                Product
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/pricing">
                Pricing
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/support">
                Support
              </Link>
            </li>
          </ul>

          {/* Dark mode button */}
          <Darkmode />
          <Login/>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
